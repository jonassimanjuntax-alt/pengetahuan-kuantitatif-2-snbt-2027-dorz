import type { ExamProgressState } from '../types/exam';

const STORAGE_KEY = 'pkgmj2_snbt2027_progress_v1';

export const DEFAULT_PROGRESS: ExamProgressState = {
  started: false,
  finished: false,
  currentGroupIndex: 0,
  answers: {},
  flagged: {},
  elapsedSeconds: 0,
  lastSavedAt: null,
};

export function loadProgress(): ExamProgressState {
  if (typeof window === 'undefined') return { ...DEFAULT_PROGRESS };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    const parsed = JSON.parse(raw) as Partial<ExamProgressState>;
    return {
      started: Boolean(parsed.started),
      finished: Boolean(parsed.finished),
      currentGroupIndex:
        typeof parsed.currentGroupIndex === 'number' && parsed.currentGroupIndex >= 0
          ? parsed.currentGroupIndex
          : 0,
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      flagged: parsed.flagged && typeof parsed.flagged === 'object' ? parsed.flagged : {},
      elapsedSeconds:
        typeof parsed.elapsedSeconds === 'number' && parsed.elapsedSeconds >= 0
          ? parsed.elapsedSeconds
          : 0,
      lastSavedAt: typeof parsed.lastSavedAt === 'string' ? parsed.lastSavedAt : null,
    };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveProgress(state: ExamProgressState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        ...state,
        lastSavedAt: new Date().toISOString(),
      })
    );
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearProgress(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors gracefully
  }
}
