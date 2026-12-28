export type ConceptId = 'rise_thrust' | 'mass_scaling' | 'model_limits';

export interface ConceptProgress {
  attempts: number;
  correct: number;
  mastery: number;
}

export interface LearningProgress {
  version: 2;
  xp: number;
  completed: string[];
  concepts: Record<ConceptId, ConceptProgress>;
  updatedAt: string;
}

export interface LearningEvidence {
  taskId: string;
  concept: ConceptId;
  correct: boolean;
  xp?: number;
}

export const LEARNING_STORAGE_KEY = 'qiaoyun-v2-learning-progress';
const LEARNING_EVENT = 'qiaoyun-learning-progress-change';
export const TOTAL_LEARNING_TASKS = 5;

const PRIOR_MASTERY = 0.15;
const emptyConcept = (): ConceptProgress => ({ attempts: 0, correct: 0, mastery: Math.round(PRIOR_MASTERY * 100) });

export const createEmptyProgress = (): LearningProgress => ({
  version: 2,
  xp: 0,
  completed: [],
  concepts: {
    rise_thrust: emptyConcept(),
    mass_scaling: emptyConcept(),
    model_limits: emptyConcept(),
  },
  updatedAt: '',
});

/** Stable snapshot used during SSR/hydration. */
export const EMPTY_LEARNING_PROGRESS: LearningProgress = createEmptyProgress();
let cachedProgress: LearningProgress | null = null;

function normalize(raw: unknown): LearningProgress {
  const base = createEmptyProgress();
  if (!raw || typeof raw !== 'object') return base;
  const source = raw as Partial<LearningProgress>;
  const concepts = (source.concepts ?? {}) as Partial<Record<ConceptId, Partial<ConceptProgress>>>;
  return {
    version: 2,
    xp: Number.isFinite(source.xp) ? Math.max(0, Number(source.xp)) : 0,
    completed: Array.isArray(source.completed)
      ? Array.from(new Set(source.completed.filter((item): item is string => typeof item === 'string')))
      : [],
    concepts: {
      rise_thrust: { ...emptyConcept(), ...(concepts.rise_thrust ?? {}) },
      mass_scaling: { ...emptyConcept(), ...(concepts.mass_scaling ?? {}) },
      model_limits: { ...emptyConcept(), ...(concepts.model_limits ?? {}) },
    },
    updatedAt: typeof source.updatedAt === 'string' ? source.updatedAt : '',
  };
}

export function readLearningProgress(): LearningProgress {
  if (typeof window === 'undefined') return EMPTY_LEARNING_PROGRESS;
  if (cachedProgress) return cachedProgress;
  try {
    const raw = window.localStorage.getItem(LEARNING_STORAGE_KEY);
    cachedProgress = raw ? normalize(JSON.parse(raw)) : createEmptyProgress();
    return cachedProgress;
  } catch {
    cachedProgress = createEmptyProgress();
    return cachedProgress;
  }
}

function persist(progress: LearningProgress) {
  if (typeof window === 'undefined') return;
  cachedProgress = progress;
  try {
    window.localStorage.setItem(LEARNING_STORAGE_KEY, JSON.stringify(progress));
    window.dispatchEvent(new CustomEvent<LearningProgress>(LEARNING_EVENT, { detail: progress }));
  } catch {
    // Private browsing or blocked storage: learning still works in memory for this render.
  }
}

export function subscribeLearningProgress(listener: (progress: LearningProgress) => void) {
  if (typeof window === 'undefined') return () => undefined;
  const onCustom = (event: Event) => listener((event as CustomEvent<LearningProgress>).detail);
  const onStorage = (event: StorageEvent) => {
    if (event.key === LEARNING_STORAGE_KEY) {
      cachedProgress = null;
      listener(readLearningProgress());
    }
  };
  window.addEventListener(LEARNING_EVENT, onCustom);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(LEARNING_EVENT, onCustom);
    window.removeEventListener('storage', onStorage);
  };
}

export function recordLearningEvidence(evidence: LearningEvidence): LearningProgress {
  const progress = readLearningProgress();
  const prior = progress.concepts[evidence.concept];
  const firstCompletion = evidence.correct && !progress.completed.includes(evidence.taskId);
  const mastery = updateBktMastery(
    prior.attempts === 0 ? PRIOR_MASTERY : prior.mastery / 100,
    evidence.correct,
  ) * 100;

  const next: LearningProgress = {
    ...progress,
    xp: progress.xp + (firstCompletion ? evidence.xp ?? 20 : 0),
    completed: firstCompletion ? [...progress.completed, evidence.taskId] : progress.completed,
    concepts: {
      ...progress.concepts,
      [evidence.concept]: {
        attempts: prior.attempts + 1,
        correct: prior.correct + (evidence.correct ? 1 : 0),
        mastery: Math.round(Math.min(100, Math.max(0, mastery))),
      },
    },
    updatedAt: new Date().toISOString(),
  };
  persist(next);
  return next;
}

export function recordLabExploration(): LearningProgress {
  const progress = readLearningProgress();
  if (progress.completed.includes('lab-explore')) return progress;
  const next: LearningProgress = {
    ...progress,
    xp: progress.xp + 10,
    completed: [...progress.completed, 'lab-explore'],
    updatedAt: new Date().toISOString(),
  };
  persist(next);
  return next;
}

export function resetLearningProgress(): LearningProgress {
  const empty = createEmptyProgress();
  persist(empty);
  return empty;
}

export function getLearningCompletion(progress: LearningProgress) {
  return Math.min(100, Math.round((progress.completed.length / TOTAL_LEARNING_TASKS) * 100));
}
import { updateBktMastery } from './bkt.mjs';
