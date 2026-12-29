import React, { useEffect, useState } from 'react';
import { CheckCircle2, Lightbulb, Sparkles, X } from 'lucide-react';
import type { QuestionItem } from '../types/exam';
import type { NarratorStatus } from '../hooks/useNarrator';
import { MathText } from './MathText';
import { NarratorBar } from './NarratorBar';

interface DiscussionModalProps {
  question: QuestionItem | null;
  narratorStatus: NarratorStatus;
  narratorLabel: string;
  narratorSupported: boolean;
  onSpeak: (text: string, label: string) => void;
  onPauseResume: () => void;
  onStopNarrator: () => void;
  onClose: () => void;
}

export const DiscussionModal: React.FC<DiscussionModalProps> = ({
  question,
  narratorStatus,
  narratorLabel,
  narratorSupported,
  onSpeak,
  onPauseResume,
  onStopNarrator,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'formal' | 'fast'>('formal');

  useEffect(() => {
    setActiveTab('formal');
  }, [question?.number]);

  useEffect(() => {
    if (!question) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [question, onClose]);

  if (!question) return null;
  const exp = question.explanation;

  const fullDiscussionSpeech = [
    `Pembahasan soal nomor ${question.number}.`,
    exp.speechSummary,
    `Cara cepat gacor: ${exp.fastTrickTitle}.`,
    exp.fastTrickSteps.join(' '),
  ].join(' ');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1B3B]/65 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="discussion-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-rise flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-gradient-to-r from-[#0B1B3B] via-[#132C61] to-[#0B1B3B] px-5 py-4 text-white sm:px-6">
          <div>
            <p className="text-xs font-semibold text-cyan-300">
              Pembahasan Soal Nomor {question.number} · {question.topic}
            </p>
            <h2
              id="discussion-modal-title"
              className="mt-1 font-display text-xl font-bold tracking-tight"
            >
              Jawaban Benar: {exp.correctAnswerLabel}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              onStopNarrator();
              onClose();
            }}
            aria-label="Tutup pembahasan"
            className="rounded-lg border border-white/20 bg-white/10 p-2 text-white transition-colors hover:bg-white/20 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Narrator + Mode Switch */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3 sm:px-6">
          <div className="inline-flex rounded-xl bg-slate-200/70 p-1" role="tablist" aria-label="Pilih pendekatan pembahasan">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'formal'}
              onClick={() => setActiveTab('formal')}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'formal'
                  ? 'bg-white text-[#0B1B3B] shadow-sm'
                  : 'text-slate-600 hover:text-[#0B1B3B]'
              }`}
            >
              CARA FORMAL
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'fast'}
              onClick={() => setActiveTab('fast')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'fast'
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#0B1B3B]'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              CARA CEPAT GACOR
            </button>
          </div>

          <NarratorBar
            compact
            status={narratorStatus}
            activeLabel={narratorLabel}
            isSupported={narratorSupported}
            explanationText={fullDiscussionSpeech}
            onSpeak={onSpeak}
            onPauseResume={onPauseResume}
            onStop={onStopNarrator}
          />
        </div>

        {/* Body */}
        <div className="slim-scroll flex-1 space-y-5 overflow-y-auto px-5 py-5 text-[15px] leading-relaxed text-slate-700 sm:px-6">
          {/* Core concept & stimulus info */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <h3 className="text-xs font-bold tracking-wide text-blue-700">KONSEP DASAR</h3>
              <p className="mt-1.5 text-sm text-[#0B1B3B]">
                <MathText text={exp.coreConcept} />
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <h3 className="text-xs font-bold tracking-wide text-cyan-700">
                INFORMASI PENTING STIMULUS
              </h3>
              <p className="mt-1.5 text-sm text-[#0B1B3B]">
                <MathText text={exp.stimulusKeyInfo} />
              </p>
            </div>
          </div>

          {activeTab === 'formal' ? (
            <div className="space-y-4">
              <div>
                <h3 className="font-display text-base font-bold text-[#0B1B3B]">
                  Langkah Penyelesaian Formal
                </h3>
                <ol className="mt-3 space-y-2.5">
                  {exp.formalSteps.map((step, i) => (
                    <li
                      key={i}
                      className="flex gap-3 rounded-xl border border-slate-200/80 bg-white px-4 py-3 text-sm sm:text-[15px]"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-100 font-mono text-xs font-bold text-blue-800">
                        {i + 1}
                      </span>
                      <span className="text-[#0B1B3B]">
                        <MathText text={step} />
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-3">
                <p className="text-xs font-bold text-blue-800">RINGKASAN PERHITUNGAN</p>
                <p className="mt-1 font-mono text-sm font-semibold text-[#0B1B3B]">
                  {exp.calculationSummary}
                </p>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  MENGAPA JAWABAN INI BENAR
                </p>
                <p className="mt-1 text-sm text-emerald-950">
                  <MathText text={exp.whyCorrect} />
                </p>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-cyan-200 bg-gradient-to-br from-cyan-50/80 via-white to-blue-50/70 p-5">
              <div className="flex items-center gap-2 text-cyan-800">
                <Lightbulb className="h-5 w-5" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-[#0B1B3B]">
                  {exp.fastTrickTitle}
                </h3>
              </div>
              <ol className="mt-4 space-y-3">
                {exp.fastTrickSteps.map((step, i) => (
                  <li
                    key={i}
                    className="flex gap-3 rounded-xl border border-cyan-200/80 bg-white px-4 py-3 text-sm font-medium text-[#0B1B3B] sm:text-[15px]"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-cyan-600 to-blue-600 font-mono text-xs font-bold text-white">
                      {i + 1}
                    </span>
                    <span>
                      <MathText text={step} />
                    </span>
                  </li>
                ))}
              </ol>
              <div className="mt-4 rounded-xl bg-[#0B1B3B] px-4 py-3 font-mono text-sm font-semibold text-cyan-200">
                {exp.calculationSummary}
              </div>
            </div>
          )}

          {/* Distractor traps */}
          {exp.distractorTraps.length > 0 && (
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
              <h3 className="text-xs font-bold tracking-wide text-amber-800">
                JEBAKAN &amp; KESALAHAN UMUM YANG PERLU DIHINDARI
              </h3>
              <ul className="mt-2 space-y-1.5 text-sm text-amber-950">
                {exp.distractorTraps.map((trap, i) => (
                  <li key={i} className="flex gap-2">
                    <span aria-hidden="true" className="font-bold text-amber-700">•</span>
                    <span>
                      <MathText text={trap} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-end border-t border-slate-200 bg-slate-50 px-5 py-3 sm:px-6">
          <button
            type="button"
            onClick={() => {
              onStopNarrator();
              onClose();
            }}
            className="rounded-xl bg-[#0B1B3B] px-5 py-2.5 text-xs font-bold tracking-wide text-white hover:bg-[#173066] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            TUTUP PEMBAHASAN
          </button>
        </div>
      </div>
    </div>
  );
};
