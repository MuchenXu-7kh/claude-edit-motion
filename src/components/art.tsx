import React from 'react';

const SVG_FILL: React.CSSProperties = {width: '100%', height: '100%', display: 'block'};

/* ------------------------------------------------------------------ */
/* 夜景.mp4 —— night city with crescent moon                           */
/* ------------------------------------------------------------------ */
export const NightCity: React.FC = () => {
  const buildings = [
    {x: -2, w: 18, y: 50},
    {x: 15, w: 22, y: 40},
    {x: 36, w: 16, y: 56},
    {x: 51, w: 24, y: 46},
    {x: 74, w: 18, y: 34},
    {x: 91, w: 20, y: 52},
    {x: 110, w: 22, y: 42},
    {x: 131, w: 18, y: 48},
    {x: 148, w: 16, y: 38},
  ];
  const windows: React.ReactNode[] = [];
  buildings.forEach((b, bi) => {
    const rows = Math.floor((100 - b.y - 4) / 8);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < Math.floor((b.w - 4) / 7); c++) {
        const lit = (bi * 7 + r * 3 + c * 5) % 5 < 3;
        if (!lit) continue;
        windows.push(
          <rect
            key={`${bi}-${r}-${c}`}
            x={b.x + 3 + c * 7}
            y={b.y + 5 + r * 8}
            width={3.2}
            height={4}
            fill="#f6d76a"
            opacity={0.9}
          />,
        );
      }
    }
  });
  return (
    <svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" style={SVG_FILL}>
      <defs>
        <linearGradient id="ncSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2c2d5c" />
          <stop offset="0.55" stopColor="#47477e" />
          <stop offset="1" stopColor="#6c689c" />
        </linearGradient>
        <mask id="ncMoonMask">
          <circle cx="128" cy="22" r="12" fill="white" />
          <circle cx="121" cy="18" r="11.2" fill="black" />
        </mask>
      </defs>
      <rect width="160" height="100" fill="url(#ncSky)" />
      {[
        [18, 14, 1.2],
        [46, 22, 0.9],
        [70, 10, 1.4],
        [92, 30, 0.8],
        [140, 44, 1],
        [108, 16, 0.9],
        [32, 34, 0.8],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#fff6d8" opacity={0.85} />
      ))}
      <circle cx="128" cy="22" r="12" fill="#f7d96b" mask="url(#ncMoonMask)" />
      {buildings.map((b, i) => (
        <rect key={i} x={b.x} y={b.y} width={b.w} height={100 - b.y + 4} fill="#383a6a" />
      ))}
      {buildings.map((b, i) => (
        <rect key={`e${i}`} x={b.x} y={b.y} width={b.w} height={1.6} fill="#25264d" />
      ))}
      {windows}
      <rect x="0" y="88" width="160" height="12" fill="#25264d" opacity={0.65} />
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/* 拉面.mp4 —— ramen bowl                                              */
/* ------------------------------------------------------------------ */
export const Ramen: React.FC = () => (
  <svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" style={SVG_FILL}>
    <defs>
      <linearGradient id="rmBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fbe7b8" />
        <stop offset="1" stopColor="#f3d092" />
      </linearGradient>
    </defs>
    <rect width="160" height="100" fill="url(#rmBg)" />
    {/* sign */}
    <g>
      <rect x="52" y="0" width="56" height="16" fill="#2f3f7a" />
      <rect x="52" y="0" width="4" height="16" fill="#26326a" />
      <rect x="104" y="0" width="4" height="16" fill="#26326a" />
      <circle cx="60" cy="8" r="2" fill="#f5f2e6" />
      <circle cx="100" cy="8" r="2" fill="#f5f2e6" />
      <text
        x="80"
        y="12.5"
        textAnchor="middle"
        fontSize="11"
        fill="#fdf9ec"
        fontFamily="'ZCOOL KuaiLe', sans-serif"
      >
        拉面
      </text>
    </g>
    {/* counter */}
    <rect x="0" y="76" width="160" height="24" fill="#e2b172" />
    <rect x="0" y="76" width="160" height="2.4" fill="#c9945c" />
    {/* steam */}
    <path d="M68 34c-4-6 2-8 0-14M80 30c-4-6 2-8 0-14M92 34c-4-6 2-8 0-14" stroke="#fffaf0" strokeWidth="1.8" fill="none" opacity="0.75" strokeLinecap="round" />
    {/* bowl */}
    <path d="M32 48h96c0 20-18 32-48 32S32 68 32 48z" fill="#fffaf0" stroke="#2b2625" strokeWidth="2" />
    <path d="M33 55c8 1.4 14 2 22 2.2M33 62c8 1.6 15 2.6 24 2.8M127 55c-8 1.4-14 2-22 2.2M127 62c-8 1.6-15 2.6-24 2.8" stroke="#c94a3c" strokeWidth="2" fill="none" />
    <ellipse cx="80" cy="48" rx="48" ry="7" fill="#e8c98d" stroke="#2b2625" strokeWidth="2" />
    {/* noodles */}
    <path d="M46 50c4 7 12 9 18 4s12-4 16 1 10 4 16-1 12-2 16 2" stroke="#f7e4a6" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M48 55c6 5 12 6 18 2s12-3 16 2 10 3 16-2" stroke="#f2d98d" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    {/* toppings */}
    <ellipse cx="64" cy="46" rx="9" ry="4" fill="#f6e7bd" stroke="#9b6d3e" strokeWidth="1" />
    <circle cx="64" cy="46" r="3.2" fill="#f0b03e" />
    <circle cx="98" cy="45" r="4.4" fill="#fdf6e0" stroke="#c8534a" strokeWidth="1" />
    <path d="M98 43v4M96 45h4" stroke="#c8534a" strokeWidth="1" />
    <rect x="76" y="42" width="8" height="5" rx="1.4" fill="#3b5b3d" />
    {/* chopsticks */}
    <path d="M120 6L96 44M126 8L101 44" stroke="#7a4f2c" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

/* ------------------------------------------------------------------ */
/* 柴犬.mov —— shiba inu                                              */
/* ------------------------------------------------------------------ */
export const Shiba: React.FC = () => (
  <svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" style={SVG_FILL}>
    <defs>
      <linearGradient id="shBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#d4f0e3" />
        <stop offset="1" stopColor="#bfe6d5" />
      </linearGradient>
    </defs>
    <rect width="160" height="100" fill="url(#shBg)" />
    {/* sparkles */}
    <path d="M24 20l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#f7e08c" />
    <path d="M134 14l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z" fill="#f7e08c" />
    <path d="M140 62l1.3 3.4 3.4 1.3-3.4 1.3-1.3 3.4-1.3-3.4-3.4-1.3 3.4-1.3z" fill="#f7e08c" />
    {/* body */}
    <path d="M52 88c0-18 10-26 28-26s28 8 28 26z" fill="#e8964f" stroke="#2b2625" strokeWidth="2" />
    <path d="M66 88c0-14 6-20 14-20s14 6 14 20z" fill="#fdf6e6" />
    {/* ears */}
    <path d="M52 40L54 16l18 14z" fill="#e8964f" stroke="#2b2625" strokeWidth="2" strokeLinejoin="round" />
    <path d="M108 40L106 16 88 30z" fill="#e8964f" stroke="#2b2625" strokeWidth="2" strokeLinejoin="round" />
    <path d="M57 34l1-9 8 6z" fill="#f5c8b0" />
    <path d="M103 34l-1-9-8 6z" fill="#f5c8b0" />
    {/* head */}
    <ellipse cx="80" cy="46" rx="29" ry="24" fill="#e8964f" stroke="#2b2625" strokeWidth="2" />
    <path d="M56 52c4 10 12 14 24 14s20-4 24-14c-6 4-14 6-24 6s-18-2-24-6z" fill="#fdf6e6" />
    <ellipse cx="80" cy="57" rx="16" ry="11" fill="#fdf6e6" />
    {/* eyes */}
    <circle cx="69" cy="45" r="3.2" fill="#2b2625" />
    <circle cx="91" cy="45" r="3.2" fill="#2b2625" />
    <circle cx="70" cy="44" r="1" fill="#fff" />
    <circle cx="92" cy="44" r="1" fill="#fff" />
    {/* nose + mouth */}
    <ellipse cx="80" cy="52" rx="4.2" ry="3" fill="#2b2625" />
    <path d="M80 55v3M80 58c-2.4 3-6 2-7 0M80 58c2.4 3 6 2 7 0" stroke="#2b2625" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    {/* blush */}
    <ellipse cx="62" cy="54" rx="4.6" ry="2.4" fill="#f3a6a6" opacity="0.75" />
    <ellipse cx="98" cy="54" rx="4.6" ry="2.4" fill="#f3a6a6" opacity="0.75" />
  </svg>
);

/* ------------------------------------------------------------------ */
/* 小克蹦迪.mp4 —— disco 小克                                         */
/* ------------------------------------------------------------------ */
export const Disco: React.FC<{flash?: number}> = ({flash = 0}) => {
  const tiles: React.ReactNode[] = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 9; c++) {
      const colors = ['#7fd0e8', '#f2c95c', '#e28fc0', '#8ad3a8', '#b08de0'];
      const color = colors[(r * 2 + c * 3) % colors.length];
      const y0 = 78 + r * 6;
      const h = 6 + r * 1.2;
      const w = 18 + r * 2.2;
      const x = 80 + (c - 4) * w - (r % 2) * (w / 2);
      tiles.push(<rect key={`${r}-${c}`} x={x} y={y0} width={w} height={h} fill={color} opacity={0.85} />);
    }
  }
  return (
    <svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" style={SVG_FILL}>
      <defs>
        <linearGradient id="dcBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4b3a84" />
          <stop offset="0.62" stopColor="#8a5cab" />
          <stop offset="0.63" stopColor="#4a3f87" />
          <stop offset="1" stopColor="#2f2c63" />
        </linearGradient>
        <linearGradient id="dcRay" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe9a8" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffe9a8" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="160" height="100" fill="url(#dcBg)" />
      {/* light rays */}
      <path d="M80 14L40 64h18z" fill="url(#dcRay)" />
      <path d="M80 14l40 50h-18z" fill="url(#dcRay)" />
      <path d="M80 14L66 64h8z" fill="url(#dcRay)" opacity="0.7" />
      <path d="M80 14l-4 50h8z" fill="url(#dcRay)" opacity="0.7" />
      {/* disco ball */}
      <line x1="80" y1="0" x2="80" y2="12" stroke="#2b2625" strokeWidth="2" />
      <circle cx="80" cy="21" r="10.5" fill="#f5f2ea" stroke="#2b2625" strokeWidth="1.8" />
      <path d="M70 18h20M70 24h20M80 11v21M75 12c-2 6-2 12 0 18M85 12c2 6 2 12 0 18" stroke="#7c7898" strokeWidth="0.9" fill="none" />
      <ellipse cx="75" cy="17" rx="3" ry="2" fill="#fff" opacity="0.8" />
      {/* sparkles */}
      {[
        [36, 24],
        [124, 30],
        [26, 50],
        [136, 54],
        [52, 40],
        [110, 18],
      ].map(([x, y], i) => (
        <path
          key={i}
          d={`M${x} ${y - 3.4}l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1z`}
          fill="#fff3c0"
          opacity={0.9}
        />
      ))}
      {/* floor */}
      {tiles}
      <rect x="0" y="76" width="160" height="1.6" fill="#221f44" opacity="0.6" />
      {/* dancing 小克 */}
      <g transform="translate(41 17)" stroke="#2b2625" strokeLinejoin="round">
        {/* legs */}
        <rect x="30" y="30" width="5" height="14" fill="#b85b45" strokeWidth="1.6" />
        <rect x="43" y="29" width="5" height="15" fill="#b85b45" strokeWidth="1.6" />
        {/* arms up */}
        <path d="M27 20L15 6M51 20l14-13" stroke="#b85b45" strokeWidth="5" strokeLinecap="round" />
        <path d="M27 20L15 6M51 20l14-13" stroke="#2b2625" strokeWidth="1.6" strokeLinecap="round" fill="none" opacity="0.6" />
        {/* body */}
        <rect x="22" y="14" width="34" height="26" rx="4" fill="#c96b55" strokeWidth="2" />
        <path d="M32 26c1.4-2 4.6-2 6 0M42 26c1.4-2 4.6-2 6 0" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        <path d="M36 32c2 2.4 5 2.4 7 0" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      </g>
      {/* flash overlay */}
      {flash > 0 ? <rect width="160" height="100" fill="#fff1b8" opacity={Math.min(0.8, flash)} /> : null}
    </svg>
  );
};
