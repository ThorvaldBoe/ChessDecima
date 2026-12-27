export function createRandomSeed(random: Pick<Crypto, "getRandomValues"> = globalThis.crypto): number {
  const value = new Uint32Array(1);
  random.getRandomValues(value);
  return value[0]!;
}
