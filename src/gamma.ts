// gamma: added after the mirror was first indexed (step 4a)
// step 4e: this comment shifts every line below it by one
export const GAMMA_LIMIT = 42;
export function gammaValue(x: number): number {
  return x * GAMMA_LIMIT;
}
