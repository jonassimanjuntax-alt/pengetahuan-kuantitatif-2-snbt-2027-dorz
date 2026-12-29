import React from 'react';

interface MatrixViewProps {
  name?: string;
  rows: (string | number)[][];
  compact?: boolean;
}

export const MatrixView: React.FC<MatrixViewProps> = ({ name, rows, compact = false }) => {
  return (
    <span className="inline-flex items-center gap-2 align-middle">
      {name && (
        <span className={`font-semibold text-[#0B1B3B] ${compact ? 'text-sm' : 'text-lg'}`}>
          <span className="math-var">{name}</span>
          <span className="mx-1 font-normal">=</span>
        </span>
      )}
      <span
        className={`relative inline-grid items-center rounded-sm border-x-2 border-[#0B1B3B] px-3 ${
          compact ? 'gap-x-4 gap-y-1 py-1 text-sm' : 'gap-x-5 gap-y-1.5 py-2 text-base'
        }`}
        style={{
          gridTemplateColumns: `repeat(${rows[0]?.length ?? 2}, minmax(0, auto))`,
        }}
      >
        {/* Top/bottom subtle bracket ticks */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 h-[2px] w-2 bg-[#0B1B3B]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-2 bg-[#0B1B3B]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-[2px] w-2 bg-[#0B1B3B]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 h-[2px] w-2 bg-[#0B1B3B]"
        />

        {rows.flatMap((row, rIdx) =>
          row.map((cell, cIdx) => (
            <span
              key={`${rIdx}-${cIdx}`}
              className="math-expr text-center font-medium text-[#0B1B3B] whitespace-nowrap"
            >
              {cell}
            </span>
          ))
        )}
      </span>
    </span>
  );
};

interface MathTextProps {
  text: string;
  className?: string;
}

/**
 * Lightweight, zero-CDN recursive math & inline emphasis renderer supporting:
 * - {{frac:num|den}}
 * - {{root:deg|radicand}}
 * - {{pow:base|exp}}
 * - {{inv:fn}}
 * - {{var:x}}
 * - **bold** and *italic*
 */
export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const nodes = parseMathNodes(text, 'r');
  return <span className={className}>{nodes}</span>;
};

function findMatchingClose(str: string, startAfterOpen: number): number {
  let depth = 1;
  for (let i = startAfterOpen; i < str.length - 1; i++) {
    if (str[i] === '{' && str[i + 1] === '{') {
      depth += 1;
      i += 1;
    } else if (str[i] === '}' && str[i + 1] === '}') {
      depth -= 1;
      if (depth === 0) return i;
      i += 1;
    }
  }
  return -1;
}

function splitTopLevelPipe(content: string): [string, string] {
  let depth = 0;
  for (let i = 0; i < content.length; i++) {
    if (content[i] === '{' && content[i + 1] === '{') {
      depth += 1;
      i += 1;
    } else if (content[i] === '}' && content[i + 1] === '}') {
      depth -= 1;
      i += 1;
    } else if (content[i] === '|' && depth === 0) {
      return [content.slice(0, i), content.slice(i + 1)];
    }
  }
  return [content, ''];
}

function parseBoldItalic(segment: string, keyPrefix: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = tokenRegex.exec(segment)) !== null) {
    if (match.index > lastIndex) {
      parts.push(segment.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('**')) {
      parts.push(
        <strong key={`${keyPrefix}-b-${idx++}`} className="font-bold text-[#0B1B3B]">
          {token.slice(2, -2)}
        </strong>
      );
    } else {
      parts.push(
        <em key={`${keyPrefix}-i-${idx++}`} className="italic text-slate-600">
          {token.slice(1, -1)}
        </em>
      );
    }
    lastIndex = match.index + token.length;
  }

  if (lastIndex < segment.length) {
    parts.push(segment.slice(lastIndex));
  }
  return parts;
}

function parseMathNodes(input: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let cursor = 0;
  let idx = 0;

  while (cursor < input.length) {
    const openIdx = input.indexOf('{{', cursor);
    if (openIdx === -1) {
      nodes.push(...parseBoldItalic(input.slice(cursor), `${keyPrefix}-t-${idx++}`));
      break;
    }

    if (openIdx > cursor) {
      nodes.push(...parseBoldItalic(input.slice(cursor, openIdx), `${keyPrefix}-t-${idx++}`));
    }

    const closeIdx = findMatchingClose(input, openIdx + 2);
    if (closeIdx === -1) {
      nodes.push(input.slice(openIdx));
      break;
    }

    const inner = input.slice(openIdx + 2, closeIdx);
    const colonIdx = inner.indexOf(':');
    const tag = colonIdx === -1 ? '' : inner.slice(0, colonIdx);
    const payload = colonIdx === -1 ? inner : inner.slice(colonIdx + 1);
    const nodeKey = `${keyPrefix}-m-${idx++}`;

    if (tag === 'var') {
      nodes.push(
        <span key={nodeKey} className="math-var px-[1px]">
          {payload}
        </span>
      );
    } else if (tag === 'inv') {
      nodes.push(
        <span key={nodeKey} className="inline-flex items-baseline whitespace-nowrap">
          <span className="math-var">{payload}</span>
          <sup className="ml-[1px] text-[0.7em] font-semibold">−1</sup>
        </span>
      );
    } else if (tag === 'pow') {
      const [base, exp] = splitTopLevelPipe(payload);
      nodes.push(
        <span key={nodeKey} className="inline-flex items-baseline whitespace-nowrap">
          {base && <span className="math-expr">{parseMathNodes(base, `${nodeKey}-b`)}</span>}
          <sup className="ml-[1px] text-[0.72em] font-semibold leading-none">
            {parseMathNodes(exp, `${nodeKey}-e`)}
          </sup>
        </span>
      );
    } else if (tag === 'frac') {
      const [num, den] = splitTopLevelPipe(payload);
      nodes.push(
        <span
          key={nodeKey}
          className="math-expr mx-1 inline-flex flex-col items-center justify-center align-middle leading-tight"
          style={{ fontSize: '0.9em' }}
        >
          <span className="border-b border-current px-1.5 pb-[1px]">
            {parseMathNodes(num, `${nodeKey}-n`)}
          </span>
          <span className="px-1.5 pt-[1px]">{parseMathNodes(den, `${nodeKey}-d`)}</span>
        </span>
      );
    } else if (tag === 'root') {
      const [deg, rad] = splitTopLevelPipe(payload);
      const showDeg = deg && deg.trim() !== '2';
      nodes.push(
        <span
          key={nodeKey}
          className="math-expr mx-0.5 inline-flex items-stretch align-middle whitespace-nowrap"
        >
          {showDeg && (
            <sup className="-mr-1.5 mt-0.5 text-[0.65em] font-semibold leading-none">
              {deg}
            </sup>
          )}
          <svg
            aria-hidden="true"
            viewBox="0 0 12 20"
            className="h-[1.3em] w-[0.65em] shrink-0 self-stretch text-current"
            fill="none"
          >
            <path
              d="M1 11.5 L3.8 11.5 L6.2 18.2 L10.8 1.2"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="border-t-[1.5px] border-current px-1 pt-[1px] leading-snug">
            {parseMathNodes(rad, `${nodeKey}-r`)}
          </span>
        </span>
      );
    } else {
      nodes.push(inner);
    }

    cursor = closeIdx + 2;
  }

  return nodes;
}
