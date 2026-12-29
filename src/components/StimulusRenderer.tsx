import React, { useState } from 'react';
import type { StimulusBlock } from '../types/exam';
import { MathText, MatrixView } from './MathText';

interface StimulusRendererProps {
  stimulus: StimulusBlock;
}

/**
 * Renders the EXACT visual stimulus type faithfully mapped from the source PDF:
 * - matrices: Bracketed 2×2 matrices A & B
 * - parallelogram-angle: Geometrically exact SVG parallelogram PQRS (Q6)
 * - parabola-shift: Clean function translation stimulus card (Q7–9)
 * - parallelogram-coord: Geometrically exact SVG coordinate parallelogram ABCD (Q10–12)
 * - binary-op-table: Interactive 5×5 binary operation table with hover cross-highlight (Q17)
 */
export const StimulusRenderer: React.FC<StimulusRendererProps> = ({ stimulus }) => {
  if (stimulus.type === 'none') return null;

  return (
    <section
      aria-label={stimulus.title ?? 'Stimulus soal'}
      className="stimulus-frame p-5 sm:p-6"
    >
      {stimulus.title && (
        <div className="mb-3 flex items-center justify-between gap-3 border-b border-slate-200/80 pb-2.5">
          <h2 className="font-display text-sm font-bold tracking-tight text-[#0B1B3B] sm:text-base">
            {stimulus.title}
          </h2>
          <span className="text-xs font-medium text-cyan-700 whitespace-nowrap shrink-0">
            Stimulus Visual &amp; Data
          </span>
        </div>
      )}

      {stimulus.text && (
        <p className="text-[15px] leading-relaxed text-slate-700 sm:text-base">
          <MathText text={stimulus.text} />
        </p>
      )}

      {stimulus.type === 'matrices' && stimulus.matrices && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-8 rounded-xl bg-slate-50/80 px-5 py-6 border border-slate-200/70">
          {stimulus.matrices.map((m, idx) => (
            <React.Fragment key={m.name}>
              <MatrixView name={m.name} rows={m.rows} />
              {idx < stimulus.matrices!.length - 1 && (
                <span className="text-sm font-medium text-slate-500">dan</span>
              )}
            </React.Fragment>
          ))}
        </div>
      )}

      {stimulus.type === 'parallelogram-angle' && <ParallelogramAngleSVG />}

      {stimulus.type === 'parallelogram-coord' && <ParallelogramCoordSVG />}

      {stimulus.type === 'binary-op-table' && stimulus.binaryOpTable && (
        <BinaryOpTableView
          symbol={stimulus.binaryOpTable.symbol}
          headers={stimulus.binaryOpTable.headers}
          cells={stimulus.binaryOpTable.cells}
        />
      )}

      {stimulus.note && (
        <p className="mt-3 text-xs font-medium text-slate-500">{stimulus.note}</p>
      )}
    </section>
  );
};

/**
 * Exact proportional SVG for Question 6:
 * Parallelogram PQRS with side QP (top) || RS (bottom) and QR || PS.
 * Angles verified geometrically:
 *   ∠QRS = 118°
 *   ∠PST = 28°
 *   ∠QTS = 146°
 *   ∠PTS = 34°
 *   ∠SPT = 118°
 */
const ParallelogramAngleSVG: React.FC = () => {
  // Base horizontal length = 220, slant side length = 145
  // Math coords (y up), then flip into SVG y = 210 - yMath
  const deg = Math.PI / 180;
  const R = { x: 138, y: 36 };
  const baseLen = 228;
  const slantLen = 148;
  const angleQRS = 118 * deg; // Vector RQ direction

  const dxSlant = slantLen * Math.cos(angleQRS); // negative (~ -69.48)
  const dySlant = slantLen * Math.sin(angleQRS); // positive (~ +130.68)

  const S = { x: R.x + baseLen, y: R.y };
  const Q = { x: R.x + dxSlant, y: R.y + dySlant };
  const P = { x: S.x + dxSlant, y: S.y + dySlant };

  // Ray ST forms angle 28° counterclockwise from SP (direction 118° + 28° = 146°)
  const angleST = 146 * deg;
  // Intersection of ray S + t*(cos 146°, sin 146°) with horizontal line y = Q.y
  const t = (Q.y - S.y) / Math.sin(angleST);
  const T = { x: S.x + t * Math.cos(angleST), y: Q.y };

  const toSvg = (pt: { x: number; y: number }) => ({
    x: Math.round(pt.x * 10) / 10,
    y: Math.round((205 - pt.y) * 10) / 10,
  });

  const pQ = toSvg(Q);
  const pT = toSvg(T);
  const pP = toSvg(P);
  const pR = toSvg(R);
  const pS = toSvg(S);

  const arcPath = (
    center: { x: number; y: number },
    radius: number,
    startMathDeg: number,
    endMathDeg: number
  ) => {
    const sx = center.x + radius * Math.cos(startMathDeg * deg);
    const sy = center.y - radius * Math.sin(startMathDeg * deg);
    const ex = center.x + radius * Math.cos(endMathDeg * deg);
    const ey = center.y - radius * Math.sin(endMathDeg * deg);
    const diff = ((endMathDeg - startMathDeg) % 360 + 360) % 360;
    const largeArc = diff > 180 ? 1 : 0;
    return `M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${radius} ${radius} 0 ${largeArc} 0 ${ex.toFixed(1)} ${ey.toFixed(1)}`;
  };

  return (
    <div className="mt-4 flex justify-center rounded-xl border border-slate-200/70 bg-white px-4 py-4">
      <svg
        role="img"
        aria-label="Jajar genjang PQRS dengan titik T pada sisi QP, sudut PST 28 derajat, dan sudut QTS 146 derajat"
        viewBox="0 0 430 205"
        className="h-auto w-full max-w-[440px]"
      >
        {/* Subtle parallel fill */}
        <polygon
          points={`${pQ.x},${pQ.y} ${pP.x},${pP.y} ${pS.x},${pS.y} ${pR.x},${pR.y}`}
          fill="#EFF6FF"
          fillOpacity="0.6"
        />
        {/* Highlight triangle PTS subtly */}
        <polygon
          points={`${pT.x},${pT.y} ${pP.x},${pP.y} ${pS.x},${pS.y}`}
          fill="#ECFEFF"
          fillOpacity="0.85"
        />

        {/* Angle arcs (exact math angles) */}
        {/* ∠QTS = 146°: from ray TS (326°) counterclockwise to ray TQ (180°)? Wait: 180° to 326° sweep is 146° */}
        <path
          d={arcPath(pT, 28, 180, 326)}
          fill="rgba(6,182,212,0.16)"
          stroke="#0891B2"
          strokeWidth="1.8"
        />
        <path
          d={`M ${pT.x} ${pT.y} L ${(pT.x + 28 * Math.cos(180 * deg)).toFixed(1)} ${(pT.y - 28 * Math.sin(180 * deg)).toFixed(1)} A 28 28 0 0 0 ${(pT.x + 28 * Math.cos(326 * deg)).toFixed(1)} ${(pT.y - 28 * Math.sin(326 * deg)).toFixed(1)} Z`}
          fill="rgba(6,182,212,0.14)"
        />

        {/* ∠PST = 28°: from ray SP (118°) to ray ST (146°) */}
        <path
          d={arcPath(pS, 42, 118, 146)}
          fill="none"
          stroke="#2563EB"
          strokeWidth="1.8"
        />
        <path
          d={`M ${pS.x} ${pS.y} L ${(pS.x + 42 * Math.cos(118 * deg)).toFixed(1)} ${(pS.y - 42 * Math.sin(118 * deg)).toFixed(1)} A 42 42 0 0 0 ${(pS.x + 42 * Math.cos(146 * deg)).toFixed(1)} ${(pS.y - 42 * Math.sin(146 * deg)).toFixed(1)} Z`}
          fill="rgba(37,99,235,0.14)"
        />

        {/* Question target arc ∠QRS */}
        <path
          d={arcPath(pR, 24, 0, 118)}
          fill="none"
          stroke="#6366F1"
          strokeWidth="1.6"
          strokeDasharray="4 3"
        />

        {/* Main parallelogram edges */}
        <polygon
          points={`${pQ.x},${pQ.y} ${pP.x},${pP.y} ${pS.x},${pS.y} ${pR.x},${pR.y}`}
          fill="none"
          stroke="#0B1B3B"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />

        {/* Segment TS */}
        <line
          x1={pT.x}
          y1={pT.y}
          x2={pS.x}
          y2={pS.y}
          stroke="#0B1B3B"
          strokeWidth="2.2"
        />

        {/* Vertex dots */}
        {[pQ, pT, pP, pR, pS].map((pt, i) => (
          <circle key={i} cx={pt.x} cy={pt.y} r="3.4" fill="#0B1B3B" />
        ))}

        {/* Labels */}
        <text x={pQ.x - 10} y={pQ.y - 10} fontSize="15" fontWeight="700" fill="#0B1B3B" textAnchor="middle">Q</text>
        <text x={pT.x} y={pT.y - 11} fontSize="15" fontWeight="700" fill="#0B1B3B" textAnchor="middle">T</text>
        <text x={pP.x + 12} y={pP.y - 10} fontSize="15" fontWeight="700" fill="#0B1B3B" textAnchor="middle">P</text>
        <text x={pR.x - 12} y={pR.y + 18} fontSize="15" fontWeight="700" fill="#0B1B3B" textAnchor="middle">R</text>
        <text x={pS.x + 12} y={pS.y + 18} fontSize="15" fontWeight="700" fill="#0B1B3B" textAnchor="middle">S</text>

        {/* Angle value annotations */}
        <text x={pT.x - 24} y={pT.y + 39} fontSize="13" fontWeight="700" fill="#0E7490" textAnchor="middle">
          146°
        </text>
        <text x={pS.x - 58} y={pS.y - 30} fontSize="13" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
          28°
        </text>
        <text x={pR.x + 14} y={pR.y - 30} fontSize="14" fontWeight="700" fill="#4F46E5" textAnchor="middle">
          ?
        </text>

        {/* Tiny parallel marks */}
        <line x1={(pQ.x + pP.x) / 2 + 45} y1={pQ.y - 4} x2={(pQ.x + pP.x) / 2 + 52} y2={pQ.y} stroke="#0B1B3B" strokeWidth="1.5" />
        <line x1={(pQ.x + pP.x) / 2 + 45} y1={pQ.y + 4} x2={(pQ.x + pP.x) / 2 + 52} y2={pQ.y} stroke="#0B1B3B" strokeWidth="1.5" />
        <line x1={(pR.x + pS.x) / 2 - 4} y1={pR.y - 4} x2={(pR.x + pS.x) / 2 + 3} y2={pR.y} stroke="#0B1B3B" strokeWidth="1.5" />
        <line x1={(pR.x + pS.x) / 2 - 4} y1={pR.y + 4} x2={(pR.x + pS.x) / 2 + 3} y2={pR.y} stroke="#0B1B3B" strokeWidth="1.5" />
      </svg>
    </div>
  );
};

/**
 * Exact proportional SVG for Questions 10–12:
 * Parallelogram ABCD on coordinate plane:
 *   B(2, 0), E(12, 0), C(17, 0) on x-axis
 *   D(12, 10), A(-3, 10) (coordinates NOT printed so student computes them!)
 *   DE perpendicular to BC with right-angle square symbol at E.
 */
const ParallelogramCoordSVG: React.FC = () => {
  // Coordinate transform: math x in [-6, 20] -> SVG x in [32, 422] (scale = 15)
  //                       math y in [-2, 13] -> SVG y in [222, 18]
  const scale = 15;
  const originX = 122; // x = 0 at SVG 122 -> x = -3 at 77, x = 17 at 377
  const originY = 186; // y = 0 at SVG 186 -> y = 10 at 36

  const toSvg = (mx: number, my: number) => ({
    x: originX + mx * scale,
    y: originY - my * scale,
  });

  const pA = toSvg(-3, 10);
  const pB = toSvg(2, 0);
  const pE = toSvg(12, 0);
  const pC = toSvg(17, 0);
  const pD = toSvg(12, 10);

  return (
    <div className="mt-4 flex justify-center rounded-xl border border-slate-200/70 bg-white px-4 py-4">
      <svg
        role="img"
        aria-label="Jajar genjang ABCD pada bidang koordinat dengan titik B(2,0), E(12,0), C(17,0) pada sumbu x dan garis tinggi DE tegak lurus BC"
        viewBox="0 0 440 225"
        className="h-auto w-full max-w-[470px]"
      >
        {/* Subtle grid */}
        <defs>
          <pattern id="coord-grid-snbt" width="15" height="15" patternUnits="userSpaceOnUse" x={originX % 15} y={originY % 15}>
            <path d="M 15 0 L 0 0 0 15" fill="none" stroke="#E2E8F0" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect x="20" y="12" width="400" height="196" fill="url(#coord-grid-snbt)" rx="6" />

        {/* Coordinate axes */}
        <line x1="20" y1={originY} x2="416" y2={originY} stroke="#64748B" strokeWidth="1.4" />
        <polygon points={`420,${originY} 412,${originY - 3.5} 412,${originY + 3.5}`} fill="#64748B" />
        <text x="424" y={originY + 4} fontSize="11" fontStyle="italic" fill="#475569">x</text>

        <line x1={originX} y1="206" x2={originX} y2="16" stroke="#64748B" strokeWidth="1.4" />
        <polygon points={`${originX},12 ${originX - 3.5},20 ${originX + 3.5},20`} fill="#64748B" />
        <text x={originX + 7} y="19" fontSize="11" fontStyle="italic" fill="#475569">y</text>
        <text x={originX - 10} y={originY + 14} fontSize="10" fill="#64748B">O</text>

        {/* Parallelogram fill */}
        <polygon
          points={`${pA.x},${pA.y} ${pD.x},${pD.y} ${pC.x},${pC.y} ${pB.x},${pB.y}`}
          fill="rgba(37,99,235,0.08)"
        />
        {/* Triangle DEC subtle tint */}
        <polygon
          points={`${pD.x},${pD.y} ${pE.x},${pE.y} ${pC.x},${pC.y}`}
          fill="rgba(6,182,212,0.14)"
        />

        {/* Parallelogram outline */}
        <polygon
          points={`${pA.x},${pA.y} ${pD.x},${pD.y} ${pC.x},${pC.y} ${pB.x},${pB.y}`}
          fill="none"
          stroke="#0B1B3B"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />

        {/* Altitude DE perpendicular to BC */}
        <line
          x1={pD.x}
          y1={pD.y}
          x2={pE.x}
          y2={pE.y}
          stroke="#0891B2"
          strokeWidth="2"
          strokeDasharray="5 3"
        />

        {/* Right angle box at E */}
        <polyline
          points={`${pE.x - 11},${pE.y} ${pE.x - 11},${pE.y - 11} ${pE.x},${pE.y - 11}`}
          fill="none"
          stroke="#0891B2"
          strokeWidth="1.6"
        />

        {/* Vertices */}
        {[
          { pt: pA, fill: '#0B1B3B' },
          { pt: pB, fill: '#2563EB' },
          { pt: pE, fill: '#0891B2' },
          { pt: pC, fill: '#2563EB' },
          { pt: pD, fill: '#0B1B3B' },
        ].map((v, idx) => (
          <circle key={idx} cx={v.pt.x} cy={v.pt.y} r="3.8" fill={v.fill} />
        ))}

        {/* Labels */}
        <text x={pA.x - 13} y={pA.y - 5} fontSize="14" fontWeight="700" fill="#0B1B3B" textAnchor="middle">A</text>
        <text x={pD.x + 12} y={pD.y - 5} fontSize="14" fontWeight="700" fill="#0B1B3B" textAnchor="middle">D</text>

        <text x={pB.x} y={pB.y + 18} fontSize="12.5" fontWeight="700" fill="#0B1B3B" textAnchor="middle">B(2, 0)</text>
        <text x={pE.x - 2} y={pE.y + 18} fontSize="12.5" fontWeight="700" fill="#0E7490" textAnchor="middle">E(12, 0)</text>
        <text x={pC.x + 6} y={pC.y + 18} fontSize="12.5" fontWeight="700" fill="#0B1B3B" textAnchor="middle">C(17, 0)</text>

        {/* Subtle area label inside ABED */}
        <text x={(pA.x + pD.x + pB.x + pE.x) / 4} y={(pA.y + pB.y) / 2 + 4} fontSize="12" fontWeight="600" fill="#1E40AF" textAnchor="middle">
          Luas ABCD = 150
        </text>
      </svg>
    </div>
  );
};

interface BinaryOpTableViewProps {
  symbol: string;
  headers: number[];
  cells: number[][];
}

const BinaryOpTableView: React.FC<BinaryOpTableViewProps> = ({ symbol, headers, cells }) => {
  const [hover, setHover] = useState<{ r: number; c: number } | null>(null);

  return (
    <div className="mt-4 flex justify-center overflow-x-auto rounded-xl border border-slate-200/70 bg-white p-4">
      <table
        className="w-full max-w-[360px] border-collapse text-center tabular-nums"
        onMouseLeave={() => setHover(null)}
      >
        <thead>
          <tr>
            <th
              scope="col"
              className="border border-slate-300 bg-[#0B1B3B] px-3 py-2.5 text-base font-bold text-cyan-300"
            >
              {symbol}
            </th>
            {headers.map((h, cIdx) => (
              <th
                key={`col-${h}`}
                scope="col"
                className={`border border-slate-300 px-3 py-2.5 text-sm font-bold transition-colors ${
                  hover?.c === cIdx
                    ? 'bg-cyan-100 text-[#0B1B3B]'
                    : 'bg-slate-100 text-[#0B1B3B]'
                }`}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {cells.map((row, rIdx) => (
            <tr key={`row-${headers[rIdx]}`}>
              <th
                scope="row"
                className={`border border-slate-300 px-3 py-2.5 text-sm font-bold transition-colors ${
                  hover?.r === rIdx
                    ? 'bg-cyan-100 text-[#0B1B3B]'
                    : 'bg-slate-100 text-[#0B1B3B]'
                }`}
              >
                {headers[rIdx]}
              </th>
              {row.map((val, cIdx) => {
                const isExact = hover?.r === rIdx && hover?.c === cIdx;
                const isCross = hover?.r === rIdx || hover?.c === cIdx;
                return (
                  <td
                    key={`cell-${rIdx}-${cIdx}`}
                    onMouseEnter={() => setHover({ r: rIdx, c: cIdx })}
                    className={`border border-slate-300 px-3 py-2.5 text-sm font-medium transition-colors cursor-default ${
                      isExact
                        ? 'bg-blue-600 font-bold text-white'
                        : isCross
                          ? 'bg-blue-50 text-[#0B1B3B]'
                          : 'bg-white text-slate-800'
                    }`}
                  >
                    {val}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
