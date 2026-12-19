import React from 'react';
import {C} from '../theme';

export type CharPose = 'normal' | 'happy' | 'shades' | 'sleep' | 'wow';

export const CharSprite: React.FC<{
  pose?: CharPose;
  paws?: boolean;
  style?: React.CSSProperties;
}> = ({pose = 'normal', paws = false, style}) => {
  const stroke = C.ink;
  return (
    <svg viewBox="0 0 100 110" style={{width: '100%', height: '100%', overflow: 'visible', ...style}}>
      {/* legs */}
      <g stroke={stroke} strokeWidth={3.4} strokeLinejoin="round">
        <rect x="33" y="76" width="8" height="22" fill={C.char} />
        <rect x="59" y="76" width="8" height="22" fill={C.char} />
        <rect x="27" y="93" width="18" height="9" rx="4" fill="#f6efe0" />
        <rect x="55" y="93" width="18" height="9" rx="4" fill="#f6efe0" />
      </g>
      {paws ? (
        <g fill="#fffdf4" stroke={stroke} strokeWidth={2.4}>
          <circle cx="26" cy="104" r="7" />
          <circle cx="40" cy="106" r="6" />
          <circle cx="74" cy="104" r="7" />
          <circle cx="60" cy="106" r="6" />
        </g>
      ) : null}
      {/* arms */}
      <g fill="none" strokeLinecap="round">
        <path d="M22 44L9 56" stroke={stroke} strokeWidth={11} />
        <path d="M78 44L91 56" stroke={stroke} strokeWidth={11} />
        <path d="M22 44L9 56" stroke={C.char} strokeWidth={6.4} />
        <path d="M78 44L91 56" stroke={C.char} strokeWidth={6.4} />
      </g>
      {/* body */}
      <rect x="20" y="26" width="60" height="52" rx="10" fill={C.char} stroke={stroke} strokeWidth={3.6} />
      {/* face */}
      {pose === 'shades' ? (
        <g>
          <rect x="27" y="42" width="20" height="12" rx="5" fill={C.ink} />
          <rect x="53" y="42" width="20" height="12" rx="5" fill={C.ink} />
          <path d="M47 47h6" stroke={C.ink} strokeWidth={3} />
          <path d="M31 45l5-1M57 45l5-1" stroke="#fff" strokeWidth={1.6} strokeLinecap="round" />
        </g>
      ) : pose === 'happy' ? (
        <g fill="none" stroke={C.ink} strokeWidth={3.2} strokeLinecap="round">
          <path d="M32 51c2.6-5 8.4-5 11 0" />
          <path d="M57 51c2.6-5 8.4-5 11 0" />
        </g>
      ) : pose === 'sleep' ? (
        <g stroke={C.ink} strokeWidth={3} strokeLinecap="round">
          <path d="M33 49h9M58 49h9" />
        </g>
      ) : pose === 'wow' ? (
        <g>
          <circle cx="38" cy="48" r="4.4" fill="#fff" stroke={C.ink} strokeWidth={2.4} />
          <circle cx="62" cy="48" r="4.4" fill="#fff" stroke={C.ink} strokeWidth={2.4} />
          <circle cx="38" cy="48" r="1.6" fill={C.ink} />
          <circle cx="62" cy="48" r="1.6" fill={C.ink} />
        </g>
      ) : (
        <g fill={C.ink}>
          <ellipse cx="37" cy="48" rx="3" ry="3.6" />
          <ellipse cx="63" cy="48" rx="3" ry="3.6" />
        </g>
      )}
      {/* mouth */}
      {pose === 'shades' ? (
        <path d="M44 63c2 2 3 2 4 0" stroke={C.ink} strokeWidth={2.2} fill="none" strokeLinecap="round" />
      ) : pose === 'wow' ? (
        <ellipse cx="50" cy="63" rx="4" ry="5" fill={C.ink} />
      ) : (
        <path d="M43 61c2.2 3.4 4.4 3.4 6 0s3.6-3.4 6.2 0" stroke={C.ink} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      )}
    </svg>
  );
};

/** A stretched arm with a little hand at the tip, in world coordinates. */
export const Arm: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  bend?: number;
  width?: number;
  color?: string;
}> = ({x1, y1, x2, y2, bend = 0, width = 9, color = C.char}) => {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const cx = mx - (dy / len) * bend;
  const cy = my + (dx / len) * bend;
  return (
    <g>
      <path
        d={`M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`}
        stroke={C.ink}
        strokeWidth={width + 4}
        fill="none"
        strokeLinecap="round"
      />
      <path
        d={`M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`}
        stroke={color}
        strokeWidth={width}
        fill="none"
        strokeLinecap="round"
      />
      <circle cx={x2} cy={y2} r={width * 0.95} fill={color} stroke={C.ink} strokeWidth={3} />
    </g>
  );
};

export const Sparkle: React.FC<{
  x: number;
  y: number;
  size?: number;
  color?: string;
  rot?: number;
  opacity?: number;
}> = ({x, y, size = 10, color = '#f7df7a', rot = 0, opacity = 1}) => (
  <path
    transform={`translate(${x} ${y}) rotate(${rot})`}
    d={`M0 ${-size} C ${size * 0.18} ${-size * 0.18} ${size * 0.18} ${-size * 0.18} ${size} 0 C ${size * 0.18} ${size * 0.18} ${size * 0.18} ${size * 0.18} 0 ${size} C ${-size * 0.18} ${size * 0.18} ${-size * 0.18} ${size * 0.18} ${-size} 0 C ${-size * 0.18} ${-size * 0.18} ${-size * 0.18} ${-size * 0.18} 0 ${-size} Z`}
    fill={color}
    opacity={opacity}
  />
);
