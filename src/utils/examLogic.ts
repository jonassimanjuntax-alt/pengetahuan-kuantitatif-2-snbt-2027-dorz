import type { QuestionGroup, QuestionItem } from '../types/exam';
import { isAnswered } from './irt';

export function getGroupAnsweredStatus(
  group: QuestionGroup,
  answers: Record<number, string>
): 'complete' | 'partial' | 'empty' {
  let answered = 0;
  for (const num of group.questionNumbers) {
    if (isAnswered(answers[num])) answered += 1;
  }
  if (answered === 0) return 'empty';
  if (answered === group.questionNumbers.length) return 'complete';
  return 'partial';
}

export function countTotalAnswered(
  questions: QuestionItem[],
  answers: Record<number, string>
): number {
  let count = 0;
  for (const q of questions) {
    if (isAnswered(answers[q.number])) count += 1;
  }
  return count;
}

export function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
