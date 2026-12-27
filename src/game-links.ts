import { MAX_SEED } from "./engine/setup";

export type SharedSeed = { readonly kind: "absent" } | { readonly kind: "valid"; readonly seed: number } | { readonly kind: "invalid" };

export function parseSharedSeed(hash: string): SharedSeed {
  const queryIndex = hash.indexOf("?");
  if (queryIndex < 0) return { kind: "absent" };
  const params = new URLSearchParams(hash.slice(queryIndex + 1));
  if (!params.has("seed")) return { kind: "absent" };
  const value = params.get("seed") ?? "";
  if (!/^\d+$/.test(value)) return { kind: "invalid" };
  const seed = Number(value);
  return Number.isSafeInteger(seed) && seed >= 0 && seed <= MAX_SEED ? { kind: "valid", seed } : { kind: "invalid" };
}

export function createSeedShareUrl(currentHref: string, seed: number): string {
  if (!Number.isInteger(seed) || seed < 0 || seed > MAX_SEED) throw new RangeError("Seed must be an integer from 0 through 4294967295.");
  const url = new URL(currentHref);
  url.hash = `/play?seed=${seed}`;
  return url.toString();
}
