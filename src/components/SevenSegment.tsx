import React from 'react';

type SegmentKey = 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g';

const DIGIT_MAP: Record<string, SegmentKey[]> = {
  '0': ['a', 'b', 'c', 'd', 'e', 'f'],
  '1': ['b', 'c'],
  '2': ['a', 'b', 'g', 'e', 'd'],
  '3': ['a', 'b', 'g', 'c', 'd'],
  '4': ['f', 'g', 'b', 'c'],
  '5': ['a', 'f', 'g', 'c', 'd'],
  '6': ['a', 'f', 'g', 'e', 'c', 'd'],
  '7': ['a', 'b', 'c'],
  '8': ['a', 'b', 'c', 'd', 'e', 'f', 'g'],
  '9': ['a', 'b', 'c', 'd', 'f', 'g'],
  '-': ['g'],
  ' ': [],
};

const ALL_SEGMENTS: SegmentKey[] = ['a', 'b', 'c', 'd', 'e', 'f', 'g'];

interface SevenSegmentProps {
  value: string;
  ghostMask?: string;
  color?: string;
  ghostColor?: string;
  sizeClass?: string;
  blinkColon?: boolean;
  phosphor?: boolean;
  label?: string;
}

/**
 * Pure CSS clip-path seven-segment LED display with explicit unlit ghost cells.
 */
export const SevenSegment: React.FC<SevenSegmentProps> = ({
  value,
  ghostMask,
  color = '#FFFFFF',
  ghostColor = 'rgba(255, 255, 255, 0.14)',
  sizeClass = 'text-[44px] sm:text-[52px]',
  blinkColon = false,
  phosphor = false,
  label,
}) => {
  const paddedValue = ghostMask && value.length < ghostMask.length
    ? value.padStart(ghostMask.length, ' ')
    : value;

  const styleVars = {
    '--seg-on': color,
    '--seg-ghost': ghostColor,
  } as React.CSSProperties;

  return (
    <span
      className={`inline-flex items-center gap-[0.12em] select-none leading-none ${phosphor ? 'seg-phosphor' : ''} ${sizeClass}`}
      style={styleVars}
      aria-label={label ?? value.trim()}
    >
      {paddedValue.split('').map((ch, idx) => {
        if (ch === ':') {
          return (
            <span key={`c-${idx}`} className="seg-colon" aria-hidden="true">
              <span className={`seg-dot ${blinkColon ? 'opacity-40' : ''}`} />
              <span className={`seg-dot ${blinkColon ? 'opacity-40' : ''}`} />
            </span>
          );
        }
        if (ch === '%') {
          return (
            <span
              key={`p-${idx}`}
              className="font-display font-bold leading-none text-[0.58em] ml-[0.04em] self-end mb-[0.04em]"
              style={{ color }}
              aria-hidden="true"
            >
              %
            </span>
          );
        }
        const active = DIGIT_MAP[ch] ?? [];
        return (
          <span key={`d-${idx}`} className="seg-digit" aria-hidden="true">
            {ALL_SEGMENTS.map((seg) => (
              <span
                key={seg}
                className={`seg-bar seg-${seg} ${active.includes(seg) ? 'is-on' : ''}`}
              />
            ))}
          </span>
        );
      })}
    </span>
  );
};
