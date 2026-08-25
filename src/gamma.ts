// gamma: added after the mirror was first indexed (step 4a)
export const GAMMA_LIMIT = 42;
export function gammaValue(x: number): number {
  return x * GAMMA_LIMIT;
}
