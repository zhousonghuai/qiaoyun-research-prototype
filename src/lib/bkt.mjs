/**
 * Bayesian Knowledge Tracing update for one observable answer.
 * Returns probability of mastery after applying the learning transition.
 */
export function updateBktMastery(prior, correct, params = {}) {
  const p = Math.min(0.9999, Math.max(0.0001, Number(prior)));
  const { learn = 0.18, guess = 0.2, slip = 0.1 } = params;
  const evidenceCorrect = correct
    ? (p * (1 - slip)) / (p * (1 - slip) + (1 - p) * guess)
    : (p * slip) / (p * slip + (1 - p) * (1 - guess));
  const next = evidenceCorrect + (1 - evidenceCorrect) * learn;
  return Math.min(0.9999, Math.max(0.0001, next));
}
