import { execFileSync } from "node:child_process";
import path from "node:path";
import { describe, expect, it } from "vitest";

const root = path.resolve(import.meta.dirname, "../../..");

function isIgnored(relativePath: string): boolean {
  try {
    execFileSync("git", ["check-ignore", "-q", "--no-index", "--", relativePath], {
      cwd: root,
      stdio: "ignore",
    });
    return true;
  } catch {
    return false;
  }
}

describe("root env files", () => {
  it("ignores a root .env file", () => {
    expect(isIgnored(".env")).toBe(true);
  });

  it("ignores a root .env.local file", () => {
    expect(isIgnored(".env.local")).toBe(true);
  });

  it("keeps the tracked .env.example", () => {
    expect(isIgnored(".env.example")).toBe(false);
  });
});
