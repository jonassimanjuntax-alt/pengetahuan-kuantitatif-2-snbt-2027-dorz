import { useCallback, useEffect, useRef, useState } from 'react';
import {
  detectLanguageFromText,
  normalizeMathForSpeech,
  pickBestVoice,
} from '../utils/speechText';

export type NarratorStatus = 'idle' | 'speaking' | 'paused' | 'unsupported';

export function useNarrator() {
  const [status, setStatus] = useState<NarratorStatus>('idle');
  const [activeLabel, setActiveLabel] = useState<string>('');
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const isSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined';

  useEffect(() => {
    if (!isSupported) {
      setStatus('unsupported');
      return;
    }
    // Preload voices list asynchronously
    window.speechSynthesis.getVoices();
    const handleVoicesChanged = () => {
      window.speechSynthesis.getVoices();
    };
    window.speechSynthesis.addEventListener?.('voiceschanged', handleVoicesChanged);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', handleVoicesChanged);
      window.speechSynthesis.cancel();
    };
  }, [isSupported]);

  const stop = useCallback(() => {
    if (!isSupported) return;
    window.speechSynthesis.cancel();
    utteranceRef.current = null;
    setStatus('idle');
    setActiveLabel('');
  }, [isSupported]);

  const pauseOrResume = useCallback(() => {
    if (!isSupported) return;
    if (status === 'speaking') {
      window.speechSynthesis.pause();
      setStatus('paused');
    } else if (status === 'paused') {
      window.speechSynthesis.resume();
      setStatus('speaking');
    }
  }, [isSupported, status]);

  const speak = useCallback(
    (rawText: string, label: string, forcedLang?: 'id' | 'en') => {
      if (!isSupported || !rawText.trim()) return;
      window.speechSynthesis.cancel();

      const lang = forcedLang ?? detectLanguageFromText(rawText);
      const spokenText = normalizeMathForSpeech(rawText, lang);
      const utterance = new SpeechSynthesisUtterance(spokenText);
      utterance.lang = lang === 'id' ? 'id-ID' : 'en-US';
      utterance.rate = 0.98;
      utterance.pitch = 1.0;

      const voices = window.speechSynthesis.getVoices();
      const chosenVoice = pickBestVoice(voices, lang);
      if (chosenVoice) {
        utterance.voice = chosenVoice;
        utterance.lang = chosenVoice.lang;
      }

      utterance.onstart = () => {
        setStatus('speaking');
        setActiveLabel(label);
      };
      utterance.onend = () => {
        setStatus('idle');
        setActiveLabel('');
      };
      utterance.onerror = () => {
        setStatus('idle');
        setActiveLabel('');
      };

      utteranceRef.current = utterance;
      setStatus('speaking');
      setActiveLabel(label);
      window.speechSynthesis.speak(utterance);
    },
    [isSupported]
  );

  return {
    status,
    activeLabel,
    isSupported,
    speak,
    pauseOrResume,
    stop,
  };
}
