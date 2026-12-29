import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS } from '../data/questions';
import { evaluateIRT, isAnswerCorrect } from './irt';

test('IRT score bounds: all unanswered -> 200', () => {
  const res = evaluateIRT(QUESTIONS, {});
  assert.equal(res.score, 200);
  assert.equal(res.correctCount, 0);
  assert.equal(res.unansweredCount, 20);
  assert.equal(res.wrongCount, 0);
  assert.equal(res.accuracyPercent, 0);
});

test('IRT score bounds: all correct -> 800', () => {
  const perfect: Record<number, string> = {};
  for (const q of QUESTIONS) {
    perfect[q.number] = q.correctAnswer;
  }
  const res = evaluateIRT(QUESTIONS, perfect);
  assert.equal(res.score, 800);
  assert.equal(res.correctCount, 20);
  assert.equal(res.wrongCount, 0);
  assert.equal(res.unansweredCount, 0);
  assert.equal(res.accuracyPercent, 100);
});

test('IRT monotonicity and difficulty sensitivity: harder items boost theta more', () => {
  // Easiest 3 items (Q1, Q3, Q2)
  const easyOnly: Record<number, string> = {
    1: QUESTIONS[0].correctAnswer,
    2: QUESTIONS[1].correctAnswer,
    3: QUESTIONS[2].correctAnswer,
  };
  // Hardest 3 items (Q15, Q19, Q20)
  const hardOnly: Record<number, string> = {
    15: QUESTIONS[14].correctAnswer,
    19: QUESTIONS[18].correctAnswer,
    20: QUESTIONS[19].correctAnswer,
  };

  const easyRes = evaluateIRT(QUESTIONS, easyOnly);
  const hardRes = evaluateIRT(QUESTIONS, hardOnly);

  assert.equal(easyRes.correctCount, 3);
  assert.equal(hardRes.correctCount, 3);
  assert.ok(
    hardRes.score > easyRes.score,
    `Expected harder 3 correct (${hardRes.score}) > easier 3 correct (${easyRes.score})`
  );
  assert.ok(hardRes.theta > easyRes.theta);
});

test('Short-answer validation handles whitespace and leading zeros cleanly', () => {
  const q13 = QUESTIONS.find((q) => q.number === 13)!;
  assert.equal(isAnswerCorrect(q13, '18'), true);
  assert.equal(isAnswerCorrect(q13, ' 018 '), true);
  assert.equal(isAnswerCorrect(q13, '24'), false);
  assert.equal(isAnswerCorrect(q13, ''), false);
});
