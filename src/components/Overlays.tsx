import React from 'react';
import {C, FONT} from '../theme';
import {Arm, CharSprite, Sparkle} from './Char';
import {pop, ramp, rampE, lerp, envelope, keyframes, easeInOut} from '../utils';
import {adjustAt, charXAt, previewAt} from '../state';

const popS = (T: number, start: number, cfg?: Parameters<typeof pop>[3]) => pop(T * 30, 30, start, cfg);

/* ------------------------------------------------------------------ */
/* Speech bubble                                                       */
/* ------------------------------------------------------------------ */
export const SpeechBubble: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  text: string;
  size?: number;
  T: number;
  from: number;
  to: number;
  tail?: 'bl' | 'br' | 'b' | 'l';
  tailX?: number;
  rot?: number;
}> = ({x, y, w, h, text, size = 26, T, from, to, tail = 'bl', tailX, rot = 0}) => {
  const s = popS(T, from);
  const op = envelope(T, from, to, 0.12);
  if (op <= 0.001) return null;
  const b = `2.6px solid ${C.ink}`;
  const tx = tailX ?? (tail === 'br' ? w - 34 : tail === 'bl' ? 28 : w / 2 - 8);
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        transform: `rotate(${rot}deg) scale(${s})`,
        transformOrigin: tail === 'br' ? '90% 120%' : '20% 120%',
        opacity: op,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 18,
          background: '#fffdf4',
          border: b,
          boxSizing: 'border-box',
          fontFamily: FONT,
          fontSize: size,
          color: C.ink,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          whiteSpace: 'nowrap',
          paddingTop: 2,
        }}
      >
        {text}
      </div>
      {tail !== 'l' ? (
        <div
          style={{
            position: 'absolute',
            left: tx,
            top: h - 11,
            width: 18,
            height: 18,
            background: '#fffdf4',
            borderRight: b,
            borderBottom: b,
            transform: 'rotate(45deg)',
          }}
        />
      ) : null}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Outlined pop text                                                   */
/* ------------------------------------------------------------------ */
export const PopText: React.FC<{
  text: string;
  x: number;
  y: number;
  size: number;
  fill: string;
  T: number;
  from: number;
  to: number;
  rot?: number;
  stroke?: string;
}> = ({text, x, y, size, fill, T, from, to, rot = 0, stroke = C.ink}) => {
  const s = popS(T, from);
  const op = envelope(T, from, to, 0.12);
  if (op <= 0.001) return null;
  const width = Math.max(80, text.length * size * 1.08);
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width,
        height: size * 1.4,
        transform: `translateX(-50%) rotate(${rot}deg) scale(${s})`,
        opacity: op,
      }}
    >
      <svg width="100%" height="100%" viewBox={`0 0 ${width} ${size * 1.4}`} style={{overflow: 'visible'}}>
        <text
          x={width / 2}
          y={size * 1.05}
          textAnchor="middle"
          fontFamily={FONT}
          fontSize={size}
          fill={fill}
          stroke={stroke}
          strokeWidth={size * 0.24}
          strokeLinejoin="round"
          paintOrder="stroke"
        >
          {text}
        </text>
      </svg>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Stamp                                                               */
/* ------------------------------------------------------------------ */
export const Stamp: React.FC<{T: number}> = ({T}) => {
  const s = popS(T, 15.1);
  const op = envelope(T, 15.1, 16.4, 0.15);
  if (op <= 0.001) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: 668,
        top: 208,
        width: 132,
        height: 62,
        border: `3px solid #4aa78c`,
        borderRadius: 10,
        background: 'rgba(191,228,211,0.55)',
        color: '#3f9680',
        fontFamily: FONT,
        fontSize: 30,
        lineHeight: '54px',
        textAlign: 'center',
        transform: `rotate(12deg) scale(${s})`,
        opacity: op,
        boxSizing: 'border-box',
      }}
    >
      已修正
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* trash bin + Ctrl+Z key                                              */
/* ------------------------------------------------------------------ */
export const TrashBin: React.FC = () => (
  <svg width="78" height="110" viewBox="0 0 78 110">
    <path d="M8 18h62l-7 88H15z" fill="#d6d1c8" stroke={C.ink} strokeWidth="3" strokeLinejoin="round" />
    <path d="M2 14h74" stroke={C.ink} strokeWidth="4" strokeLinecap="round" />
    <path d="M26 12c0-5 4-7 9-7h8c5 0 9 2 9 7" stroke={C.ink} strokeWidth="3" fill="none" />
    <path d="M26 34v56M39 34v56M52 34v56" stroke="#8e877c" strokeWidth="2.4" />
  </svg>
);

export const CtrlZKey: React.FC = () => (
  <div
    style={{
      width: 172,
      height: 72,
      borderRadius: 14,
      border: `3px solid ${C.ink}`,
      background: '#fffdf6',
      boxShadow: `0 6px 0 ${C.ink}`,
      fontFamily: FONT,
      fontSize: 32,
      lineHeight: '66px',
      textAlign: 'center',
      color: C.ink,
    }}
  >
    Ctrl+Z
  </div>
);

/* ------------------------------------------------------------------ */
/* Confetti                                                            */
/* ------------------------------------------------------------------ */
const CONFETTI_COLORS = ['#f3c84f', '#e06653', '#6fc0ad', '#a793e2', '#f091a8', '#7fbfe0'];

export const Confetti: React.FC<{T: number; from?: number; count?: number}> = ({T, from = 25.86, count = 56}) => {
  const t = T - from;
  if (t < 0) return null;
  const pieces = Array.from({length: count}, (_, i) => {
    const r1 = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
    const r2 = Math.abs(Math.sin(i * 78.233) * 12543.123) % 1;
    const r3 = Math.abs(Math.sin(i * 39.425) * 9991.77) % 1;
    const x = r1 * 1280;
    const speed = 80 + r2 * 120;
    const delay = r3 * 1.4;
    const local = t - delay;
    if (local < 0) return null;
    const y = -30 + ((local * speed + r2 * 300) % 800);
    const rot = (local * (200 + r3 * 300) + r1 * 360) % 360;
    const size = 7 + r2 * 8;
    return (
      <div
        key={i}
        style={{
          position: 'absolute',
          left: x + Math.sin(local * 2 + i) * 18,
          top: y,
          width: size,
          height: size * (i % 3 === 0 ? 1 : 0.45),
          background: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
          transform: `rotate(${rot}deg)`,
          borderRadius: i % 4 === 0 ? 99 : 2,
          opacity: local > 3.5 ? Math.max(0, 1 - (local - 3.5)) : 0.95,
        }}
      />
    );
  });
  return <>{pieces}</>;
};

/* ------------------------------------------------------------------ */
/* intro terminal                                                      */
/* ------------------------------------------------------------------ */
type Token = {text: string; color: string};

const LINES: Token[][] = [
  [
    {text: 'const ', color: '#8b6fc7'},
    {text: '剪辑软件', color: '#3f8e84'},
    {text: ' = ', color: C.ink},
    {text: '小克', color: '#c8553d'},
    {text: '.写代码(', color: '#b9772e'},
    {text: ')', color: C.ink},
  ],
  [
    {text: '剪辑软件', color: '#3f8e84'},
    {text: '.画出', color: '#b9772e'},
    {text: '(时间轴, 预览, 面板)', color: C.ink},
  ],
  [
    {text: '小克', color: '#c8553d'},
    {text: '.钻进去', color: '#b9772e'},
    {text: '()', color: C.ink},
  ],
];

const typedLine = (tokens: Token[], visible: number) => {
  let left = Math.max(0, Math.floor(visible));
  return tokens.map((tk, i) => {
    const chars = Array.from(tk.text);
    const take = Math.min(chars.length, left);
    left -= take;
    if (take <= 0) return null;
    return (
      <span key={i} style={{color: tk.color}}>
        {chars.slice(0, take).join('')}
      </span>
    );
  });
};

export const TerminalIntro: React.FC<{T: number}> = ({T}) => {
  if (T > 1.06) return null;
  const k = rampE(T, 0.62, 0.92);
  const lines = [
    {tokens: LINES[0], start: 0.02, end: 0.3},
    {tokens: LINES[1], start: 0.28, end: 0.56},
    {tokens: LINES[2], start: 0.54, end: 0.68},
  ];
  const totalChars = lines.map((l) =>
    l.tokens.reduce((a, tk) => a + Array.from(tk.text).length, 0),
  );
  const cursorLine =
    T < 0.3 ? 0 : T < 0.56 ? 1 : T < 0.68 ? 2 : 2;
  return (
    <div
      style={{
        position: 'absolute',
        left: 310,
        top: 246,
        width: 662,
        height: 206,
        transformOrigin: '0 0',
        transform: `translate(${lerp(0, -262, k)}px, ${lerp(0, -240, k)}px) scale(${lerp(1, 0.53, k)})`,
        opacity: 1 - ramp(T, 0.92, 1.04),
        zIndex: 50,
      }}
    >
      <div style={{position: 'absolute', inset: 0, borderRadius: 16, border: `3px solid ${C.ink}`, background: '#fffef9'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 42, borderBottom: `2px solid ${C.ink}`}}>
        {['#e8615a', '#f1c04a', '#5fbf7d'].map((color, i) => (
          <div
            key={color}
            style={{
              position: 'absolute',
              left: 18 + i * 17,
              top: 15,
              width: 12,
              height: 12,
              borderRadius: 99,
              background: color,
              border: `1.8px solid ${C.ink}`,
            }}
          />
        ))}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 10,
            textAlign: 'center',
            fontFamily: FONT,
            fontSize: 17,
            color: C.inkSoft,
          }}
        >
          小克.js — 终端
        </div>
      </div>
      {lines.map((line, i) => {
        const chars = totalChars[i];
        const p = ramp(T, line.start, line.end);
        const visible = p * chars;
        const done = p >= 1;
        const showCursor = cursorLine === i && (T < 0.68 || Math.sin(T * 40) > 0);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 26,
              top: 56 + i * 44,
              fontFamily: FONT,
              fontSize: 24,
              color: C.ink,
              whiteSpace: 'pre',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <span style={{width: 26, color: C.inkFaint, fontSize: 18}}>{i + 1}</span>
            <span>{typedLine(line.tokens, visible)}</span>
            {showCursor ? (
              <span
                style={{
                  display: 'inline-block',
                  width: 9,
                  height: 24,
                  marginLeft: 2,
                  background: '#d9584a',
                  opacity: done ? 0.9 : 0.9,
                }}
              />
            ) : null}
          </div>
        );
      })}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* world overlays (bubbles, pops, arms, ghost text)                    */
/* ------------------------------------------------------------------ */
export const WorldOverlays: React.FC<{T: number}> = ({T}) => {
  const cx = charXAt(T);
  const shoulderY = 419;
  const rightShoulder = {x: cx + 24, y: shoulderY};
  const leftShoulder = {x: cx - 24, y: shoulderY};
  const adj = adjustAt(T);

  /* which slider is being dragged */
  let dragTarget: {x: number; y: number} | null = null;
  if (T >= 16.3 && T <= 17.25) {
    const p = Math.min(1, Math.max(0, adj.flash / 100));
    dragTarget = {x: 1020 + p * 200, y: 135};
  } else if (T >= 17.3 && T <= 18.55) {
    const p = Math.min(1, Math.max(0, (adj.saturation - 100) / 100));
    dragTarget = {x: 1020 + p * 200, y: 191};
  } else if (T >= 19.0 && T <= 19.85) {
    const p = Math.min(1, Math.max(0, adj.zoom / 100));
    dragTarget = {x: 1020 + p * 200, y: 247};
  }

  /* pointing at the dead segment 6.0-7.4 */
  const deadTarget =
    T >= 5.95 && T <= 7.45
      ? {x: 384 + 5 * Math.sin(T * 14), y: 432 + 4 * Math.cos(T * 11)}
      : null;

  /* dragging text tile 12.35-12.72 then pointing at the text track */
  const ghostP = rampE(T, 12.34, 12.72);
  const ghost = T >= 12.32 && T <= 12.78 ? {x: lerp(158, 590, ghostP), y: lerp(132, 430, ghostP)} : null;
  const textTrackTarget = T > 12.78 && T < 13.55 ? {x: 600, y: 430} : null;

  /* render button 23.95-25.85 */
  const renderTarget = T >= 23.95 && T <= 25.85 ? {x: 1084, y: 18} : null;

  const armTarget = ghost ?? dragTarget ?? deadTarget ?? textTrackTarget ?? renderTarget;

  /* final wave (world char) handled in FinalCard; keep arms here only in editor */
  return (
    <>
      {/* bubbles */}
      <SpeechBubble T={T} from={2.12} to={3.06} x={126} y={318} w={110} h={52} text="开工！" size={30} tail="bl" tailX={34} rot={-3} />
      <SpeechBubble T={T} from={5.78} to={7.38} x={330} y={378} w={196} h={48} text="这段在发呆 zzz" size={22} tail="b" tailX={56} />
      <SpeechBubble T={T} from={7.74} to={8.62} x={128} y={314} w={118} h={52} text="清爽！" size={30} tail="bl" tailX={36} rot={-3} />
      <SpeechBubble T={T} from={17.85} to={19.2} x={392} y={336} w={150} h={44} text="……太亮了" size={22} tail="bl" tailX={104} />

      {/* pop texts */}
      <PopText T={T} text="哐当!" x={790} y={596} size={42} fill="#f6cf62" from={7.5} to={8.3} rot={-8} />
      <PopText T={T} text="空心入网!" x={430} y={300} size={46} fill="#5fc0ad" from={9.9} to={11.0} rot={-4} />
      <PopText T={T} text="撤销!" x={270} y={380} size={42} fill="#5fc0ad" from={13.95} to={15.1} rot={-4} />
      <PopText T={T} text="饱和度:拉满" x={840} y={190} size={42} fill="#e986a0" from={17.3} to={18.45} rot={-3} />
      <PopText T={T} text="卡点!" x={252} y={392} size={40} fill="#5fc0ad" from={20.48} to={21.45} rot={-6} />
      <PopText T={T} text="叮!" x={850} y={128} size={50} fill="#8fd2bd" from={25.86} to={26.9} rot={-4} />
      <PopText T={T} text="BONK!" x={800} y={404} size={46} fill="#f6cf62" from={25.89} to={26.95} rot={-10} />

      <Stamp T={T} />

      {/* trash bin */}
      {T >= 7.42 && T <= 8.25 ? (
        <div
          style={{
            position: 'absolute',
            left: 584,
            top: 566 + 30 * ramp(T, 7.42, 7.55) - 26 * ramp(T, 7.86, 8.2),
            opacity: 1 - ramp(T, 8.05, 8.25),
            transform: `rotate(${-6 + 2 * Math.sin(T * 18)}deg)`,
          }}
        >
          <TrashBin />
        </div>
      ) : null}

      {/* Ctrl+Z key */}
      {T >= 13.96 && T <= 15.25 ? (
        <div
          style={{
            position: 'absolute',
            left: 206,
            top: 566,
            transform: `translateY(${lerp(60, 0, popS(T, 13.96))}px) scale(${lerp(0.8, 1, popS(T, 13.96))})`,
            opacity: 1 - ramp(T, 15.0, 15.25),
          }}
        >
          <CtrlZKey />
        </div>
      ) : null}

      {/* ghost dragged text tile */}
      {ghost ? (
        <div
          style={{
            position: 'absolute',
            left: ghost.x - 74,
            top: ghost.y - 26,
            width: 148,
            height: 52,
            borderRadius: 10,
            background: '#fdf3d2',
            border: `2px solid ${C.ink}`,
            fontFamily: FONT,
            fontSize: 22,
            lineHeight: '48px',
            textAlign: 'center',
            color: C.ink,
            boxShadow: '0 4px 0 rgba(43,38,37,0.25)',
            transform: `rotate(${-4 + 5 * ghostP}deg) scale(${lerp(0.8, 1.08, ghostP)})`,
          }}
        >
          前方高能
        </div>
      ) : null}

      {/* megaphone at ~10s */}
      {T >= 9.85 && T <= 10.95 ? (
        <div
          style={{
            position: 'absolute',
            left: cx + 46,
            top: 352,
            width: 80,
            height: 44,
            transform: 'rotate(-32deg)',
            transformOrigin: '0 50%',
          }}
        >
          <svg width="80" height="44" viewBox="0 0 80 44">
            <path d="M2 16L50 4v36L2 28z" fill="#c96b55" stroke={C.ink} strokeWidth="3" strokeLinejoin="round" />
            <ellipse cx="52" cy="22" rx="7" ry="18" fill="#f4d7dc" stroke={C.ink} strokeWidth="3" />
            <path d="M66 10c4 4 4 20 0 24M72 4c8 8 8 28 0 36" stroke={C.ink} strokeWidth="2.6" fill="none" strokeLinecap="round" />
          </svg>
        </div>
      ) : null}

      {/* arms */}
      <svg style={{position: 'absolute', left: 0, top: 0, width: 1280, height: 720, overflow: 'visible', pointerEvents: 'none'}}>
        {armTarget ? (
          <Arm
            x1={rightShoulder.x}
            y1={rightShoulder.y}
            x2={armTarget.x}
            y2={armTarget.y}
            bend={T > 15 ? -22 : 18}
            width={8}
            color={C.char}
          />
        ) : null}
        {/* pointing at the text track right after drop: little sparkle at tip */}
        {deadTarget ? <Sparkle x={deadTarget.x} y={deadTarget.y - 8} size={10} color="#f7df7a" rot={T * 90} /> : null}
      </svg>

      {/* tiny sparkles near char at 8.0 and 15.2 */}
      {T >= 7.8 && T < 8.6 ? (
        <svg style={{position: 'absolute', left: 0, top: 0, width: 1280, height: 720, overflow: 'visible'}}>
          <Sparkle x={cx + 44} y={382} size={9} color="#f7df7a" rot={T * 80} />
          <Sparkle x={cx - 48} y={400} size={7} color="#f7df7a" rot={-T * 60} />
        </svg>
      ) : null}
    </>
  );
};
