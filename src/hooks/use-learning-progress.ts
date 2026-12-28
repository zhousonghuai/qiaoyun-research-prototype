'use client';

import { useSyncExternalStore } from 'react';
import {
  EMPTY_LEARNING_PROGRESS,
  readLearningProgress,
  subscribeLearningProgress,
} from '@/lib/learning-progress';

export function useLearningProgress() {
  const progress = useSyncExternalStore(
    subscribeLearningProgress,
    readLearningProgress,
    () => EMPTY_LEARNING_PROGRESS,
  );
  return { progress, ready: true };
}
