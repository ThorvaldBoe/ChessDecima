import { CATALOGUE_V1_VERSION, CATALOGUE_VERSION, type SupportedCatalogueVersion } from "./engine/catalogue";
import { MAX_SEED } from "./engine/setup";

export type SharedSeed = { readonly kind: "absent" } | { readonly kind: "valid"; readonly seed: number; readonly catalogueVersion: SupportedCatalogueVersion } | { readonly kind: "invalid" };

export function parseSharedSeed(hash: string): SharedSeed {
  const queryIndex = hash.indexOf("?");
  if (queryIndex < 0) return { kind: "absent" };
  const params = new URLSearchParams(hash.slice(queryIndex + 1));
  if (!params.has("seed")) return params.has("catalogue") ? { kind: "invalid" } : { kind: "absent" };
  const catalogueValue = params.get("catalogue");
  if (catalogueValue !== null && catalogueValue !== CATALOGUE_V1_VERSION && catalogueValue !== CATALOGUE_VERSION) return { kind: "invalid" };
  const value = params.get("seed") ?? "";
  if (!/^\d+$/.test(value)) return { kind: "invalid" };
  const seed = Number(value);
  return Number.isSafeInteger(seed) && seed >= 0 && seed <= MAX_SEED
    ? { kind: "valid", seed, catalogueVersion: (catalogueValue ?? CATALOGUE_V1_VERSION) as SupportedCatalogueVersion }
    : { kind: "invalid" };
}

export function createSeedShareUrl(currentHref: string, seed: number, catalogueVersion: SupportedCatalogueVersion = CATALOGUE_VERSION): string {
  if (!Number.isInteger(seed) || seed < 0 || seed > MAX_SEED) throw new RangeError("Seed must be an integer from 0 through 4294967295.");
  const url = new URL(currentHref);
  url.hash = `/play?seed=${seed}&catalogue=${catalogueVersion}`;
  return url.toString();
}
