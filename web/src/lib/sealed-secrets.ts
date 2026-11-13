/**
 * Sealed-observation credential gate (Final Acceptance Conditions Closure A).
 *
 * Detection semantics (reject, never redact or mutate):
 *
 * Field names (case-insensitive; `-` normalized to `_`):
 * - Exact: api_key, apikey, authorization, password, passwd, secret,
 *   client_secret, access_token, refresh_token, bearer, x_api_key,
 *   private_key, cookie.
 * - Pattern: names ending in _key / _token / _secret / _password, or
 *   camelCase ending in Key / Token / Secret / Password / Passwd
 *   (catches subscription_key, api_token, accessKey, …).
 * - Ambiguous bare names `auth`, `token`, `key`: rejected only when the
 *   string value looks opaque/credential-shaped (not short pagination ids).
 *
 * Nested objects and arrays are walked recursively.
 *
 * Strings / notes: Authorization headers, Bearer tokens, credential
 * assignments (including subscription_key=, api_token=, private_key=),
 * common vendor prefixes (sk-, AKIA, ghp_, xox*).
 *
 * URLs: userinfo; query names matching credential field rules or bare
 * token/key/auth (query params only — bare `auth` as a JSON field still
 * requires an opaque value); free-text patterns above.
 *
 * Fail closed. Never include the offending secret in thrown messages.
 */

export class SealedSecretError extends Error {
  constructor() {
    super(
      "sealed observation rejected: sensitive credential material detected",
    );
    this.name = "SealedSecretError";
  }
}

const CREDENTIAL_FIELD_NAMES = new Set([
  "api_key",
  "apikey",
  "authorization",
  "password",
  "passwd",
  "secret",
  "client_secret",
  "access_token",
  "refresh_token",
  "bearer",
  "x_api_key",
  "private_key",
  "cookie",
]);

/** Bare names that are often legitimate; only reject with opaque values. */
const AMBIGUOUS_FIELD_NAMES = new Set(["auth", "token", "key"]);

const INLINE_ASSIGNMENT =
  /\b(api[_-]?key|apikey|x[_-]?api[_-]?key|subscription[_-]?key|api[_-]?token|password|passwd|secret|client[_-]?secret|access[_-]?token|refresh[_-]?token|private[_-]?key|authorization|bearer|cookie)\s*[=:]\s*(\S+)/i;

const BEARER_TOKEN = /\bBearer\s+[A-Za-z0-9._\-+\/=]{8,}/i;

const AUTHORIZATION_HEADER = /\bAuthorization\s*[:=]\s*\S+/i;

const VENDOR_PREFIX = /\b(sk-[A-Za-z0-9]+|AKIA[A-Z0-9]{16}|ghp_[A-Za-z0-9]+|xox[baprs]-[A-Za-z0-9-]+)/;

const URL_USERINFO = /https?:\/\/[^/\s"'<>]*:[^/\s"'<>]*@/i;

function normalizeFieldName(name: string): string {
  return name.trim().toLowerCase().replace(/-/g, "_");
}

function isAmbiguousFieldName(name: string): boolean {
  return AMBIGUOUS_FIELD_NAMES.has(normalizeFieldName(name));
}

/** Clear credential field names — reject regardless of value. */
export function isCredentialFieldName(name: string): boolean {
  const n = normalizeFieldName(name);
  if (AMBIGUOUS_FIELD_NAMES.has(n)) return false;
  if (CREDENTIAL_FIELD_NAMES.has(n)) return true;
  if (n.includes("apikey") || n.includes("apisecret")) return true;
  if (/_(api_)?key$/.test(n)) return true;
  if (/_token$/.test(n)) return true;
  if (/_secret$/.test(n)) return true;
  if (/_password$/.test(n) || /_passwd$/.test(n)) return true;
  // Preserve original camelCase for suffix check (accessKey, apiToken).
  if (/[a-z0-9](Key|Token|Secret|Password|Passwd)$/.test(name.trim())) {
    return true;
  }
  return false;
}

/** Opaque / credential-shaped string values under ambiguous keys. */
export function valueLooksOpaqueSecret(value: string): boolean {
  const v = value.trim();
  if (v.length < 12) return false;
  if (VENDOR_PREFIX.test(v)) return true;
  if (BEARER_TOKEN.test(v)) return true;
  if (AUTHORIZATION_HEADER.test(v)) return true;
  if (v.length >= 16 && /^[A-Za-z0-9._\-+\/=]+$/.test(v)) {
    if (/[A-Za-z]/.test(v) && /\d/.test(v)) return true;
    if (v.length >= 24) return true;
  }
  return false;
}

function stringLooksCredentialBearing(value: string): boolean {
  if (BEARER_TOKEN.test(value)) return true;
  if (AUTHORIZATION_HEADER.test(value)) return true;
  if (INLINE_ASSIGNMENT.test(value)) return true;
  if (VENDOR_PREFIX.test(value)) return true;
  if (URL_USERINFO.test(value)) return true;
  return false;
}

function queryNameIsCredential(name: string): boolean {
  if (isCredentialFieldName(name)) return true;
  const n = normalizeFieldName(name);
  // Bare token/key/auth as query params are credential carriers in APIs.
  // (JSON field `auth` remains ambiguous and needs an opaque value.)
  return n === "token" || n === "key" || n === "auth";
}

function urlHasCredentialMaterial(raw: string): boolean {
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    return stringLooksCredentialBearing(raw);
  }
  if (parsed.username || parsed.password) return true;
  for (const key of parsed.searchParams.keys()) {
    if (queryNameIsCredential(key)) return true;
  }
  return stringLooksCredentialBearing(raw);
}

function walk(value: unknown, keyHint: string | null): boolean {
  if (value == null) return false;

  if (typeof value === "string") {
    if (keyHint && isCredentialFieldName(keyHint)) return true;
    if (
      keyHint &&
      isAmbiguousFieldName(keyHint) &&
      valueLooksOpaqueSecret(value)
    ) {
      return true;
    }
    if (keyHint === "targetUrl" || looksLikeUrl(value)) {
      return urlHasCredentialMaterial(value);
    }
    return stringLooksCredentialBearing(value);
  }

  if (typeof value !== "object") {
    return keyHint != null && isCredentialFieldName(keyHint);
  }

  if (Array.isArray(value)) {
    return value.some((item) => walk(item, keyHint));
  }

  for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
    if (isCredentialFieldName(k)) return true;
    if (
      isAmbiguousFieldName(k) &&
      typeof v === "string" &&
      valueLooksOpaqueSecret(v)
    ) {
      return true;
    }
    if (walk(v, k)) return true;
  }
  return false;
}

function looksLikeUrl(value: string): boolean {
  return /^https?:\/\//i.test(value.trim());
}

/** True when the value tree contains credential material under the gate rules. */
export function sealedObservationContainsSecrets(value: unknown): boolean {
  return walk(value, null);
}

/**
 * Scan raw file text before JSON.parse so malformed JSON cannot echo secrets
 * through parser error messages.
 */
export function sealedSourceTextContainsSecrets(text: string): boolean {
  return stringLooksCredentialBearing(text);
}

/**
 * Throws SealedSecretError without embedding secret values.
 * Call before any digest or database write.
 */
export function assertSealedObservationHasNoSecrets(value: unknown): void {
  if (sealedObservationContainsSecrets(value)) {
    throw new SealedSecretError();
  }
}

/** Throws SealedSecretError when raw source text contains credential patterns. */
export function assertSealedSourceTextHasNoSecrets(text: string): void {
  if (sealedSourceTextContainsSecrets(text)) {
    throw new SealedSecretError();
  }
}
