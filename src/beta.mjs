// beta: tiny arithmetic module used by the lab wiki notes
export function betaSum(values) {
  return values.reduce((total, value) => total + value, 0);
}

export function betaMean(values) {
  if (values.length === 0) return 0;
  return betaSum(values) / values.length;
}
