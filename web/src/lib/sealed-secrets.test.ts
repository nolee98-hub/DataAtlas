import { describe, expect, it } from "vitest";
import {
  assertSealedObservationHasNoSecrets,
  assertSealedSourceTextHasNoSecrets,
  sealedObservationContainsSecrets,
  SealedSecretError,
} from "@/lib/sealed-secrets";

describe("sealedObservationContainsSecrets", () => {
  it("rejects nested api_key field", () => {
    expect(
      sealedObservationContainsSecrets({
        requestParams: { outer: { api_key: "SHOULD_NOT_APPEAR" } },
      }),
    ).toBe(true);
  });

  it("rejects Authorization Bearer header object", () => {
    expect(
      sealedObservationContainsSecrets({
        requestParams: {
          headers: { Authorization: "Bearer SHOULD_NOT_APPEAR" },
        },
      }),
    ).toBe(true);
  });

  it("rejects X-API-Key header field", () => {
    expect(
      sealedObservationContainsSecrets({
        requestParams: { "X-API-Key": "SHOULD_NOT_APPEAR" },
      }),
    ).toBe(true);
  });

  it("rejects URL userinfo credentials", () => {
    expect(
      sealedObservationContainsSecrets({
        targetUrl: "https://user:SHOULD_NOT_APPEAR@example.com/api",
      }),
    ).toBe(true);
  });

  it("rejects sensitive URL query parameter", () => {
    expect(
      sealedObservationContainsSecrets({
        targetUrl: "https://example.com/api?api_key=SHOULD_NOT_APPEAR",
      }),
    ).toBe(true);
  });

  it("rejects credential assignment in free-text notes", () => {
    expect(
      sealedObservationContainsSecrets({
        applicationNote: "used api_key=SHOULD_NOT_APPEAR locally",
      }),
    ).toBe(true);
  });

  it("rejects credential nested inside an array", () => {
    expect(
      sealedObservationContainsSecrets({
        requestParams: {
          batch: [{ id: "1" }, { api_key: "SHOULD_NOT_APPEAR" }],
        },
      }),
    ).toBe(true);
  });

  it("allows clean legitimate open-GET parameters", () => {
    expect(
      sealedObservationContainsSecrets({
        targetUrl: "https://rt.data.gov.hk/v1/transport/mtr/getSchedule.php",
        requestParams: { line: "AEL", sta: "HOK" },
        authNote: "No key required",
        applicationNote: "payload ok",
      }),
    ).toBe(false);
  });

  it("does not reject bare pagination-like token field without credential shape", () => {
    expect(
      sealedObservationContainsSecrets({
        requestParams: { token: "page-2" },
      }),
    ).toBe(false);
  });

  it("rejects near-miss credential field names (subscription_key, api_token, accessKey)", () => {
    expect(
      sealedObservationContainsSecrets({
        requestParams: { subscription_key: "NEAR_MISS_SECRET_VALUE" },
      }),
    ).toBe(true);
    expect(
      sealedObservationContainsSecrets({
        requestParams: { api_token: "NEAR_MISS_SECRET_VALUE" },
      }),
    ).toBe(true);
    expect(
      sealedObservationContainsSecrets({
        requestParams: { accessKey: "NEAR_MISS_SECRET_VALUE" },
      }),
    ).toBe(true);
  });

  it("rejects opaque values under bare token/key/auth field names", () => {
    expect(
      sealedObservationContainsSecrets({
        requestParams: { token: "a1b2c3d4e5f6g7h8i9j0klmn" },
      }),
    ).toBe(true);
    expect(
      sealedObservationContainsSecrets({
        requestParams: { key: "sk-abcdefghijklmnopqrstuvwxyz" },
      }),
    ).toBe(true);
  });

  it("rejects subscription_key in URL query", () => {
    expect(
      sealedObservationContainsSecrets({
        targetUrl: "https://example.com/api?subscription_key=QUERY_NEAR_MISS",
      }),
    ).toBe(true);
  });

  it("rejects ?auth= and ?Auth= query credentials", () => {
    expect(
      sealedObservationContainsSecrets({
        targetUrl: "https://example.com/api?auth=secret-value",
      }),
    ).toBe(true);
    expect(
      sealedObservationContainsSecrets({
        targetUrl: "https://example.com/api?Auth=secret-value",
      }),
    ).toBe(true);
  });

  it("still allows short non-opaque auth field values outside URL query", () => {
    expect(
      sealedObservationContainsSecrets({
        requestParams: { auth: "none" },
        authNote: "No key required",
      }),
    ).toBe(false);
  });
});

describe("assertSealedSourceTextHasNoSecrets", () => {
  it("rejects credential-shaped fragments in raw text without echoing them", () => {
    const secret = "sk-RAWTEXTSECRETVALUE99";
    const text = `{"a": ${secret}}`;
    try {
      assertSealedSourceTextHasNoSecrets(text);
      expect.unreachable("expected throw");
    } catch (err) {
      expect(err).toBeInstanceOf(SealedSecretError);
      expect(String(err)).not.toContain(secret);
    }
  });
});

describe("assertSealedObservationHasNoSecrets", () => {
  it("throws a message that never includes the secret value", () => {
    const secret = "SHOULD_NOT_APPEAR_IN_ERROR";
    try {
      assertSealedObservationHasNoSecrets({
        requestParams: { api_key: secret },
      });
      expect.unreachable("expected throw");
    } catch (err) {
      expect(err).toBeInstanceOf(SealedSecretError);
      expect(String(err)).not.toContain(secret);
      expect((err as Error).message).toMatch(/sensitive credential/i);
    }
  });
});
