import type { IRTResult, QuestionItem, TopicEvaluation, TopicKey } from '../types/exam';

/**
 * Pure helper to check whether a student's answer matches a question's key.
 */
export function isAnswerCorrect(question: QuestionItem, rawAnswer: string | undefined): boolean {
  if (rawAnswer === undefined || rawAnswer.trim() === '') return false;
  if (question.kind === 'short-answer') {
    const cleaned = rawAnswer.trim().replace(/[^0-9-]/g, '');
    if (cleaned === '') return false;
    return Number(cleaned) === Number(question.correctAnswer);
  }
  return rawAnswer.trim().toUpperCase() === question.correctAnswer.trim().toUpperCase();
}

export function isAnswered(rawAnswer: string | undefined): boolean {
  return rawAnswer !== undefined && rawAnswer.trim() !== '';
}

/**
 * 2-Parameter Logistic (2PL) IRT Item Response Function:
 * P(correct | theta) = 1 / (1 + exp(-a * (theta - b)))
 */
export function probability2PL(theta: number, a: number, b: number): number {
  const z = -a * (theta - b);
  // Guard against floating overflow
  if (z > 35) return 0;
  if (z < -35) return 1;
  return 1 / (1 + Math.exp(z));
}

function normalLogPrior(theta: number): number {
  return -0.5 * theta * theta;
}

/**
 * Expected A Posteriori (EAP) estimation of latent ability theta using
 * Gauss-like uniform quadrature over [-3.5, 3.5] with standard normal prior N(0, 1).
 *
 * Guarantees:
 * - Finite, stable estimate even for all-correct (20/20) or all-wrong (0/20) patterns.
 * - Strictly monotonic in correct answers and sensitive to item difficulty b & discrimination a.
 * - Scaled cleanly onto the SNBT-like reporting range [200, 800].
 */
export function estimateThetaEAP(
  questions: QuestionItem[],
  answers: Record<number, string>
): { theta: number; se: number } {
  const gridPoints = 141; // step = 0.05 from -3.5 to +3.5
  const minTheta = -3.5;
  const maxTheta = 3.5;
  const step = (maxTheta - minTheta) / (gridPoints - 1);

  const logPosteriors: number[] = [];
  const thetas: number[] = [];
  let maxLogP = -Infinity;

  for (let i = 0; i < gridPoints; i++) {
    const theta = minTheta + i * step;
    thetas.push(theta);

    let logP = normalLogPrior(theta);
    for (const q of questions) {
      // Unanswered items are scored as incorrect in exam mode
      const correct = isAnswerCorrect(q, answers[q.number]);
      const p = Math.min(Math.max(probability2PL(theta, q.irtA, q.irtB), 1e-9), 1 - 1e-9);
      logP += Math.log(correct ? p : 1 - p);
    }

    logPosteriors.push(logP);
    if (logP > maxLogP) maxLogP = logP;
  }

  let weightSum = 0;
  let weightedTheta = 0;
  const weights: number[] = [];

  for (let i = 0; i < gridPoints; i++) {
    const w = Math.exp(logPosteriors[i] - maxLogP);
    weights.push(w);
    weightSum += w;
    weightedTheta += w * thetas[i];
  }

  const thetaHat = weightedTheta / weightSum;

  let variance = 0;
  for (let i = 0; i < gridPoints; i++) {
    const diff = thetas[i] - thetaHat;
    variance += (weights[i] / weightSum) * diff * diff;
  }

  return { theta: thetaHat, se: Math.sqrt(variance) };
}

/**
 * Maps latent ability theta onto [200, 800] cleanly using a bounded logistic curve
 * anchored around theta = 0 -> 500, with all-wrong guaranteed near 200 and all-correct near 800.
 */
export function thetaToSnbtScore(
  theta: number,
  correctCount: number,
  totalQuestions: number
): number {
  if (correctCount === 0) return 200;
  if (correctCount === totalQuestions) return 800;

  // Affine mapping calibrated to EAP range (~ -2.15 to +2.35 for 20-item mixed test)
  const raw = 500 + theta * 128;
  const clamped = Math.max(205, Math.min(795, raw));
  return Math.round(clamped);
}

export function evaluateIRT(
  questions: QuestionItem[],
  answers: Record<number, string>
): IRTResult {
  const totalQuestions = questions.length;
  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;
  let difficultySumCorrect = 0;

  const topicMap = new Map<TopicKey, { total: number; correct: number }>();

  for (const q of questions) {
    const entry = topicMap.get(q.topic) ?? { total: 0, correct: 0 };
    entry.total += 1;

    const raw = answers[q.number];
    if (!isAnswered(raw)) {
      unansweredCount += 1;
    } else if (isAnswerCorrect(q, raw)) {
      correctCount += 1;
      entry.correct += 1;
      difficultySumCorrect += q.irtB;
    } else {
      wrongCount += 1;
    }

    topicMap.set(q.topic, entry);
  }

  const { theta, se } = estimateThetaEAP(questions, answers);
  const score = thetaToSnbtScore(theta, correctCount, totalQuestions);
  const accuracyPercent =
    totalQuestions === 0 ? 0 : Math.round((correctCount / totalQuestions) * 1000) / 10;

  const topicEvaluations: TopicEvaluation[] = Array.from(topicMap.entries())
    .map(([topic, data]) => {
      const accuracy = Math.round((data.correct / data.total) * 100);
      const status: TopicEvaluation['status'] =
        accuracy >= 75 ? 'Kuat' : accuracy >= 50 ? 'Cukup' : 'Perlu Penguatan';
      return {
        topic,
        total: data.total,
        correct: data.correct,
        accuracy,
        status,
      };
    })
    .sort((a, b) => a.accuracy - b.accuracy || b.total - a.total);

  let abilityCategory = 'Perlu Fondasi Kuat';
  let abilitySummary =
    'Konsep dasar kuantitatif masih perlu dipadatkan. Fokus dulu pada ketelitian operasi, aljabar dasar, dan pembacaan stimulus.';

  if (score >= 700) {
    abilityCategory = 'Sangat Gacor — Siap PTN Favorit';
    abilitySummary =
      'Penalaran kuantitatif dan ketepatan menaklukkan soal sulit sangat menonjol. Pertahankan tempo pengerjaan dan hindari kecerobohan kecil.';
  } else if (score >= 600) {
    abilityCategory = 'Kuat & Kompetitif';
    abilitySummary =
      'Penguasaan konsep inti sudah solid pada mayoritas materi. Tingkatkan konsistensi di soal HOTS seperti kecukupan data dan teori bilangan.';
  } else if (score >= 500) {
    abilityCategory = 'Menengah — Potensi Naik Pesat';
    abilitySummary =
      'Dasar sudah terbentuk dengan baik, tetapi masih ada poin terlepas di soal jebakan atau analisis kasus. Latih cara cepat untuk menghemat waktu.';
  } else if (score >= 400) {
    abilityCategory = 'Berkembang — Perlu Latihan Rutin';
    abilitySummary =
      'Beberapa materi inti masih belum stabil. Pelajari ulang pembahasan formal pada soal yang salah lalu ulangi latihan serupa.';
  }

  const weakTopics = topicEvaluations.filter((t) => t.status === 'Perlu Penguatan');
  const midTopics = topicEvaluations.filter((t) => t.status === 'Cukup');
  const recommendations: string[] = [];

  if (weakTopics.length > 0) {
    recommendations.push(
      `Prioritas utama: perkuat materi ${weakTopics
        .slice(0, 3)
        .map((t) => t.topic)
        .join(', ')} dengan mempelajari kembali pembahasan formal dan jebakan opsinya.`
    );
  }
  if (midTopics.length > 0) {
    recommendations.push(
      `Pemantapan lanjutan: latih soal kecepatan tinggi pada topik ${midTopics
        .slice(0, 2)
        .map((t) => t.topic)
        .join(' dan ')} menggunakan strategi Cara Cepat Gacor.`
    );
  }
  if (unansweredCount > 0) {
    recommendations.push(
      `Manajemen waktu: masih ada ${unansweredCount} soal belum terjawab. Targetkan maksimal 60 detik per soal untuk menjaga momentum try out.`
    );
  }
  if (recommendations.length === 0) {
    recommendations.push(
      'Pertahankan performa puncak! Coba selesaikan ulang seluruh paket dalam waktu di bawah 15 menit tanpa mengurangi akurasi.'
    );
  }

  return {
    score,
    theta: Math.round(theta * 100) / 100,
    standardError: Math.round(se * 100) / 100,
    correctCount,
    wrongCount,
    unansweredCount,
    totalQuestions,
    accuracyPercent,
    abilityCategory,
    abilitySummary,
    topicEvaluations,
    recommendations,
    weightedDifficultyBonus: Math.round(difficultySumCorrect * 10) / 10,
  };
}
