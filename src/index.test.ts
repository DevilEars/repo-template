import { describe, it, expect } from "vitest";
import { ok } from "./index.ts";

describe("placeholder", () => {
  it("is wired up", () => {
    expect(ok()).toBe(true);
  });
});
