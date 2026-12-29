/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { QUESTIONS, QUESTIONS_BY_NUMBER, QUESTION_GROUPS } from './data/questions';
import type { ExamProgressState, QuestionItem } from './types/exam';
import { useNarrator } from './hooks/useNarrator';
import { evaluateIRT } from './utils/irt';
import { countTotalAnswered } from './utils/examLogic';
import { clearProgress, DEFAULT_PROGRESS, loadProgress, saveProgress } from './utils/storage';
import { CoverPage } from './components/CoverPage';
import { ExamWorkspace } from './components/ExamWorkspace';
import { DiscussionModal } from './components/DiscussionModal';
import { ScoreReportModal } from './components/ScoreReportModal';
import { ConfirmResetModal } from './components/ConfirmResetModal';

export default function App() {
  const [progress, setProgress] = useState<ExamProgressState>(() => {
    const loaded = loadProgress();
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return { ...loaded, started: true };
      }
    }
    return loaded;
  });

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [activeDiscussion, setActiveDiscussion] = useState<QuestionItem | null>(null);
  const [showScoreReport, setShowScoreReport] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const narrator = useNarrator();

  // Persist progress to localStorage whenever state updates
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Soft elapsed timer while exam is in progress
  useEffect(() => {
    if (!progress.started || progress.finished) return;
    const interval = window.setInterval(() => {
      setProgress((prev) => ({
        ...prev,
        elapsedSeconds: prev.elapsedSeconds + 1,
      }));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [progress.started, progress.finished]);

  // Track Fullscreen API state safely
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    if (typeof document === 'undefined') return;
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen?.();
      } else {
        await document.exitFullscreen?.();
      }
    } catch {
      // Ignore fullscreen rejection in restricted iframes gracefully
    }
  }, []);

  const answeredCount = useMemo(
    () => countTotalAnswered(QUESTIONS, progress.answers),
    [progress.answers]
  );

  const irtResult = useMemo(
    () => evaluateIRT(QUESTIONS, progress.answers),
    [progress.answers]
  );

  const handleStart = useCallback(() => {
    narrator.stop();
    setProgress((prev) => ({ ...prev, started: true }));
    if (progress.finished) {
      setShowScoreReport(true);
    }
  }, [narrator, progress.finished]);

  const handleGoHome = useCallback(() => {
    narrator.stop();
    setProgress((prev) => ({ ...prev, started: false }));
  }, [narrator]);

  const handleNavigateGroup = useCallback((idx: number) => {
    const safeIdx = Math.max(0, Math.min(QUESTION_GROUPS.length - 1, idx));
    setProgress((prev) => ({ ...prev, currentGroupIndex: safeIdx }));
  }, []);

  const handleSelectAnswer = useCallback((questionNumber: number, value: string) => {
    setProgress((prev) => {
      if (prev.finished) return prev;
      return {
        ...prev,
        answers: {
          ...prev.answers,
          [questionNumber]: value,
        },
      };
    });
  }, []);

  const handleToggleFlag = useCallback((questionNumber: number) => {
    setProgress((prev) => ({
      ...prev,
      flagged: {
        ...prev.flagged,
        [questionNumber]: !prev.flagged[questionNumber],
      },
    }));
  }, []);

  const handleFinishExam = useCallback(() => {
    narrator.stop();
    setProgress((prev) => ({ ...prev, finished: true }));
    setShowScoreReport(true);
  }, [narrator]);

  const handleConfirmReset = useCallback(() => {
    narrator.stop();
    clearProgress();
    setActiveDiscussion(null);
    setShowScoreReport(false);
    setShowResetConfirm(false);
    setProgress({ ...DEFAULT_PROGRESS });
  }, [narrator]);

  const hasSavedProgress = answeredCount > 0 || progress.currentGroupIndex > 0;

  return (
    <>
      {!progress.started ? (
        <CoverPage
          hasSavedProgress={hasSavedProgress}
          answeredCount={answeredCount}
          totalQuestions={QUESTIONS.length}
          isFinished={progress.finished}
          isFullscreen={isFullscreen}
          onStart={handleStart}
          onToggleFullscreen={toggleFullscreen}
          onRequestReset={() => setShowResetConfirm(true)}
        />
      ) : (
        <ExamWorkspace
          groups={QUESTION_GROUPS}
          questions={QUESTIONS}
          questionsByNumber={QUESTIONS_BY_NUMBER}
          currentGroupIndex={progress.currentGroupIndex}
          answers={progress.answers}
          flagged={progress.flagged}
          elapsedSeconds={progress.elapsedSeconds}
          isFinished={progress.finished}
          isFullscreen={isFullscreen}
          narratorStatus={narrator.status}
          narratorLabel={narrator.activeLabel}
          narratorSupported={narrator.isSupported}
          onGoHome={handleGoHome}
          onNavigateGroup={handleNavigateGroup}
          onSelectAnswer={handleSelectAnswer}
          onToggleFlag={handleToggleFlag}
          onFinishExam={handleFinishExam}
          onOpenScoreReport={() => setShowScoreReport(true)}
          onOpenDiscussion={(q) => {
            narrator.stop();
            setActiveDiscussion(q);
          }}
          onRequestReset={() => setShowResetConfirm(true)}
          onToggleFullscreen={toggleFullscreen}
          onSpeak={narrator.speak}
          onPauseResume={narrator.pauseOrResume}
          onStopNarrator={narrator.stop}
        />
      )}

      <DiscussionModal
        question={activeDiscussion}
        narratorStatus={narrator.status}
        narratorLabel={narrator.activeLabel}
        narratorSupported={narrator.isSupported}
        onSpeak={narrator.speak}
        onPauseResume={narrator.pauseOrResume}
        onStopNarrator={narrator.stop}
        onClose={() => setActiveDiscussion(null)}
      />

      <ScoreReportModal
        isOpen={showScoreReport}
        result={irtResult}
        onReviewExplanations={() => {
          setShowScoreReport(false);
        }}
        onRequestReset={() => {
          setShowScoreReport(false);
          setShowResetConfirm(true);
        }}
        onClose={() => setShowScoreReport(false)}
      />

      <ConfirmResetModal
        isOpen={showResetConfirm}
        onConfirm={handleConfirmReset}
        onCancel={() => setShowResetConfirm(false)}
      />
    </>
  );
}
