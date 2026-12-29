import React from 'react';
import { BookOpenCheck, CheckCircle2, Flag, XCircle } from 'lucide-react';
import type { QuestionItem } from '../types/exam';
import type { NarratorStatus } from '../hooks/useNarrator';
import { isAnswerCorrect, isAnswered } from '../utils/irt';
import { MathText, MatrixView } from './MathText';
import { NarratorBar } from './NarratorBar';

interface QuestionCardProps {
  question: QuestionItem;
  userAnswer: string | undefined;
  isFlagged: boolean;
  isExamFinished: boolean;
  stimulusSpeech?: string;
  narratorStatus: NarratorStatus;
  narratorLabel: string;
  narratorSupported: boolean;
  onSelectAnswer: (questionNumber: number, value: string) => void;
  onToggleFlag: (questionNumber: number) => void;
  onOpenDiscussion: (question: QuestionItem) => void;
  onSpeak: (text: string, label: string) => void;
  onPauseResume: () => void;
  onStopNarrator: () => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  userAnswer,
  isFlagged,
  isExamFinished,
  stimulusSpeech,
  narratorStatus,
  narratorLabel,
  narratorSupported,
  onSelectAnswer,
  onToggleFlag,
  onOpenDiscussion,
  onSpeak,
  onPauseResume,
  onStopNarrator,
}) => {
  const answered = isAnswered(userAnswer);
  const correct = isExamFinished && isAnswerCorrect(question, userAnswer);
  const wrong = isExamFinished && answered && !correct;

  const fullQuestionSpeech = [
    `Soal nomor ${question.number}.`,
    question.promptSpeech,
    question.statements ? question.statements.join('. ') : '',
    question.options && question.kind !== 'short-answer'
      ? question.options
          .map((o) => `Pilihan ${o.key}: ${o.speechLabel ?? o.label}`)
          .join('. ')
      : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <article
      className="question-wave-frame"
      aria-labelledby={`question-title-${question.number}`}
      data-testid={`question-card-${question.number}`}
    >
      <div className="question-wave-inner p-5 sm:p-6">
        {/* Card top meta row (clean unboxed typography) */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-slate-600">
            <h3
              id={`question-title-${question.number}`}
              className="font-display text-base font-extrabold text-[#0B1B3B] sm:text-lg"
            >
              Nomor {question.number}
            </h3>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="text-blue-700">{question.topic}</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="text-slate-500">{question.difficultyLabel}</span>
            {isExamFinished && (
              <>
                <span aria-hidden="true" className="text-slate-300">·</span>
                {correct ? (
                  <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Benar
                  </span>
                ) : wrong ? (
                  <span className="inline-flex items-center gap-1 font-bold text-rose-700">
                    <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Salah
                  </span>
                ) : (
                  <span className="font-bold text-amber-700">Tidak Dijawab</span>
                )}
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => onToggleFlag(question.number)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 ${
              isFlagged
                ? 'border-amber-400 bg-amber-50 text-amber-800'
                : 'border-slate-200 bg-white text-slate-600 hover:border-amber-300 hover:text-amber-700'
            }`}
            aria-pressed={isFlagged}
          >
            <Flag className="h-3.5 w-3.5" aria-hidden="true" />
            {isFlagged ? 'Ditandai' : 'Tandai Ragu'}
          </button>
        </div>

        {/* Question prompt */}
        <div className="space-y-3 text-[15.5px] leading-relaxed text-[#0B1B3B] sm:text-[16.5px]">
          {question.prompt.split('\n\n').map((para, idx) => (
            <p key={idx}>
              <MathText text={para} />
            </p>
          ))}
        </div>

        {/* Optional statements block (Q16, Q19, Q20) */}
        {question.statements && question.statements.length > 0 && (
          <div className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50/75 px-4 py-3.5">
            <ul
              className={`grid gap-2 text-[15px] font-medium text-[#0B1B3B] ${
                question.kind === 'complex-statements' ? 'sm:grid-cols-2' : 'grid-cols-1'
              }`}
            >
              {question.statements.map((stmt, idx) => (
                <li key={idx} className="math-expr">
                  <MathText text={stmt} />
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Optional P vs Q comparison table (Q17, Q18) */}
        {question.pqTable && (
          <div className="mt-4 overflow-hidden rounded-xl border border-slate-300">
            <table className="w-full border-collapse text-center">
              <thead>
                <tr className="bg-[#0B1B3B] text-white">
                  <th
                    scope="col"
                    className="w-1/2 border-r border-white/20 px-4 py-2.5 font-display text-sm font-bold tracking-wide"
                  >
                    <span className="math-var">P</span>
                  </th>
                  <th scope="col" className="w-1/2 px-4 py-2.5 font-display text-sm font-bold tracking-wide">
                    <span className="math-var">Q</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-slate-50/80">
                  <td className="border-r border-slate-300 px-4 py-3.5 text-[15px] font-semibold text-[#0B1B3B] sm:text-base">
                    <MathText text={question.pqTable.pExpr} />
                  </td>
                  <td className="px-4 py-3.5 text-[15px] font-semibold text-[#0B1B3B] sm:text-base">
                    <MathText text={question.pqTable.qExpr} />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* Answer Input Area */}
        {question.kind === 'short-answer' ? (
          <div className="mt-5">
            <label
              htmlFor={`short-answer-${question.number}`}
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Jawaban Bilangan Cacah
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <input
                id={`short-answer-${question.number}`}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                autoComplete="off"
                value={userAnswer ?? ''}
                disabled={isExamFinished}
                onChange={(e) => {
                  const digitsOnly = e.target.value.replace(/[^0-9]/g, '');
                  onSelectAnswer(question.number, digitsOnly);
                }}
                placeholder={question.inputHint ?? 'Tulis bilangan cacah'}
                className={`w-full max-w-[260px] rounded-xl border-2 px-4 py-3 font-mono text-lg font-bold tabular-nums outline-none transition-colors ${
                  isExamFinished
                    ? correct
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                      : 'border-rose-400 bg-rose-50 text-rose-900'
                    : 'border-slate-300 bg-white text-[#0B1B3B] focus:border-blue-600 focus:ring-2 focus:ring-blue-100'
                }`}
              />
              {isExamFinished && (
                <p className="text-sm font-semibold text-emerald-700 tabular-nums">
                  Kunci Jawaban: {question.correctAnswer}
                </p>
              )}
            </div>
          </div>
        ) : (
          <div
            className="mt-5 grid gap-2.5"
            role="radiogroup"
            aria-label={`Pilihan jawaban untuk soal nomor ${question.number}`}
          >
            {question.options?.map((opt) => {
              const isSelected = userAnswer?.toUpperCase() === opt.key.toUpperCase();
              const isKey = opt.key.toUpperCase() === question.correctAnswer.toUpperCase();

              let optionStyle =
                'border-slate-200 bg-white text-[#0B1B3B] hover:border-blue-400 hover:bg-blue-50/50';
              if (isExamFinished) {
                if (isKey) {
                  optionStyle = 'border-emerald-500 bg-emerald-50/90 text-emerald-950';
                } else if (isSelected && !isKey) {
                  optionStyle = 'border-rose-400 bg-rose-50/90 text-rose-950';
                } else {
                  optionStyle = 'border-slate-200 bg-slate-50/60 text-slate-600';
                }
              } else if (isSelected) {
                optionStyle =
                  'border-blue-600 bg-blue-50 text-[#0B1B3B] shadow-[0_0_0_1px_rgba(37,99,235,0.45)]';
              }

              return (
                <button
                  key={opt.key}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={isExamFinished}
                  onClick={() => onSelectAnswer(question.number, opt.key)}
                  className={`flex w-full items-center gap-3.5 rounded-xl border px-4 py-3 text-left text-[15px] transition-all duration-150 cursor-pointer disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${optionStyle}`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold transition-colors ${
                      isExamFinished && isKey
                        ? 'bg-emerald-600 text-white'
                        : isExamFinished && isSelected && !isKey
                          ? 'bg-rose-600 text-white'
                          : isSelected
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-100 text-[#0B1B3B]'
                    }`}
                  >
                    {opt.key}
                  </span>

                  <span className="min-w-0 flex-1 leading-snug">
                    {opt.matrixRows ? (
                      <MatrixView rows={opt.matrixRows} compact />
                    ) : (
                      <MathText text={opt.label} />
                    )}
                  </span>

                  {isExamFinished && isKey && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 whitespace-nowrap shrink-0">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      Kunci
                    </span>
                  )}
                  {isExamFinished && isSelected && !isKey && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700 whitespace-nowrap shrink-0">
                      <XCircle className="h-4 w-4" aria-hidden="true" />
                      Pilihanmu
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Bottom action bar: Narrator & Gated Discussion button */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <NarratorBar
            compact
            status={narratorStatus}
            activeLabel={narratorLabel}
            isSupported={narratorSupported}
            stimulusText={stimulusSpeech}
            questionText={fullQuestionSpeech}
            onSpeak={onSpeak}
            onPauseResume={onPauseResume}
            onStop={onStopNarrator}
          />

          <button
            type="button"
            disabled={!isExamFinished}
            onClick={() => onOpenDiscussion(question)}
            title={
              isExamFinished
                ? `Buka pembahasan soal nomor ${question.number}`
                : 'Selesaikan try out terlebih dahulu untuk membuka pembahasan'
            }
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold tracking-wide transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600 ${
              isExamFinished
                ? 'bg-gradient-to-r from-[#0B1B3B] to-[#1D4ED8] text-white shadow-sm hover:opacity-95 cursor-pointer'
                : 'border border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
            }`}
          >
            <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
            {isExamFinished ? 'BUKA PEMBAHASAN' : 'PEMBAHASAN TERKUNCI'}
          </button>
        </div>
      </div>
    </article>
  );
};
