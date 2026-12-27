import { describe, expect, it, vi } from "vitest";
import { createRandomSeed } from "./random-seed";

describe("random setup seeds", () => {
  it("uses Web Crypto to create an unsigned 32-bit seed", () => {
    const getRandomValues = vi.fn((value: Uint32Array) => {
      value[0] = 0xfedc_ba98;
      return value;
    });
    const random = { getRandomValues } as unknown as Pick<Crypto, "getRandomValues">;

    expect(createRandomSeed(random)).toBe(0xfedc_ba98);
    expect(getRandomValues).toHaveBeenCalledOnce();
  });
});
