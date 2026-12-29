import React from 'react';
import { Pause, Play, Square, Volume2 } from 'lucide-react';
import type { NarratorStatus } from '../hooks/useNarrator';

interface NarratorBarProps {
  status: NarratorStatus;
  activeLabel: string;
  isSupported: boolean;
  stimulusText?: string;
  questionText?: string;
  explanationText?: string;
  onSpeak: (text: string, label: string) => void;
  onPauseResume: () => void;
  onStop: () => void;
  compact?: boolean;
}

export const NarratorBar: React.FC<NarratorBarProps> = ({
  status,
  activeLabel,
  isSupported,
  stimulusText,
  questionText,
  explanationText,
  onSpeak,
  onPauseResume,
  onStop,
  compact = false,
}) => {
  if (!isSupported) {
    return (
      <p className="text-xs text-slate-500">
        Narator suara belum didukung pada browser ini.
      </p>
    );
  }

  const isSpeakingOrPaused = status === 'speaking' || status === 'paused';

  return (
    <div
      className={`flex flex-wrap items-center gap-2 ${
        compact ? '' : 'rounded-xl border border-slate-200/80 bg-slate-50/90 px-3 py-2'
      }`}
      role="group"
      aria-label="Kontrol narator suara"
    >
      <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 whitespace-nowrap shrink-0">
        <Volume2 className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
        Narator
      </span>

      {stimulusText && (
        <button
          type="button"
          onClick={() => onSpeak(stimulusText, 'Stimulus')}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
            activeLabel === 'Stimulus' && isSpeakingOrPaused
              ? 'border-blue-600 bg-blue-600 text-white'
              : 'border-slate-200 bg-white text-[#0B1B3B] hover:border-blue-300 hover:bg-blue-50'
          }`}
        >
          BACA STIMULUS
        </button>
      )}

      {questionText && (
        <button
          type="button"
          onClick={() => onSpeak(questionText, 'Soal')}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
            activeLabel === 'Soal' && isSpeakingOrPaused
              ? 'border-blue-600 bg-blue-600 text-white'
              : 'border-slate-200 bg-white text-[#0B1B3B] hover:border-blue-300 hover:bg-blue-50'
          }`}
        >
          BACA SOAL
        </button>
      )}

      {explanationText && (
        <button
          type="button"
          onClick={() => onSpeak(explanationText, 'Pembahasan')}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
            activeLabel === 'Pembahasan' && isSpeakingOrPaused
              ? 'border-cyan-600 bg-cyan-600 text-white'
              : 'border-cyan-200 bg-white text-cyan-800 hover:border-cyan-400 hover:bg-cyan-50'
          }`}
        >
          BACA PEMBAHASAN
        </button>
      )}

      {isSpeakingOrPaused && (
        <>
          <button
            type="button"
            onClick={onPauseResume}
            className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1.5 text-xs font-semibold text-amber-800 hover:bg-amber-100 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
          >
            {status === 'paused' ? (
              <>
                <Play className="h-3 w-3" aria-hidden="true" /> LANJUTKAN
              </>
            ) : (
              <>
                <Pause className="h-3 w-3" aria-hidden="true" /> JEDA
              </>
            )}
          </button>
          <button
            type="button"
            onClick={onStop}
            className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
          >
            <Square className="h-3 w-3" aria-hidden="true" /> HENTIKAN
          </button>
        </>
      )}
    </div>
  );
};
