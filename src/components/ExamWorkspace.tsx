import React, { useEffect, useState } from 'react';
import {
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Grid2x2,
  Home,
  Maximize2,
  Minimize2,
  RotateCcw,
  X,
} from 'lucide-react';
import type { QuestionGroup, QuestionItem } from '../types/exam';
import type { NarratorStatus } from '../hooks/useNarrator';
import { getSlideMotivation } from '../data/motivations';
import { countTotalAnswered, formatTimer, getGroupAnsweredStatus } from '../utils/examLogic';
import { isAnswerCorrect, isAnswered } from '../utils/irt';
import { QuestionCard } from './QuestionCard';
import { StimulusRenderer } from './StimulusRenderer';

interface ExamWorkspaceProps {
  groups: QuestionGroup[];
  questions: QuestionItem[];
  questionsByNumber: Record<number, QuestionItem>;
  currentGroupIndex: number;
  answers: Record<number, string>;
  flagged: Record<number, boolean>;
  elapsedSeconds: number;
  isFinished: boolean;
  isFullscreen: boolean;
  narratorStatus: NarratorStatus;
  narratorLabel: string;
  narratorSupported: boolean;
  onGoHome: () => void;
  onNavigateGroup: (index: number) => void;
  onSelectAnswer: (questionNumber: number, value: string) => void;
  onToggleFlag: (questionNumber: number) => void;
  onFinishExam: () => void;
  onOpenScoreReport: () => void;
  onOpenDiscussion: (question: QuestionItem) => void;
  onRequestReset: () => void;
  onToggleFullscreen: () => void;
  onSpeak: (text: string, label: string) => void;
  onPauseResume: () => void;
  onStopNarrator: () => void;
}

export const ExamWorkspace: React.FC<ExamWorkspaceProps> = ({
  groups,
  questions,
  questionsByNumber,
  currentGroupIndex,
  answers,
  flagged,
  elapsedSeconds,
  isFinished,
  isFullscreen,
  narratorStatus,
  narratorLabel,
  narratorSupported,
  onGoHome,
  onNavigateGroup,
  onSelectAnswer,
  onToggleFlag,
  onFinishExam,
  onOpenScoreReport,
  onOpenDiscussion,
  onRequestReset,
  onToggleFullscreen,
  onSpeak,
  onPauseResume,
  onStopNarrator,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const currentGroup = groups[currentGroupIndex] ?? groups[0];
  const groupQuestions = currentGroup.questionNumbers.map((num) => questionsByNumber[num]);
  const motivation = getSlideMotivation(currentGroupIndex);
  const totalAnswered = countTotalAnswered(questions, answers);
  const totalQuestions = questions.length;
  const unansweredCount = totalQuestions - totalAnswered;
  const progressPercent = Math.round((totalAnswered / totalQuestions) * 100);
  const hasStimulus = currentGroup.stimulus.type !== 'none';
  const isSharedGroup = currentGroup.questionNumbers.length > 1;

  // Scroll to top smoothly when switching slide
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentGroupIndex]);

  const handleSelectSlide = (idx: number) => {
    onStopNarrator();
    onNavigateGroup(idx);
    setDrawerOpen(false);
  };

  const renderNavigatorGrid = () => (
    <div className="space-y-4">
      <div>
        <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-600">
          <span>Navigasi Slide &amp; Nomor</span>
          <span className="tabular-nums text-blue-700">
            {totalAnswered}/{totalQuestions}
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Grouped slide navigation */}
      <div className="grid grid-cols-3 gap-2">
        {groups.map((grp, idx) => {
          const status = getGroupAnsweredStatus(grp, answers);
          const isCurrent = idx === currentGroupIndex;
          const anyFlagged = grp.questionNumbers.some((n) => flagged[n]);
          const allCorrect =
            isFinished &&
            grp.questionNumbers.every((n) => isAnswerCorrect(questionsByNumber[n], answers[n]));
          const anyWrong =
            isFinished &&
            grp.questionNumbers.some(
              (n) => isAnswered(answers[n]) && !isAnswerCorrect(questionsByNumber[n], answers[n])
            );

          let btnStyle = 'border-slate-200 bg-white text-slate-700 hover:border-blue-300';
          if (isFinished) {
            if (allCorrect) {
              btnStyle = 'border-emerald-400 bg-emerald-50 text-emerald-900';
            } else if (anyWrong) {
              btnStyle = 'border-rose-300 bg-rose-50 text-rose-900';
            } else {
              btnStyle = 'border-amber-300 bg-amber-50 text-amber-900';
            }
          } else if (status === 'complete') {
            btnStyle = 'border-emerald-400 bg-emerald-50 text-emerald-900';
          } else if (status === 'partial') {
            btnStyle = 'border-cyan-400 bg-cyan-50 text-cyan-900';
          }

          if (isCurrent) {
            btnStyle += ' ring-2 ring-blue-600 ring-offset-1 border-blue-600 font-extrabold';
          }

          return (
            <button
              key={grp.id}
              type="button"
              onClick={() => handleSelectSlide(idx)}
              className={`relative flex flex-col items-center justify-center rounded-xl border px-2 py-2 text-center transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${btnStyle}`}
              aria-current={isCurrent ? 'step' : undefined}
              aria-label={`Buka ${grp.label} (${status === 'complete' ? 'selesai dijawab' : status === 'partial' ? 'sebagian dijawab' : 'belum dijawab'})`}
            >
              <span className="text-[11px] font-bold tabular-nums leading-tight">
                {grp.questionNumbers.length > 1
                  ? `${grp.questionNumbers[0]}–${grp.questionNumbers[grp.questionNumbers.length - 1]}`
                  : grp.questionNumbers[0]}
              </span>
              <span className="mt-0.5 text-[9px] font-medium opacity-75 whitespace-nowrap">
                {grp.questionNumbers.length > 1 ? 'Grup' : 'Tunggal'}
              </span>
              {anyFlagged && (
                <Flag
                  className="absolute right-1 top-1 h-2.5 w-2.5 fill-amber-500 text-amber-600"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Compact Legend */}
      <div className="space-y-1.5 border-t border-slate-200 pt-3 text-[11px] text-slate-600">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded border border-emerald-400 bg-emerald-50" aria-hidden="true" />
          <span>{isFinished ? 'Semua Benar' : 'Sudah Dijawab'}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded border border-cyan-400 bg-cyan-50" aria-hidden="true" />
          <span>Sebagian Dijawab (Grup)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded border border-slate-200 bg-white" aria-hidden="true" />
          <span>Belum Dijawab</span>
        </div>
        <div className="flex items-center gap-2">
          <Flag className="h-3 w-3 fill-amber-500 text-amber-600" aria-hidden="true" />
          <span>Ditandai Ragu</span>
        </div>
      </div>

      {/* Finish / Score Report & Reset actions */}
      <div className="space-y-2 border-t border-slate-200 pt-3">
        {isFinished ? (
          <button
            type="button"
            onClick={onOpenScoreReport}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0B1B3B] to-[#1D4ED8] px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:opacity-95 cursor-pointer"
          >
            <Award className="h-4 w-4" aria-hidden="true" />
            LIHAT SKOR IRT
          </button>
        ) : (
          <button
            type="button"
            onClick={onFinishExam}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:opacity-95 cursor-pointer"
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            SELESAI &amp; LIHAT SKOR
          </button>
        )}

        <button
          type="button"
          onClick={onRequestReset}
          className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          RESET PROGRES
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F9FF] text-[#0B1B3B]">
      {/* Sticky Top Header (compact for mobile 15% sticky cap) */}
      <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
        {/* Motivation strip */}
        <div className="bg-gradient-to-r from-[#0B1B3B] via-[#133273] to-[#0E7490] px-4 py-1.5 text-center text-[11px] font-medium text-cyan-50 sm:text-xs">
          {motivation.header}
        </div>

        {/* Main workspace toolbar */}
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              onClick={onGoHome}
              aria-label="Kembali ke halaman cover"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0B1B3B] hover:border-blue-300 hover:bg-blue-50 cursor-pointer"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-extrabold tracking-tight text-[#0B1B3B] sm:text-base">
                PK GACOR MISTER JONAS 2
              </p>
              <p className="truncate text-[11px] font-medium text-slate-500 tabular-nums">
                Slide {currentGroupIndex + 1}/{groups.length} · {currentGroup.label} · {totalAnswered}/
                {totalQuestions} terjawab
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Timer */}
            <div
              className="hidden items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-xs font-semibold text-[#0B1B3B] tabular-nums sm:inline-flex"
              aria-label="Waktu pengerjaan berjalan"
            >
              <Clock className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
              {formatTimer(elapsedSeconds)}
            </div>

            {/* Mobile navigator drawer toggle */}
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0B1B3B] hover:border-blue-300 hover:bg-blue-50 lg:hidden cursor-pointer whitespace-nowrap shrink-0"
              aria-label="Buka navigasi nomor soal"
            >
              <Grid2x2 className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
              <span>Daftar</span>
            </button>

            {/* Fullscreen toggle */}
            <button
              type="button"
              onClick={onToggleFullscreen}
              aria-label={isFullscreen ? 'Keluar fullscreen' : 'Masuk fullscreen'}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0B1B3B] hover:border-blue-300 hover:bg-blue-50 cursor-pointer whitespace-nowrap shrink-0"
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
              )}
              <span className="hidden md:inline">
                {isFullscreen ? 'Keluar' : 'Fullscreen'}
              </span>
            </button>
          </div>
        </div>

        {/* Thin progress line */}
        <div className="h-[3px] w-full bg-slate-100">
          <div
            className="h-full bg-gradient-to-r from-[#1D4ED8] via-[#0284C7] to-[#06B6D4] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </header>

      {/* Main Content Layout */}
      <main className="mx-auto grid w-full max-w-7xl flex-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12">
        {/* Desktop Sidebar Navigator */}
        <aside
          aria-label="Navigasi soal"
          className="hidden lg:col-span-3 lg:block"
        >
          <div className="sticky top-[104px] rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm">
            {renderNavigatorGrid()}
          </div>
        </aside>

        {/* Question Slide Area */}
        <div className="min-w-0 lg:col-span-9">
          {/* Group intro label & unanswered alert */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-x-2 text-xs font-semibold text-slate-600 sm:text-sm">
              <span className="font-display font-bold text-[#0B1B3B]">{currentGroup.label}</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="text-cyan-700">
                {isSharedGroup
                  ? `Kelompok Stimulus Bersama (${currentGroup.questionNumbers.length} soal)`
                  : 'Soal Mandiri'}
              </span>
              {unansweredCount > 0 && !isFinished && (
                <>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span className="text-amber-700 tabular-nums">
                    {unansweredCount} soal belum dijawab
                  </span>
                </>
              )}
            </div>

            {isFinished && (
              <button
                type="button"
                onClick={onOpenScoreReport}
                className="text-xs font-bold text-blue-700 underline underline-offset-2 hover:text-cyan-700 cursor-pointer"
              >
                Lihat Ringkasan Skor IRT
              </button>
            )}
          </div>

          {/* Stimulus & Questions: keep shared stimulus visible cleanly */}
          {hasStimulus ? (
            isSharedGroup ? (
              <div className="grid items-start gap-6 xl:grid-cols-12">
                <div className="xl:sticky xl:top-[104px] xl:col-span-5">
                  <StimulusRenderer stimulus={currentGroup.stimulus} />
                </div>
                <div className="space-y-6 xl:col-span-7">
                  {groupQuestions.map((q) => (
                    <QuestionCard
                      key={q.number}
                      question={q}
                      userAnswer={answers[q.number]}
                      isFlagged={Boolean(flagged[q.number])}
                      isExamFinished={isFinished}
                      stimulusSpeech={currentGroup.stimulus.speechText}
                      narratorStatus={narratorStatus}
                      narratorLabel={narratorLabel}
                      narratorSupported={narratorSupported}
                      onSelectAnswer={onSelectAnswer}
                      onToggleFlag={onToggleFlag}
                      onOpenDiscussion={onOpenDiscussion}
                      onSpeak={onSpeak}
                      onPauseResume={onPauseResume}
                      onStopNarrator={onStopNarrator}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                <StimulusRenderer stimulus={currentGroup.stimulus} />
                {groupQuestions.map((q) => (
                  <QuestionCard
                    key={q.number}
                    question={q}
                    userAnswer={answers[q.number]}
                    isFlagged={Boolean(flagged[q.number])}
                    isExamFinished={isFinished}
                    stimulusSpeech={currentGroup.stimulus.speechText}
                    narratorStatus={narratorStatus}
                    narratorLabel={narratorLabel}
                    narratorSupported={narratorSupported}
                    onSelectAnswer={onSelectAnswer}
                    onToggleFlag={onToggleFlag}
                    onOpenDiscussion={onOpenDiscussion}
                    onSpeak={onSpeak}
                    onPauseResume={onPauseResume}
                    onStopNarrator={onStopNarrator}
                  />
                ))}
              </div>
            )
          ) : (
            <div className="space-y-5">
              {groupQuestions.map((q) => (
                <QuestionCard
                  key={q.number}
                  question={q}
                  userAnswer={answers[q.number]}
                  isFlagged={Boolean(flagged[q.number])}
                  isExamFinished={isFinished}
                  narratorStatus={narratorStatus}
                  narratorLabel={narratorLabel}
                  narratorSupported={narratorSupported}
                  onSelectAnswer={onSelectAnswer}
                  onToggleFlag={onToggleFlag}
                  onOpenDiscussion={onOpenDiscussion}
                  onSpeak={onSpeak}
                  onPauseResume={onPauseResume}
                  onStopNarrator={onStopNarrator}
                />
              ))}
            </div>
          )}

          {/* Previous / Next Navigation Bar */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm">
            <button
              type="button"
              disabled={currentGroupIndex === 0}
              onClick={() => handleSelectSlide(currentGroupIndex - 1)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-[#0B1B3B] transition-colors hover:border-blue-400 hover:bg-blue-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              Sebelumnya
            </button>

            <span className="text-xs font-semibold text-slate-500 tabular-nums">
              Halaman {currentGroupIndex + 1} dari {groups.length}
            </span>

            {currentGroupIndex < groups.length - 1 ? (
              <button
                type="button"
                onClick={() => handleSelectSlide(currentGroupIndex + 1)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#0B1B3B] to-[#1D4ED8] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-opacity hover:opacity-95 cursor-pointer whitespace-nowrap shrink-0"
              >
                Selanjutnya
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : isFinished ? (
              <button
                type="button"
                onClick={onOpenScoreReport}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:opacity-95 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Award className="h-4 w-4" aria-hidden="true" />
                Skor IRT
              </button>
            ) : (
              <button
                type="button"
                onClick={onFinishExam}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:opacity-95 cursor-pointer whitespace-nowrap shrink-0"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Selesai &amp; Nilai
              </button>
            )}
          </div>
        </div>
      </main>

      {/* Mobile Drawer Navigator */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#0B1B3B]/50 backdrop-blur-sm lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Panel navigasi nomor soal"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="slim-scroll flex h-full w-full max-w-[300px] flex-col overflow-y-auto bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
              <h2 className="font-display text-base font-bold text-[#0B1B3B]">Navigasi Soal</h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Tutup navigasi soal"
                className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            {renderNavigatorGrid()}
          </div>
        </div>
      )}

      {/* Consistent Motivational Footer */}
      <footer className="mt-auto border-t border-slate-200/90 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-1.5 px-4 py-3 text-center sm:flex-row sm:px-6 sm:text-left">
          <p className="text-xs font-medium text-slate-600">{motivation.footer}</p>
          <p className="text-xs font-semibold text-[#0B1B3B] whitespace-nowrap shrink-0">
            Progres tersimpan otomatis
          </p>
        </div>
      </footer>
    </div>
  );
};
