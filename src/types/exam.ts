export type QuestionKind =
  | 'multiple-choice' // A-E standard
  | 'comparison-pq' // A-D P vs Q table
  | 'data-sufficiency' // A-E (1) & (2) sufficiency
  | 'complex-statements' // A-E (1)(2)(3)(4) combination
  | 'short-answer'; // Bilangan cacah input

export type TopicKey =
  | 'Aljabar & Operasi'
  | 'Matriks'
  | 'Geometri & Sudut'
  | 'Fungsi & Kurva'
  | 'Pencacahan & Peluang'
  | 'Teori Bilangan'
  | 'Operasi Khusus'
  | 'Kecukupan Data';

export type StimulusType =
  | 'none'
  | 'matrices'
  | 'parallelogram-angle'
  | 'parabola-shift'
  | 'parallelogram-coord'
  | 'binary-op-table';

export interface MatrixData {
  name: string;
  rows: (string | number)[][];
}

export interface BinaryOpTableData {
  symbol: string;
  headers: number[];
  cells: number[][];
}

export interface PQTableData {
  pExpr: string;
  qExpr: string;
}

export interface StimulusBlock {
  type: StimulusType;
  title?: string;
  text?: string;
  speechText?: string;
  matrices?: MatrixData[];
  binaryOpTable?: BinaryOpTableData;
  note?: string;
}

export interface QuestionOption {
  key: string; // 'A', 'B', 'C', 'D', 'E'
  label: string;
  speechLabel?: string;
  matrixRows?: (string | number)[][];
}

export interface QuestionExplanation {
  correctAnswerLabel: string;
  coreConcept: string;
  stimulusKeyInfo: string;
  formalSteps: string[];
  calculationSummary: string;
  whyCorrect: string;
  distractorTraps: string[];
  fastTrickTitle: string;
  fastTrickSteps: string[];
  speechSummary: string;
}

export interface QuestionItem {
  number: number; // 1..20 matching PDF order exactly
  kind: QuestionKind;
  topic: TopicKey;
  difficultyLabel: 'Mudah' | 'Sedang' | 'Sulit' | 'HOTS';
  // Simulated 2PL IRT parameters (a: discrimination, b: difficulty)
  irtA: number;
  irtB: number;
  language: 'id' | 'en';
  prompt: string;
  promptSpeech: string;
  statements?: string[]; // For (1)-(4) or (1)-(2)
  pqTable?: PQTableData;
  inputHint?: string;
  options?: QuestionOption[];
  correctAnswer: string; // Option key ('A'..'E') or integer string ('18')
  explanation: QuestionExplanation;
}

export interface QuestionGroup {
  id: string;
  label: string; // e.g., "Soal 4–5" or "Soal 1"
  stimulus: StimulusBlock;
  questionNumbers: number[];
}

export interface ExamProgressState {
  started: boolean;
  finished: boolean;
  currentGroupIndex: number;
  answers: Record<number, string>;
  flagged: Record<number, boolean>;
  elapsedSeconds: number;
  lastSavedAt: string | null;
}

export interface TopicEvaluation {
  topic: TopicKey;
  total: number;
  correct: number;
  accuracy: number;
  status: 'Kuat' | 'Cukup' | 'Perlu Penguatan';
}

export interface IRTResult {
  score: number; // 200..800
  theta: number; // -3..+3
  standardError: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  totalQuestions: number;
  accuracyPercent: number;
  abilityCategory: string;
  abilitySummary: string;
  topicEvaluations: TopicEvaluation[];
  recommendations: string[];
  weightedDifficultyBonus: number;
}
