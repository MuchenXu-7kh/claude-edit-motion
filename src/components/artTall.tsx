import React from 'react';
import {C, FONT} from '../theme';

const FILL: React.CSSProperties = {width: '100%', height: '100%', display: 'block'};

const Stars: React.FC<{seed?: number; top?: number; bottom?: number}> = ({seed = 1, top = 10, bottom = 160}) => {
  const items: React.ReactNode[] = [];
  for (let i = 0; i < 26; i++) {
    const a = Math.abs(Math.sin((i + seed) * 12.9898) * 43758.5453) % 1;
    const b = Math.abs(Math.sin((i + seed) * 78.233) * 12543.123) % 1;
    items.push(
      <circle
        key={i}
        cx={18 + a * 124}
        cy={top + b * (bottom - top)}
        r={i % 5 === 0 ? 1.7 : 1}
        fill={i % 7 === 0 ? '#fff1b8' : '#e8e4ff'}
        opacity={0.55 + 0.4 * a}
      />,
    );
  }
  return <g>{items}</g>;
};

/* ------------------------------------------------------------------ */
/* 夜景 vertical                                                       */
/* ------------------------------------------------------------------ */
export const NightTall: React.FC = () => {
  const buildings = [
    {x: 14, w: 22, y: 190},
    {x: 38, w: 18, y: 170},
    {x: 58, w: 24, y: 200},
    {x: 84, w: 18, y: 176},
    {x: 104, w: 22, y: 186},
    {x: 128, w: 20, y: 164},
  ];
  const windows: React.ReactNode[] = [];
  buildings.forEach((b, bi) => {
    const rows = Math.floor((292 - b.y - 6) / 12);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < Math.floor((b.w - 4) / 8); c++) {
        const lit = (bi * 7 + r * 3 + c * 5) % 5 < 3;
        if (!lit) continue;
        windows.push(
          <rect
            key={`${bi}-${r}-${c}`}
            x={b.x + 4 + c * 8}
            y={b.y + 6 + r * 12}
            width={3.6}
            height={5.4}
            fill={r % 3 === 0 ? '#ffe9a0' : '#f7d36d'}
            opacity={0.9}
          />,
        );
      }
    }
  });
  return (
    <svg viewBox="0 0 160 300" preserveAspectRatio="xMidYMid slice" style={FILL}>
      <defs>
        <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2c2a63" />
          <stop offset="0.55" stopColor="#39366f" />
          <stop offset="1" stopColor="#57508f" />
        </linearGradient>
        <radialGradient id="moonGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff3b0" stopOpacity="0.45" />
          <stop offset="1" stopColor="#fff3b0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="160" height="300" fill="url(#nightSky)" />
      <Stars seed={3} top={12} bottom={150} />
      {/* moon */}
      <circle cx="112" cy="70" r="34" fill="url(#moonGlow)" />
      <path d="M112 46a24 24 0 1 0 20 36 20 20 0 1 1-20-36z" fill="#fbe07a" stroke="#2b2625" strokeWidth="2" strokeLinejoin="round" />
      {/* skyline */}
      {buildings.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={b.y} width={b.w} height={300 - b.y} fill={i % 2 === 0 ? '#23214a' : '#2b2857'} stroke="#1d1b3f" strokeWidth="1.4" />
        </g>
      ))}
      {windows}
      {/* windows glow overlay */}
      <rect x="0" y="284" width="160" height="16" fill="#23214a" />
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/* 拉面 vertical                                                       */
/* ------------------------------------------------------------------ */
export const RamenTall: React.FC = () => {
  const noodles: React.ReactNode[] = [];
  for (let i = 0; i < 9; i++) {
    noodles.push(
      <path
        key={i}
        d={`M${52 + i * 6} 196 q${-5 + (i % 3) * 4} 8 ${2 + (i % 2) * 3} 16 q${4 - (i % 3) * 3} 7 ${-2 + (i % 2) * 3} 12`}
        fill="none"
        stroke="#f4d06a"
        strokeWidth="3.4"
        strokeLinecap="round"
      />,
    );
  }
  return (
    <svg viewBox="0 0 160 300" preserveAspectRatio="xMidYMid slice" style={FILL}>
      <defs>
        <linearGradient id="ramenBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbeec4" />
          <stop offset="0.62" stopColor="#f5dfa2" />
          <stop offset="1" stopColor="#e8c583" />
        </linearGradient>
      </defs>
      <rect width="160" height="300" fill="url(#ramenBg)" />
      {/* table */}
      <rect x="0" y="222" width="160" height="78" fill="#e7bd76" />
      <path d="M0 222h160" stroke="#2b2625" strokeWidth="2" />
      <path d="M0 252h160M0 276h160" stroke="#d8a95f" strokeWidth="1.6" />
      {/* banner */}
      <g>
        <rect x="28" y="18" width="104" height="34" rx="5" fill="#3f3f8f" stroke="#2b2625" strokeWidth="2.4" />
        <circle cx="42" cy="35" r="4.4" fill="#fffdf6" />
        <circle cx="118" cy="35" r="4.4" fill="#fffdf6" />
        <text x="80" y="43" textAnchor="middle" fontFamily={FONT} fontSize="23" fill="#fffdf6">
          拉面
        </text>
      </g>
      {/* steam */}
      <path d="M66 138c-6-12 6-16 0-28M80 134c-6-12 6-18 0-30M94 138c-6-12 6-16 0-28" fill="none" stroke="#fff8e6" strokeWidth="3.4" strokeLinecap="round" opacity="0.85" />
      {/* chopsticks */}
      <path d="M132 54L82 168M140 58L92 172" stroke="#8b5a3c" strokeWidth="3.4" strokeLinecap="round" />
      {/* bowl rim shadow + body */}
      <ellipse cx="80" cy="182" rx="56" ry="14" fill="#f3e6d2" stroke="#2b2625" strokeWidth="2.6" />
      <path d="M24 182c2 44 22 68 56 68s54-24 56-68z" fill="#fffdf8" stroke="#2b2625" strokeWidth="2.6" strokeLinejoin="round" />
      {/* red band */}
      <path d="M29 200c10 16 28 22 51 22s41-6 51-22" fill="none" stroke="#d9503f" strokeWidth="7" opacity="0.86" />
      <path d="M31 214c10 14 26 20 49 20s39-6 49-20" fill="none" stroke="#fffdf8" strokeWidth="2" />
      {/* broth surface */}
      <ellipse cx="80" cy="180" rx="52" ry="11" fill="#f6d27a" />
      {/* noodles + toppings */}
      {noodles}
      <ellipse cx="68" cy="176" rx="9" ry="6" fill="#fffdf6" stroke="#2b2625" strokeWidth="1.6" />
      <circle cx="68" cy="176" r="3.2" fill="#f2b23c" />
      <ellipse cx="96" cy="180" rx="7" ry="4.4" fill="#e97d6c" stroke="#2b2625" strokeWidth="1.4" />
      <ellipse cx="84" cy="184" rx="5" ry="3.2" fill="#7cae5a" stroke="#2b2625" strokeWidth="1.2" />
      <path d="M56 174h6M104 174h6" stroke="#2b2625" strokeWidth="1.4" />
      {/* bowl foot */}
      <rect x="58" y="246" width="44" height="9" rx="4" fill="#f3e6d2" stroke="#2b2625" strokeWidth="2.2" />
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/* 柴犬 vertical                                                       */
/* ------------------------------------------------------------------ */
export const ShibaTall: React.FC = () => (
  <svg viewBox="0 0 160 300" preserveAspectRatio="xMidYMid slice" style={FILL}>
    <defs>
      <linearGradient id="shibaBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#d7efe7" />
        <stop offset="1" stopColor="#bfe4d3" />
      </linearGradient>
    </defs>
    <rect width="160" height="300" fill="url(#shibaBg)" />
    {/* body */}
    <path d="M36 300c0-62 18-92 44-92s44 30 44 92z" fill="#e39a4c" stroke="#2b2625" strokeWidth="2.8" />
    <ellipse cx="80" cy="278" rx="27" ry="30" fill="#fffdf4" />
    {/* ears */}
    <path d="M38 96L34 44l40 30z" fill="#e39a4c" stroke="#2b2625" strokeWidth="2.8" strokeLinejoin="round" />
    <path d="M122 96l4-52-40 30z" fill="#e39a4c" stroke="#2b2625" strokeWidth="2.8" strokeLinejoin="round" />
    <path d="M43 86l-3-26 22 16z" fill="#f7c9a0" />
    <path d="M117 86l3-26-22 16z" fill="#f7c9a0" />
    {/* head */}
    <ellipse cx="80" cy="130" rx="52" ry="46" fill="#e39a4c" stroke="#2b2625" strokeWidth="2.8" />
    {/* cheek fluff */}
    <path d="M30 132c8 6 14 8 20 8M130 132c-8 6-14 8-20 8" stroke="#2b2625" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    {/* muzzle + cheek */}
    <path d="M80 118c20 0 34 12 34 30 0 16-16 26-34 26s-34-10-34-26c0-18 14-30 34-30z" fill="#fffdf4" />
    <ellipse cx="38" cy="150" rx="11" ry="8" fill="#f4c7b2" opacity="0.8" />
    <ellipse cx="122" cy="150" rx="11" ry="8" fill="#f4c7b2" opacity="0.8" />
    {/* eyes */}
    <ellipse cx="57" cy="128" rx="4.6" ry="5.4" fill="#2b2625" />
    <ellipse cx="103" cy="128" rx="4.6" ry="5.4" fill="#2b2625" />
    <circle cx="55.4" cy="126" r="1.4" fill="#fff" />
    <circle cx="101.4" cy="126" r="1.4" fill="#fff" />
    {/* nose + mouth */}
    <ellipse cx="80" cy="146" rx="6" ry="4.4" fill="#2b2625" />
    <path d="M80 150v6M80 156c-4 5-11 5-14 1M80 156c4 5 11 5 14 1" fill="none" stroke="#2b2625" strokeWidth="2.4" strokeLinecap="round" />
    {/* heart */}
    <path
      d="M44 78c-6-7-16-5-16 3 0 6 8 11 16 17 8-6 16-11 16-17 0-8-10-10-16-3z"
      fill="#f08fae"
      stroke="#2b2625"
      strokeWidth="2.2"
      strokeLinejoin="round"
      transform="translate(-4 -24) rotate(-12 44 86)"
    />
  </svg>
);

/* ------------------------------------------------------------------ */
/* 小克蹦迪 vertical                                                   */
/* ------------------------------------------------------------------ */
export const DiscoTall: React.FC<{flash?: number}> = ({flash = 0}) => {
  const tiles: React.ReactNode[] = [];
  const rows = 8;
  for (let r = 0; r < rows; r++) {
    const y0 = 206 + (r * 94) / rows;
    const h = 94 / rows;
    const n = 10;
    for (let c = -1; c < n + 1; c++) {
      const x0 = -12 + (c * 184) / n;
      const w = 184 / n;
      const light = (r + c) % 2 === 0;
      tiles.push(
        <polygon
          key={`${r}-${c}`}
          points={`${x0 + (r * 2.2)},${y0} ${x0 + w - r * 0.4},${y0} ${x0 + w + (r + 1) * 2.4},${y0 + h} ${x0 + (r + 1) * 1.4},${y0 + h}`}
          fill={light ? '#8fb7e8' : '#3d3a76'}
          stroke="#2b2625"
          strokeWidth="0.8"
        />,
      );
    }
  }
  return (
    <svg viewBox="0 0 160 300" preserveAspectRatio="xMidYMid slice" style={FILL}>
      <defs>
        <linearGradient id="discoBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a7fc0" />
          <stop offset="0.5" stopColor="#a291d0" />
          <stop offset="1" stopColor="#6a63a6" />
        </linearGradient>
        <radialGradient id="ballGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff8cf" stopOpacity="0.6" />
          <stop offset="1" stopColor="#fff8cf" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="160" height="300" fill="url(#discoBg)" />
      <Stars seed={7} top={6} bottom={190} />
      {/* light beams */}
      <path d="M80 62L8 206h36z" fill="#fff3b0" opacity="0.18" />
      <path d="M80 62l72 144h-36z" fill="#fff3b0" opacity="0.18" />
      <path d="M80 62L44 206h20z" fill="#ffd7ef" opacity="0.16" />
      {/* floor */}
      {tiles}
      {/* disco ball */}
      <path d="M80 0v30" stroke="#2b2625" strokeWidth="2.4" />
      <circle cx="80" cy="62" r="40" fill="url(#ballGlow)" />
      <circle cx="80" cy="62" r="23" fill="#e9e6f6" stroke="#2b2625" strokeWidth="2.4" />
      <path d="M57 54c14 4 32 4 46 0M57 70c14-4 32-4 46 0M67 41c4 12 4 30 0 42M93 41c-4 12-4 30 0 42M80 39v46" stroke="#b8b3d6" strokeWidth="1.8" fill="none" />
      <rect x="70" y="51" width="9" height="8" fill="#fff" opacity="0.65" />
      <rect x="86" y="64" width="9" height="8" fill="#fff6c9" opacity="0.8" />
      {/* dancing 小克 */}
      <g transform="translate(27 126) scale(1.45)">
        {/* legs */}
        <rect x="30" y="30" width="5" height="14" fill="#b85b45" stroke="#2b2625" strokeWidth="1.6" />
        <rect x="43" y="29" width="5" height="15" fill="#b85b45" stroke="#2b2625" strokeWidth="1.6" />
        {/* arms up */}
        <path d="M27 20L15 6M51 20l14-13" stroke="#2b2625" strokeWidth="7" strokeLinecap="round" />
        <path d="M27 20L15 6M51 20l14-13" stroke="#c96b55" strokeWidth="4" strokeLinecap="round" />
        {/* body */}
        <rect x="22" y="14" width="34" height="26" rx="4" fill="#c96b55" stroke="#2b2625" strokeWidth="2" />
        <path d="M32 26c1.4-2 4.6-2 6 0M42 26c1.4-2 4.6-2 6 0" stroke="#2b2625" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        <path d="M36 32c2 2.4 5 2.4 7 0" stroke="#2b2625" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      </g>
      {/* sparkles */}
      <g fill="#fff3b0">
        <path d="M30 40l2.4 6.6L39 49l-6.6 2.4L30 58l-2.4-6.6L21 49l6.6-2.4z" opacity="0.9" />
        <path d="M126 96l2 5.4 5.4 2-5.4 2-2 5.4-2-5.4-5.4-2 5.4-2z" opacity="0.8" />
        <path d="M44 112l1.8 4.8 4.8 1.8-4.8 1.8-1.8 4.8-1.8-4.8-4.8-1.8 4.8-1.8z" opacity="0.7" />
      </g>
      {flash > 0 ? <rect width="160" height="300" fill="#fff1b8" opacity={Math.min(0.55, flash)} /> : null}
    </svg>
  );
};

/* ------------------------------------------------------------------ */

export type TallKind = 'night' | 'ramen' | 'shiba' | 'disco';

export const PreviewArt: React.FC<{kind: TallKind; flash?: number}> = ({kind, flash = 0}) => {
  switch (kind) {
    case 'night':
      return <NightTall />;
    case 'ramen':
      return <RamenTall />;
    case 'shiba':
      return <ShibaTall />;
    default:
      return <DiscoTall flash={flash} />;
  }
};
