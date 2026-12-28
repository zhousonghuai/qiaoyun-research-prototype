export interface BktParams {
  learn?: number;
  guess?: number;
  slip?: number;
}
export function updateBktMastery(prior: number, correct: boolean, params?: BktParams): number;
