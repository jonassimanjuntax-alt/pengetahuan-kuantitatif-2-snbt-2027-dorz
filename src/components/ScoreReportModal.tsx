import React, { useEffect } from 'react';
import { Award, BookOpenCheck, RotateCcw, Target, X } from 'lucide-react';
import type { IRTResult } from '../types/exam';

interface ScoreReportModalProps {
  isOpen: boolean;
  result: IRTResult;
  onReviewExplanations: () => void;
  onRequestReset: () => void;
  onClose: () => void;
}

export const ScoreReportModal: React.FC<ScoreReportModalProps> = ({
  isOpen,
  result,
  onReviewExplanations,
  onRequestReset,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const progressRatio = Math.max(0, Math.min(1, (result.score - 200) / 600));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1B3B]/65 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="score-report-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-rise flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Hero Score */}
        <div className="bg-gradient-to-br from-[#0B1B3B] via-[#133273] to-[#0E7490] px-6 py-6 text-white">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-200">
                <Award className="h-4 w-4" aria-hidden="true" />
                Hasil Estimasi Model IRT (2PL EAP)
              </p>
              <h2
                id="score-report-title"
                className="mt-1 font-display text-2xl font-extrabold tracking-tight sm:text-3xl"
              >
                {result.abilityCategory}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup laporan skor"
              className="rounded-lg border border-white/20 bg-white/10 p-2 text-white hover:bg-white/20 cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Main IRT Score Bar */}
          <div className="mt-5 grid items-center gap-5 sm:grid-cols-12">
            <div className="sm:col-span-4">
              <p className="text-xs font-medium text-cyan-200/90">Skor Estimasi SNBT</p>
              <p
                className="font-display text-5xl font-extrabold leading-none text-white tabular-nums"
                data-testid="irt-score-value"
              >
                {result.score}
              </p>
              <p className="mt-1 text-xs text-cyan-100/80 tabular-nums">
                Rentang 200–800 · θ = {result.theta >= 0 ? `+${result.theta}` : result.theta}
              </p>
            </div>

            <div className="sm:col-span-8">
              <div className="mb-1.5 flex justify-between text-xs font-medium text-cyan-100 tabular-nums">
                <span>200</span>
                <span>500 (Rata-rata)</span>
                <span>800</span>
              </div>
              <div className="h-3.5 w-full overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 transition-all duration-500"
                  style={{ width: `${Math.max(4, progressRatio * 100)}%` }}
                />
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-blue-50/95">
                {result.abilitySummary}
              </p>
            </div>
          </div>
        </div>

        {/* Scrollable Details */}
        <div className="slim-scroll flex-1 space-y-6 overflow-y-auto px-6 py-5">
          {/* Breakdown strip */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-center">
              <p className="font-display text-2xl font-extrabold text-emerald-800 tabular-nums">
                {result.correctCount}
              </p>
              <p className="text-xs font-semibold text-emerald-700">Benar</p>
            </div>
            <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3.5 text-center">
              <p className="font-display text-2xl font-extrabold text-rose-800 tabular-nums">
                {result.wrongCount}
              </p>
              <p className="text-xs font-semibold text-rose-700">Salah</p>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-center">
              <p className="font-display text-2xl font-extrabold text-amber-800 tabular-nums">
                {result.unansweredCount}
              </p>
              <p className="text-xs font-semibold text-amber-700">Tidak Dijawab</p>
            </div>
            <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-3.5 text-center">
              <p className="font-display text-2xl font-extrabold text-blue-800 tabular-nums">
                {result.accuracyPercent}%
              </p>
              <p className="text-xs font-semibold text-blue-700">Akurasi</p>
            </div>
          </div>

          {/* Per-topic evaluation */}
          <div>
            <h3 className="font-display text-base font-bold text-[#0B1B3B]">
              Evaluasi Penguasaan per Materi
            </h3>
            <div className="mt-3 space-y-2.5">
              {result.topicEvaluations.map((ev) => (
                <div key={ev.topic} className="rounded-xl border border-slate-200 px-4 py-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                    <span className="font-semibold text-[#0B1B3B]">{ev.topic}</span>
                    <span className="text-xs font-semibold tabular-nums text-slate-600">
                      {ev.correct}/{ev.total} benar · {ev.accuracy}% ·{' '}
                      <span
                        className={
                          ev.status === 'Kuat'
                            ? 'text-emerald-700'
                            : ev.status === 'Cukup'
                              ? 'text-blue-700'
                              : 'text-rose-700'
                        }
                      >
                        {ev.status}
                      </span>
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${
                        ev.status === 'Kuat'
                          ? 'bg-emerald-500'
                          : ev.status === 'Cukup'
                            ? 'bg-blue-500'
                            : 'bg-rose-500'
                      }`}
                      style={{ width: `${ev.accuracy}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Study recommendations */}
          <div className="rounded-xl border border-cyan-200 bg-cyan-50/60 p-4">
            <h3 className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-[#0B1B3B]">
              <Target className="h-4 w-4 text-cyan-700" aria-hidden="true" />
              Rekomendasi Belajar Selanjutnya
            </h3>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
              {result.recommendations.map((rec, i) => (
                <li key={i} className="flex gap-2">
                  <span aria-hidden="true" className="font-bold text-cyan-700">•</span>
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Honest IRT simulation disclaimer */}
          <p className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-500">
            <strong>Catatan Metodologi IRT:</strong> Skor di atas dihitung menggunakan model
            Item Response Theory 2-Parameter Logistic (2PL) dengan estimasi kemampuan Expected A
            Posteriori (EAP) dan parameter kesulitan (<span className="math-var">b</span>) serta
            daya beda (<span className="math-var">a</span>) simulasi yang konsisten. Jawaban
            benar pada soal sulit memberikan kontribusi estimasi kemampuan lebih besar daripada
            soal mudah. Hasil ini merupakan estimasi latihan mandiri, bukan skor IRT resmi SNBT
            BPPP/SNPMB.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-6 py-3.5">
          <button
            type="button"
            onClick={onRequestReset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            ULANGI DARI AWAL
          </button>

          <button
            type="button"
            onClick={onReviewExplanations}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0B1B3B] to-[#1D4ED8] px-5 py-2.5 text-xs font-bold tracking-wide text-white shadow-sm hover:opacity-95 cursor-pointer"
          >
            <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
            LIHAT PEMBAHASAN SOAL
          </button>
        </div>
      </div>
    </div>
  );
};
