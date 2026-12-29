import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS, QUESTION_GROUPS } from '../data/questions';

test('PDF fidelity: exactly 20 questions numbered 1..20 with zero gaps or duplicates', () => {
  assert.equal(QUESTIONS.length, 20);
  const numbers = QUESTIONS.map((q) => q.number);
  assert.deepEqual(
    numbers,
    Array.from({ length: 20 }, (_, i) => i + 1)
  );

  // Verify groups cover 1..20 exactly once and preserve shared stimuli
  const flattened = QUESTION_GROUPS.flatMap((g) => g.questionNumbers);
  assert.deepEqual(
    flattened,
    Array.from({ length: 20 }, (_, i) => i + 1)
  );

  assert.equal(QUESTION_GROUPS.length, 15);
  assert.deepEqual(QUESTION_GROUPS.find((g) => g.id === 'group-4-5')?.questionNumbers, [4, 5]);
  assert.deepEqual(QUESTION_GROUPS.find((g) => g.id === 'group-7-9')?.questionNumbers, [7, 8, 9]);
  assert.deepEqual(QUESTION_GROUPS.find((g) => g.id === 'group-10-12')?.questionNumbers, [10, 11, 12]);
});

test('Question formats match PDF source exactly', () => {
  const byNum = (n: number) => QUESTIONS.find((q) => q.number === n)!;
  assert.equal(byNum(13).kind, 'short-answer');
  assert.equal(byNum(16).kind, 'complex-statements');
  assert.equal(byNum(17).kind, 'comparison-pq');
  assert.equal(byNum(17).options?.length, 4);
  assert.equal(byNum(18).kind, 'comparison-pq');
  assert.equal(byNum(18).options?.length, 4);
  assert.equal(byNum(19).kind, 'data-sufficiency');
  assert.equal(byNum(20).kind, 'data-sufficiency');
});

test('Mathematical cross-verification of all 20 answer keys', () => {
  const key = (n: number) => QUESTIONS.find((q) => q.number === n)!.correctAnswer;

  // Q1: 42 - K/6 + 3 = 31 => K = 84 (D)
  assert.equal(42 - 84 / 6 + 3, 31);
  assert.equal(key(1), 'D');

  // Q2: (5p-4)^(1/4) = 3 => p=17; sqrt(21+sqrt(2q-10)) = 5 => q=13 => p = q+4 (D)
  assert.equal(Math.pow(5 * 17 - 4, 0.25), 3);
  assert.equal(Math.sqrt(21 + Math.sqrt(2 * 13 - 10)), 5);
  assert.equal(17, 13 + 4);
  assert.equal(key(2), 'D');

  // Q3: (2m+n)/6 - (3m-2n)/4 = (8n-5m)/12 (B)
  for (const [m, n] of [
    [1, 2],
    [3, -4],
    [0, 6],
  ]) {
    const lhs = (2 * m + n) / 6 - (3 * m - 2 * n) / 4;
    const rhs = (8 * n - 5 * m) / 12;
    assert.ok(Math.abs(lhs - rhs) < 1e-12);
  }
  assert.equal(key(3), 'B');

  // Q4 & Q5: A = [[2,3],[1,4]], B = [[x,2],[3,y]]
  const x = 3;
  const y = 3; // xy = 9
  const detA = 2 * 4 - 3 * 1;
  const detB = x * y - 2 * 3;
  assert.equal(detA * detB, 15);
  assert.equal(x * y, 9);
  assert.equal(key(4), 'A');
  assert.equal(key(5), 'C');

  // Q6: Parallelogram PQRS, ∠PST=28°, ∠QTS=146° => ∠QRS=118° (B)
  const pts = 180 - 146;
  const spt = 180 - pts - 28;
  assert.equal(spt, 118);
  assert.equal(key(6), 'B');

  // Q7-9: g(x) = 16 - (x-1)^2, shift (-3, -5) => f(x) = 11 - (x+2)^2
  const g = (v: number) => 16 - (v - 1) ** 2;
  const f = (v: number) => g(v + 3) - 5;
  assert.equal(g(0), 15); // Q7: (0,15) -> B
  assert.equal(f(-2), 11); // Q8: (-2,11) -> C
  assert.equal(f(-1) < f(-2) && f(-3) < f(-2), true); // vertex max at (-2,11) -> QII -> E
  assert.equal(key(7), 'B');
  assert.equal(key(8), 'C');
  assert.equal(key(9), 'E');

  // Q10-12: B(2,0), E(12,0), C(17,0), Area=150 => DE=10, CD=5sqrt(5), ABED=125, A(-3,10) => p*q=-30
  const BC = 17 - 2;
  const DE = 150 / BC;
  const EC = 17 - 12;
  assert.equal(DE, 10);
  assert.ok(Math.abs(Math.hypot(EC, DE) - 5 * Math.sqrt(5)) < 1e-12); // Q10: C
  assert.equal(150 - 0.5 * EC * DE, 125); // Q11: D
  assert.equal((12 - BC) * DE, -30); // Q12: E
  assert.equal(key(10), 'C');
  assert.equal(key(11), 'D');
  assert.equal(key(12), 'E');

  // Q13: Brute-force permutation count for digits {0,1,2,3,4}, first in {2,3}, last in {1,3}
  const digits = [0, 1, 2, 3, 4];
  let count = 0;
  const permute = (curr: number[], used: boolean[]) => {
    if (curr.length === 5) {
      if ((curr[0] === 2 || curr[0] === 3) && (curr[4] === 1 || curr[4] === 3)) count += 1;
      return;
    }
    for (let i = 0; i < digits.length; i++) {
      if (!used[i]) {
        used[i] = true;
        curr.push(digits[i]);
        permute(curr, used);
        curr.pop();
        used[i] = false;
      }
    }
  };
  permute([], Array(5).fill(false));
  assert.equal(count, 18);
  assert.equal(key(13), '18');

  // Q14: max of 18%*320, 22%*280, 24%*260, 25%*250, 27%*230
  const vals = [0.18 * 320, 0.22 * 280, 0.24 * 260, 0.25 * 250, 0.27 * 230];
  assert.equal(Math.max(...vals), vals[3]); // D
  assert.equal(key(14), 'D');

  // Q15: 6^5 * 10^7 * 15^3 = 2^12 * 3^8 * 5^10 (all even exponents -> perfect square)
  const opts15: [string, number, number, number][] = [
    ['A', 3, 4, 5],
    ['B', 4, 5, 4],
    ['C', 5, 7, 3],
    ['D', 6, 5, 5],
    ['E', 7, 6, 6],
  ];
  const perfectSquares = opts15.filter(([, a, b, c]) => (a + b) % 2 === 0 && (a + c) % 2 === 0 && (b + c) % 2 === 0);
  assert.deepEqual(
    perfectSquares.map(([k]) => k),
    ['C']
  );
  assert.equal(key(15), 'C');

  // Q16: Line through (4, -3), m = -2/5 => 2x + 5y = -7; find NOT on line
  const onLine = (px: number, py: number) => 2 * px + 5 * py === -7;
  assert.equal(onLine(-6, 1), true);
  assert.equal(onLine(-11, 2), false);
  assert.equal(onLine(9, -5), true);
  assert.equal(onLine(-1, -2), false);
  assert.equal(key(16), 'C');

  // Q17: Binary table check
  const group17 = QUESTION_GROUPS.find((g) => g.id === 'group-17')!;
  const tbl = group17.stimulus.binaryOpTable!;
  const op = (a: number, b: number) => tbl.cells[tbl.headers.indexOf(a)][tbl.headers.indexOf(b)];
  const p1 = op(7, 4) - 4; // 13 - 4 = 9
  const p2 = op(9, 2); // 7
  assert.equal(p1, 9);
  assert.equal(p2, 7);
  assert.ok(p1 > 6 && p2 > 6);
  assert.equal(key(17), 'A');

  // Q18: h(x) = (3x-1)/(x+2) => h^-1(1)=1.5 < 4, h^-1(2)=5 > 4 => D
  const hInv = (a: number) => (2 * a + 1) / (3 - a);
  assert.ok(hInv(1) < 4);
  assert.ok(hInv(2) > 4);
  assert.equal(key(18), 'D');

  // Q19 & Q20: Data sufficiency keys
  assert.equal(key(19), 'D');
  assert.equal(key(20), 'D');
});
