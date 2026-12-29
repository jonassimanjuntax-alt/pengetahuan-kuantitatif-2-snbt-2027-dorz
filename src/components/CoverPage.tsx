import React from 'react';
import { ArrowRight, Maximize2, Minimize2, RotateCcw } from 'lucide-react';
import { COVER_MOTIVATION } from '../data/motivations';

interface CoverPageProps {
  hasSavedProgress: boolean;
  answeredCount: number;
  totalQuestions: number;
  isFinished: boolean;
  isFullscreen: boolean;
  onStart: () => void;
  onToggleFullscreen: () => void;
  onRequestReset: () => void;
}

export const CoverPage: React.FC<CoverPageProps> = ({
  hasSavedProgress,
  answeredCount,
  totalQuestions,
  isFinished,
  isFullscreen,
  onStart,
  onToggleFullscreen,
  onRequestReset,
}) => {
  return (
    <div className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#F6F9FF] text-[#0B1B3B]">
      {/* Subtle architectural coordinate grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(11, 27, 59, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(11, 27, 59, 0.04) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      {/* Refined top-right & bottom-left ambient cyan/electric-blue radial washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full opacity-35 blur-3xl"
        style={{ background: 'radial-gradient(circle, #06b6d4 0%, #2563eb 55%, transparent 78%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-44 -left-32 h-[440px] w-[440px] rounded-full opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, #2563eb 0%, #0b1b3b 65%, transparent 80%)' }}
      />

      {/* Consistent Header with Motivation */}
      <header className="relative z-10 border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <div className="min-w-0">
            <p className="truncate text-xs font-medium text-slate-600 sm:text-[13px]">
              {COVER_MOTIVATION.header}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleFullscreen}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1B3B] transition-colors hover:border-blue-300 hover:bg-blue-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              aria-label={isFullscreen ? 'Keluar dari mode fullscreen' : 'Masuk ke mode fullscreen'}
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                  <span className="hidden sm:inline">Keluar Fullscreen</span>
                </>
              ) : (
                <>
                  <Maximize2 className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                  <span className="hidden sm:inline">Fullscreen</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Hero Cover */}
      <main className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 items-center gap-10 px-5 py-10 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:py-12">
        {/* Left Dominant Title Column */}
        <div className="lg:col-span-7">
          <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wider text-blue-700 sm:text-sm">
            <span>PERSIAPAN SNBT 2027</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="text-cyan-700">Pengajar: MISTER JONAS</span>
          </div>

          <h1
            className="font-display text-[clamp(2.25rem,4.6vw,3.95rem)] font-extrabold leading-[1.06] tracking-tight text-[#0B1B3B]"
            style={{ textWrap: 'balance' }}
          >
            PENGETAHUAN KUANTITATIF{' '}
            <span className="bg-gradient-to-r from-[#1D4ED8] via-[#0284C7] to-[#06B6D4] bg-clip-text text-transparent">
              GACOR
            </span>{' '}
            MISTER JONAS 2
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-[17px]">
            Latihan dan try out terstruktur berbasis analisis struktur soal SNBT terbaru—lengkap
            dengan stimulus visual presisi, narator suara otomatis bahasa Indonesia, pembahasan
            formal serta cara cepat, dan estimasi skor model IRT (200–800).
          </p>

          {/* Compact unboxed summary metadata */}
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-y border-slate-200/80 py-3.5 text-[13.5px] text-slate-700 tabular-nums">
            <span className="whitespace-nowrap">
              <strong className="font-bold text-[#0B1B3B]">20</strong> Soal Terverifikasi
            </span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="whitespace-nowrap">
              <strong className="font-bold text-[#0B1B3B]">15</strong> Slide Kelompok
            </span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="whitespace-nowrap">
              <strong className="font-bold text-[#0B1B3B]">20</strong> Menit
            </span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="whitespace-nowrap">
              IRT <strong className="font-bold text-[#0B1B3B]">200–800</strong>
            </span>
          </div>

          {/* Primary Action */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onStart}
              className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#0B1B3B] via-[#1D4ED8] to-[#0284C7] px-7 py-4 text-sm font-bold tracking-wide text-white shadow-[0_14px_30px_-10px_rgba(29,78,216,0.55)] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 sm:text-base whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <span>
                {isFinished
                  ? 'LIHAT HASIL & PEMBAHASAN'
                  : hasSavedProgress
                    ? `LANJUTKAN LATIHAN (${answeredCount}/${totalQuestions})`
                    : 'MULAI LATIHAN'}
              </span>
              <ArrowRight
                className="h-5 w-5 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>

            {(hasSavedProgress || isFinished) && (
              <button
                type="button"
                onClick={onRequestReset}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-4 text-sm font-semibold text-slate-700 transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                RESET PROGRES
              </button>
            )}
          </div>
        </div>

        {/* Right Futuristic Mathematical Visual Stage */}
        <div className="relative lg:col-span-5">
          <div className="question-wave-frame cover-math-float mx-auto max-w-[440px]">
            <div className="question-wave-inner overflow-hidden bg-gradient-to-br from-[#0B1B3B] via-[#0F2654] to-[#0B1B3B] p-6 text-white sm:p-7">
              <div className="flex items-center justify-between text-xs font-medium text-cyan-300/90">
                <span>MISTER JONAS</span>
                <span className="font-mono tabular-nums">SNBT · 2027</span>
              </div>

              {/* Crisp Mathematical Vector Artwork */}
              <svg
                role="img"
                aria-label="Ilustrasi grafik parabola, jajar genjang geometri, dan simbol matematika modern"
                viewBox="0 0 360 250"
                className="mt-4 h-auto w-full"
              >
                <defs>
                  <linearGradient id="cover-curve-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#22D3EE" />
                    <stop offset="50%" stopColor="#60A5FA" />
                    <stop offset="100%" stopColor="#A78BFA" />
                  </linearGradient>
                  <linearGradient id="cover-poly-fill" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#2563EB" stopOpacity="0.06" />
                  </linearGradient>
                  <pattern id="cover-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                    <path
                      d="M 24 0 L 0 0 0 24"
                      fill="none"
                      stroke="rgba(148,163,184,0.16)"
                      strokeWidth="0.7"
                    />
                  </pattern>
                </defs>

                <rect x="0" y="0" width="360" height="250" rx="14" fill="url(#cover-grid)" />

                {/* Axes */}
                <line x1="20" y1="196" x2="340" y2="196" stroke="rgba(148,163,184,0.45)" strokeWidth="1.2" />
                <line x1="68" y1="228" x2="68" y2="18" stroke="rgba(148,163,184,0.45)" strokeWidth="1.2" />

                {/* Geometric parallelogram motif */}
                <polygon
                  points="130,174 265,174 304,96 169,96"
                  fill="url(#cover-poly-fill)"
                  stroke="#38BDF8"
                  strokeWidth="1.4"
                />
                <line
                  x1="265"
                  y1="174"
                  x2="265"
                  y2="96"
                  stroke="#22D3EE"
                  strokeWidth="1.2"
                  strokeDasharray="4 3"
                />
                <polyline
                  points="255,174 255,164 265,164"
                  fill="none"
                  stroke="#22D3EE"
                  strokeWidth="1.2"
                />

                {/* Animated mathematical parabola curve */}
                <path
                  d="M 48 188 Q 168 -10 312 188"
                  fill="none"
                  stroke="url(#cover-curve-grad)"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  className="cover-curve-flow"
                />

                {/* Highlighted vertices / key mathematical points */}
                <circle cx="180" cy="89" r="5" fill="#22D3EE" />
                <circle cx="180" cy="89" r="11" fill="none" stroke="#22D3EE" strokeOpacity="0.45" strokeWidth="1.2" />
                <circle cx="130" cy="174" r="3.5" fill="#60A5FA" />
                <circle cx="265" cy="174" r="3.5" fill="#22D3EE" />
                <circle cx="304" cy="96" r="3.5" fill="#A78BFA" />

                {/* Clean mathematical annotations */}
                <text x="180" y="70" fontSize="11" fill="#E0F2FE" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
                  f(x) = 11 − (x + 2)²
                </text>
                <text x="275" y="138" fontSize="11" fill="#67E8F9" fontFamily="IBM Plex Mono, monospace">
                  h⊥
                </text>
                <text x="86" y="42" fontSize="13" fill="rgba(186,230,253,0.9)" fontFamily="Georgia, serif" fontStyle="italic">
                  det(AB) = det(A)·det(B)
                </text>
                <text x="34" y="226" fontSize="12" fill="rgba(165,243,252,0.85)" fontFamily="Georgia, serif" fontStyle="italic">
                  P(θ) = (1 + e⁻ᵃ⁽ᶿ⁻ᵇ⁾)⁻¹
                </text>
                <text x="322" y="226" fontSize="12" fill="rgba(196,181,253,0.9)" fontFamily="IBM Plex Mono, monospace" textAnchor="end">
                  Σ · ∠ · √
                </text>
              </svg>

              {/* Feature summary line inside dark glass frame */}
              <div className="mt-5 grid grid-cols-3 gap-3 border-t border-white/10 pt-4 text-center">
                <div>
                  <p className="font-display text-lg font-bold text-white tabular-nums">100%</p>
                  <p className="text-[11px] text-cyan-200/80">Setia Struktur PDF</p>
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-white tabular-nums">2 Mode</p>
                  <p className="text-[11px] text-cyan-200/80">Formal &amp; Cepat</p>
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-white tabular-nums">TTS</p>
                  <p className="text-[11px] text-cyan-200/80">Narator Suara</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Consistent Footer with Motivation */}
      <footer className="relative z-10 border-t border-slate-200/80 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-3 text-center sm:flex-row sm:px-8 sm:text-left">
          <p className="text-xs font-medium text-slate-600">{COVER_MOTIVATION.footer}</p>
          <p className="text-xs font-semibold text-[#0B1B3B] whitespace-nowrap shrink-0">
            Mister Jonas · Persiapan SNBT 2027
          </p>
        </div>
      </footer>
    </div>
  );
};
