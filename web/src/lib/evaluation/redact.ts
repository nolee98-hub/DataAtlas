const SENSITIVE_KEY =
  /^(api[_-]?key|apikey|authorization|auth|token|access[_-]?token|refresh[_-]?token|password|passwd|secret|client[_-]?secret|bearer)$/i;

const SENSITIVE_INLINE =
  /\b(api[_-]?key|key|token|password|authorization|bearer|secret)\s*[=:]\s*([^\s,;]+)/gi;

function redactValue(key: string, value: unknown): unknown {
  if (SENSITIVE_KEY.test(key)) return "[REDACTED]";
  if (typeof value === "string") {
    return value.replace(SENSITIVE_INLINE, (_m, label: string) => `${label}=[REDACTED]`);
  }
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return redactSecrets(value as Record<string, unknown>);
  }
  if (Array.isArray(value)) {
    return value.map((item, i) => redactValue(String(i), item));
  }
  return value;
}

/** Never persist credentials in evaluation evidence (BYOK / no custody). */
export function redactSecrets<T extends Record<string, unknown>>(input: T): T {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(input)) {
    out[key] = redactValue(key, value);
  }
  return out as T;
}

export function sanitizeRequestParams(
  params: Record<string, unknown>,
): Record<string, unknown> {
  return redactSecrets(params);
}
