import { describe, expect, it } from "vitest";
import { parseAccessModels } from "@/lib/types";

describe("parseAccessModels", () => {
  it("keeps only Open, Key, and Commercial values from raw query strings", () => {
    expect(parseAccessModels(["Nope"])).toEqual([]);
    expect(parseAccessModels(["Open", "Nope", "Key"])).toEqual(["Open", "Key"]);
    expect(parseAccessModels(["Commercial"])).toEqual(["Commercial"]);
  });
});
