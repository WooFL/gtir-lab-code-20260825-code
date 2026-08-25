// epsilon: pushed to measure the authority mirror-refresh leg end to end.
export const EPSILON_LIMIT = 7;
export function epsilonValue(x: number): number {
  return x * EPSILON_LIMIT;
}
