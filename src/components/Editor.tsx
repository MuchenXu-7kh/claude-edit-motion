import React from 'react';
import {C, FONT} from '../theme';
import {NightCity, Ramen, Shiba, Disco} from './art';
import {PreviewArt} from './artTall';
import {Sparkle} from './Char';
import {pop, ramp, rampE, envelope, keyframes, lerp} from '../utils';
import {adjustAt, previewAt, renderAt, AdjustState} from '../state';

export const L = {
  win: {x: 6, y: 4, w: 1268, h: 712, r: 24},
  left: {x: 16, y: 58, w: 292, h: 300},
  phone: {x: 546, y: 42, w: 188, h: 404},
  adjust: {x: 1004, y: 52, w: 262, h: 304},
  timeline: {x: 16, y: 370, w: 1248, h: 342},
};

const popS = (T: number, start: number, cfg?: Parameters<typeof pop>[3]) => pop(T * 30, 30, start, cfg);

const pad = (n: number) => String(n).padStart(2, '0');

/* ------------------------------------------------------------------ */
/* Window chrome                                                       */
/* ------------------------------------------------------------------ */
export const WindowFrame: React.FC = () => {
  return (
    <div
      style={{
        position: 'absolute',
        left: L.win.x,
        top: L.win.y,
        width: L.win.w,
        height: L.win.h,
        borderRadius: L.win.r,
        border: `3.5px solid ${C.ink}`,
        background: C.bg,
        boxSizing: 'border-box',
      }}
    />
  );
};

const ExportIcon: React.FC<{color?: string}> = ({color = C.ink}) => (
  <svg width="18" height="18" viewBox="0 0 20 20" style={{marginRight: 6}}>
    <path d="M10 2v9M6 8l4 4 4-4" stroke={color} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M3 16h14" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const TitleBar: React.FC<{T: number}> = ({T}) => {
  const totalFrames = Math.floor(T * 30);
  const ss = Math.floor(totalFrames / 30);
  const ff = totalFrames % 30;
  const render = renderAt(T);
  const showTitle = T >= 0.92;
  const popScale = popS(T, 0.92);
  const btnStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: FONT,
    fontSize: 19,
    color: C.ink,
    borderRadius: 12,
    border: `2.5px solid ${C.ink}`,
    boxSizing: 'border-box',
  };
  const renderLabel =
    render.state === 'export'
      ? '导出'
      : render.state === 'rendering'
        ? `渲染中 ${
            render.pct >= 0.999
              ? '99.999%'
              : render.pct >= 0.99
                ? `${(render.pct * 100).toFixed(1)}%`
                : `${Math.floor(render.pct * 100)}%`
          }`
        : '完成 ✓';
  return (
    <div
      style={{
        position: 'absolute',
        left: 8,
        top: 6,
        width: 1264,
        height: 52,
        opacity: showTitle ? 1 : 0,
        transform: `scale(${lerp(0.96, 1, popScale)})`,
        transformOrigin: '50% 50%',
      }}
    >
      <div style={{position: 'absolute', left: 0, top: 51, width: 1264, height: 2.5, background: C.ink}} />
      {['#e8615a', '#f1c04a', '#5fbf7d'].map((color, i) => (
        <div
          key={color}
          style={{
            position: 'absolute',
            left: 20 + i * 16,
            top: 22,
            width: 11,
            height: 11,
            borderRadius: 99,
            background: color,
            border: `1.8px solid ${C.ink}`,
          }}
        />
      ))}
      {/* little file doc icon */}
      <svg width="26" height="26" viewBox="0 0 26 26" style={{position: 'absolute', left: 68, top: 14}}>
        <path d="M5 3h11l5 5v15H5z" fill="#f4ead3" stroke={C.ink} strokeWidth="2" strokeLinejoin="round" />
        <path d="M16 3v5h5" fill="none" stroke={C.ink} strokeWidth="2" strokeLinejoin="round" />
        <rect x="8" y="16" width="9" height="4" rx="1" fill={C.char} />
      </svg>
      <div
        style={{
          position: 'absolute',
          left: 100,
          top: 15,
          fontFamily: FONT,
          fontSize: 19,
          color: C.ink,
          letterSpacing: 0.2,
          whiteSpace: 'nowrap',
        }}
      >
        小克剪辑_最终版_打死不改(3).mp4
      </div>
      {/* timecode */}
      <div
        style={{
          position: 'absolute',
          left: 566,
          top: 11,
          width: 148,
          height: 31,
          borderRadius: 9,
          background: C.ink,
          color: '#f5f0e4',
          fontFamily: FONT,
          fontSize: 19,
          lineHeight: '31px',
          textAlign: 'center',
          letterSpacing: 1,
        }}
      >
        00:00:{pad(ss)}:{pad(ff)}
      </div>
      <div style={{position: 'absolute', left: 728, top: 18, fontFamily: FONT, fontSize: 13, color: C.inkFaint}}>
        · 已自动保存
      </div>
      <div
        style={{
          position: 'absolute',
          left: 992,
          top: 14,
          width: 54,
          height: 26,
          borderRadius: 8,
          border: `2px solid ${C.ink}`,
          fontFamily: FONT,
          fontSize: 12,
          lineHeight: '22px',
          textAlign: 'center',
          color: C.ink,
          background: C.paper,
        }}
      >
        1080p
      </div>
      <div
        style={{
          ...btnStyle,
          position: 'absolute',
          left: 1054,
          top: 8,
          width: 186,
          height: 38,
          background: render.state === 'export' ? C.mint : render.state === 'rendering' ? C.yellow : C.mint,
          transform: `scale(${1 + (render.state === 'done' ? 0.05 * Math.exp(-(T - 25.86) * 5) * Math.sin((T - 25.86) * 14) : 0)})`,
        }}
      >
        {render.state === 'export' ? <ExportIcon /> : null}
        {renderLabel}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Left panel                                                          */
/* ------------------------------------------------------------------ */
const mediaTiles = [
  {name: '夜景.mp4', dur: '2.4s', art: <NightCity />},
  {name: '拉面.mp4', dur: '4.6s', art: <Ramen />},
  {name: '柴犬.mov', dur: '2.9s', art: <Shiba />},
  {name: '小克蹦迪.mp4', dur: '2.8s', art: <Disco />},
];

const TransIcon: React.FC<{kind: number}> = ({kind}) => {
  const stroke = {stroke: C.ink, strokeWidth: 2.6, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  switch (kind) {
    case 0: // 旋转
      return (
        <svg width="46" height="34" viewBox="0 0 46 34">
          <path d="M30 5c6 3 9 8 8 14-1 7-7 11-14 10-6-1-10-6-10-11 0-4 3-8 7-9" {...stroke} strokeWidth={5} opacity={0.25} />
          <path d="M30 5c6 3 9 8 8 14-1 7-7 11-14 10-6-1-10-6-10-11 0-4 3-8 7-9" {...stroke} />
          <path d="M23 2l7 4-5 5" {...stroke} />
        </svg>
      );
    case 1: // 翻页
      return (
        <svg width="46" height="34" viewBox="0 0 46 34">
          <rect x="12" y="5" width="18" height="22" rx="2" {...stroke} />
          <path d="M20 27c6-2 9-7 9-13V5" {...stroke} />
          <path d="M15 10h8M15 15h6" {...stroke} />
        </svg>
      );
    case 2: // 故障
      return (
        <svg width="46" height="34" viewBox="0 0 46 34">
          <rect x="8" y="6" width="30" height="20" rx="3" {...stroke} />
          <path d="M8 12h18M20 18h18M8 23h12" stroke={C.ink} strokeWidth="5" />
          <path d="M30 9h9M7 26h12" stroke="#e0607a" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 3: // 缩放
      return (
        <svg width="46" height="34" viewBox="0 0 46 34">
          <circle cx="20" cy="16" r="10" {...stroke} />
          <path d="M28 24l9 7" {...stroke} strokeWidth={3.4} />
          <path d="M20 10v12M14 16h12" {...stroke} />
        </svg>
      );
    case 4: // 滑动
      return (
        <svg width="46" height="34" viewBox="0 0 46 34">
          <path d="M8 12h26M26 5l8 7-8 7" {...stroke} />
          <path d="M8 24h14" {...stroke} strokeDasharray="3 4" />
          <rect x="30" y="20" width="10" height="9" rx="2" {...stroke} />
        </svg>
      );
    default: // 溶解
      return (
        <svg width="46" height="34" viewBox="0 0 46 34">
          <rect x="7" y="6" width="15" height="13" rx="2" {...stroke} />
          <rect x="23" y="14" width="7" height="7" fill={C.ink} opacity={0.55} />
          <rect x="31" y="10" width="4" height="4" fill={C.ink} opacity={0.4} />
          <rect x="26" y="4" width="3" height="3" fill={C.ink} opacity={0.3} />
          <rect x="35" y="19" width="3" height="3" fill={C.ink} opacity={0.5} />
        </svg>
      );
  }
};

const transTiles = [
  {name: '旋转', bg: '#cdc7eb'},
  {name: '翻页', bg: '#dbe9dd'},
  {name: '故障', bg: '#f2d8de'},
  {name: '缩放', bg: '#d6e5f3'},
  {name: '滑动', bg: '#f7e7b8'},
  {name: '溶解', bg: '#ebe6de'},
];

const OutlineText: React.FC<{text: string; size?: number; fill?: string; stroke?: string}> = ({
  text,
  size = 30,
  fill = '#2b2625',
  stroke = '#f0bf3f',
}) => (
  <svg width="100%" height={size * 1.5} viewBox={`0 0 240 ${size * 1.5}`}>
    <text
      x="120"
      y={size * 1.1}
      textAnchor="middle"
      fontFamily={FONT}
      fontSize={size}
      fill={fill}
      stroke={stroke}
      strokeWidth={size * 0.22}
      paintOrder="stroke"
      strokeLinejoin="round"
    >
      {text}
    </text>
  </svg>
);

export const LeftPanel: React.FC<{T: number}> = ({T}) => {
  const scale = lerp(0.88, 1, popS(T, 0.98));
  const activeTab = T < 8.68 ? 'media' : T < 11.62 ? 'trans' : 'text';
  const tabPop = (i: number) => 1 + 0.09 * Math.sin(Math.PI * ramp(T, [8.62, 11.56][i] ?? 0, ([8.62, 11.56][i] ?? 0) + 0.3));
  const tabs: Array<{name: string; key: string; pop: number}> = [
    {name: '素材', key: 'media', pop: 1},
    {name: '转场', key: 'trans', pop: tabPop(0)},
    {name: '文字', key: 'text', pop: tabPop(1)},
  ];
  const contentStart = activeTab === 'media' ? 1.1 : activeTab === 'trans' ? 8.68 : 11.62;
  const label = {fontFamily: FONT, fontSize: 13, color: C.ink, textAlign: 'center' as const, position: 'absolute' as const};
  return (
    <div
      style={{
        position: 'absolute',
        left: L.left.x,
        top: L.left.y,
        width: L.left.w,
        height: L.left.h,
        borderRadius: 16,
        border: `2.6px solid ${C.ink}`,
        background: C.paper,
        boxSizing: 'border-box',
        transform: `scale(${scale})`,
        transformOrigin: '30% 30%',
        opacity: T >= 0.98 ? 1 : 0,
      }}
    >
      {/* tabs */}
      {tabs.map((tab, i) => {
        const active = activeTab === tab.key;
        const activePop = active ? tab.pop : 1;
        return (
          <div
            key={tab.key}
            style={{
              position: 'absolute',
              left: 8 + i * 92,
              top: 8,
              width: 86,
              height: 31,
              borderRadius: 9,
              border: `2px solid ${C.ink}`,
              background: active ? C.yellow : '#f1eee5',
              color: active ? C.ink : '#8b847c',
              fontFamily: FONT,
              fontSize: 17,
              lineHeight: '27px',
              textAlign: 'center',
              transform: `scale(${activePop})`,
            }}
          >
            {tab.name}
          </div>
        );
      })}

      {activeTab === 'media' ? (
        <>
          {mediaTiles.map((tile, i) => {
            const col = i % 2;
            const row = Math.floor(i / 2);
            const s = popS(T, contentStart + i * 0.07);
            return (
              <React.Fragment key={tile.name}>
                <div
                  style={{
                    position: 'absolute',
                    left: 10 + col * 136,
                    top: 46 + row * 82,
                    width: 126,
                    height: 64,
                    borderRadius: 9,
                    border: `2px solid ${C.ink}`,
                    overflow: 'hidden',
                    transform: `scale(${lerp(0.6, 1, s)})`,
                    opacity: s > 0.02 ? 1 : 0,
                  }}
                >
                  {tile.art}
                  <div
                    style={{
                      position: 'absolute',
                      right: 4,
                      bottom: 4,
                      fontFamily: FONT,
                      fontSize: 10,
                      color: '#fff',
                      background: 'rgba(35,30,28,0.72)',
                      borderRadius: 4,
                      padding: '0 4px',
                      lineHeight: '15px',
                    }}
                  >
                    {tile.dur}
                  </div>
                </div>
                <div style={{...label, left: 10 + col * 136, top: 112 + row * 82, width: 126}}>{tile.name}</div>
              </React.Fragment>
            );
          })}
          {[0, 1].map((i) => (
            <React.Fragment key={`plus-${i}`}>
              <div
                style={{
                  position: 'absolute',
                  left: 10 + i * 136,
                  top: 210,
                  width: 126,
                  height: 64,
                  borderRadius: 9,
                  border: `2px dashed #b5aea3`,
                  boxSizing: 'border-box',
                  color: '#b5aea3',
                  fontFamily: FONT,
                  fontSize: 34,
                  lineHeight: '60px',
                  textAlign: 'center',
                }}
              >
                +
              </div>
              <div style={{...label, left: 10 + i * 136, top: 276, width: 126, color: '#a9a297'}}>导入素材</div>
            </React.Fragment>
          ))}
        </>
      ) : null}

      {activeTab === 'trans' ? (
        <>
          {transTiles.map((tile, i) => {
            const col = i % 2;
            const row = Math.floor(i / 2);
            const s = popS(T, 8.72 + i * 0.08);
            return (
              <React.Fragment key={tile.name}>
                <div
                  style={{
                    position: 'absolute',
                    left: 10 + col * 136,
                    top: 46 + row * 82,
                    width: 126,
                    height: 64,
                    borderRadius: 9,
                    border: `2px solid ${C.ink}`,
                    background: tile.bg,
                    boxSizing: 'border-box',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transform: `scale(${lerp(0.55, 1, s)})`,
                    opacity: s > 0.02 ? 1 : 0,
                  }}
                >
                  <TransIcon kind={i} />
                </div>
                <div style={{...label, left: 10 + col * 136, top: 112 + row * 82, width: 126}}>{tile.name}</div>
              </React.Fragment>
            );
          })}
        </>
      ) : null}

      {activeTab === 'text' ? (
        <>
          <div
            style={{
              position: 'absolute',
              left: 12,
              top: 48,
              width: 268,
              height: 68,
              borderRadius: 10,
              border: `2px solid ${C.ink}`,
              background: '#fdf3d2',
              transform: `scale(${lerp(0.7, 1, popS(T, 11.66))})`,
            }}
          >
            <OutlineText text="前方高能" size={30} />
          </div>
          <div
            style={{
              position: 'absolute',
              left: 12,
              top: 124,
              width: 268,
              height: 68,
              borderRadius: 10,
              border: `2px solid ${C.ink}`,
              background: '#f6dbe0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scale(${lerp(0.7, 1, popS(T, 11.74))})`,
            }}
          >
            <div
              style={{
                width: 168,
                height: 38,
                borderRadius: 19,
                background: '#fffdf5',
                border: `2px solid ${C.ink}`,
                fontFamily: FONT,
                fontSize: 23,
                lineHeight: '33px',
                textAlign: 'center',
                color: C.pinkDeep,
              }}
            >
              好耶~
            </div>
          </div>
          <div
            style={{
              position: 'absolute',
              left: 12,
              top: 200,
              width: 268,
              height: 68,
              borderRadius: 10,
              border: `2px solid ${C.ink}`,
              background: '#2d2930',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: FONT,
              fontSize: 27,
              color: '#f6f0ff',
              textShadow: '0 0 8px #e36bff, 0 0 14px #7b6bff',
              transform: `scale(${lerp(0.7, 1, popS(T, 11.82))})`,
            }}
          >
            霓虹 NEON
          </div>
        </>
      ) : null}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Phone preview                                                       */
/* ------------------------------------------------------------------ */
export const PhonePanel: React.FC<{T: number; adjust: AdjustState}> = ({T, adjust}) => {
  const scale = lerp(0.85, 1, popS(T, 1.08));
  const p = previewAt(T);
  const sat = adjust.saturation / 100;
  const bright = 1 + (adjust.flash / 100) * 0.55;
  const punch = 1 + (adjust.zoom / 100) * 0.12;
  const flashHit = 0.5 + 0.5 * Math.sin(T * 20);
  const blink = Math.sin(T * 9) > 0;
  const content = (
    <PreviewArt
      kind={p.kind}
      flash={p.kind === 'disco' ? Math.max(0, (adjust.flash - 55) / 100) * Math.max(0, flashHit) * 0.25 : 0}
    />
  );
  return (
    <div
      style={{
        position: 'absolute',
        left: L.phone.x,
        top: L.phone.y,
        width: L.phone.w,
        height: L.phone.h,
        transform: `scale(${scale})`,
        transformOrigin: '50% 40%',
        opacity: T >= 1.05 ? 1 : 0,
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: L.phone.w,
          height: L.phone.h - 56,
          borderRadius: 30,
          background: '#252120',
          border: `3px solid ${C.ink}`,
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 8,
            top: 10,
            width: L.phone.w - 16,
            height: L.phone.h - 78,
            borderRadius: 24,
            overflow: 'hidden',
            background: '#1b1918',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              filter: `saturate(${sat}) brightness(${bright})${p.focus ? ' blur(4px) brightness(0.8)' : ''}`,
              transform: `scale(${punch})`,
            }}
          >
            {content}
          </div>

          {/* focus mode overlay */}
          {p.focus ? (
            <>
              <div
                style={{
                  position: 'absolute',
                  left: 26,
                  top: 44,
                  width: 120,
                  height: 120,
                  border: `3px solid rgba(255,255,255,0.85)`,
                  borderRadius: 6,
                  clipPath:
                    'polygon(0 0,26% 0,26% 8%,8% 8%,8% 26%,0 26%,0 0,74% 0,100% 0,100% 26%,92% 26%,92% 8%,74% 8%,74% 0,100% 74%,100% 100%,74% 100%,74% 92%,92% 92%,92% 74%,100% 74%,0 74%,0 100%,26% 100%,26% 92%,8% 92%,8% 74%,0 74%)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  top: 148,
                  textAlign: 'center',
                  fontFamily: FONT,
                  fontSize: 24,
                  color: '#fff',
                  textShadow: `0 0 5px ${C.ink}, 0 2px 0 ${C.ink}`,
                }}
              >
                对焦中<span style={{opacity: blink ? 1 : 0.2}}>..</span>
              </div>
              <div
                style={{
                  position: 'absolute',
                  left: 80,
                  top: 100,
                  width: 26,
                  height: 26,
                  borderRadius: 99,
                  border: '3px solid rgba(255,255,255,0.5)',
                  borderTopColor: '#fff',
                  transform: `rotate(${T * 260}deg)`,
                }}
              />
            </>
          ) : null}

          {/* text overlay */}
          {p.text ? (
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: p.kind === 'disco' ? 195 : 238,
                display: 'flex',
                justifyContent: 'center',
                transform: `rotate(${p.kind === 'disco' ? -3 : 0}deg) scale(${lerp(0.8, 1, popS(T, T < 13.5 ? 12.72 : 13.5))})`,
              }}
            >
              <OutlineText text={p.text} size={p.text.length > 4 ? 30 : 36} />
            </div>
          ) : null}

          {p.sparkle ? (
            <svg viewBox="0 0 172 380" style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}}>
              <Sparkle x={30} y={120} size={9} color="#fff3b0" rot={T * 40} />
              <Sparkle x={144} y={180} size={7} color="#fff3b0" rot={-T * 50} />
              <Sparkle x={40} y={270} size={6} color="#fff3b0" rot={T * 30} />
            </svg>
          ) : null}

          {/* camera pill */}
          <div
            style={{
              position: 'absolute',
              left: 68,
              top: 6,
              width: 36,
              height: 9,
              borderRadius: 5,
              background: '#252120',
              zIndex: 5,
            }}
          />
        </div>
      </div>

      {/* transport controls */}
      <svg width="108" height="26" viewBox="0 0 108 26" style={{position: 'absolute', left: 40, top: L.phone.h - 40}}>
        <g fill="none" stroke={C.ink} strokeWidth="2.2" strokeLinecap="round">
          <path d="M8 6v14M8 6l4 3M8 20l4-3" />
          <path d="M100 6v14M100 6l-4 3M100 20l-4-3" />
          <circle cx="54" cy="13" r="10" fill={C.paper} />
        </g>
        <path d="M51 8l8 5-8 5z" fill={C.ink} />
      </svg>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Adjust panel                                                        */
/* ------------------------------------------------------------------ */
const Slider: React.FC<{
  x: number;
  y: number;
  label: string;
  value: string;
  pct: number;
  knobHot?: boolean;
  popIn: number;
}> = ({x, y, label, value, pct, knobHot, popIn}) => {
  const trackW = 216;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 244, opacity: popIn > 0.02 ? 1 : 0, transform: `translateY(${lerp(8, 0, popIn)}px)`}}>
      <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: FONT, fontSize: 16, color: C.ink}}>
        <span>{label}</span>
        <span style={{color: knobHot ? C.red : C.ink}}>{value}</span>
      </div>
      <div style={{position: 'relative', marginTop: 7, height: 18}}>
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 4,
            width: trackW,
            height: 8,
            borderRadius: 5,
            background: '#fffdf5',
            border: `2px solid ${C.ink}`,
            boxSizing: 'border-box',
            overflow: 'hidden',
          }}
        >
          <div style={{width: `${Math.max(0, Math.min(1, pct)) * 100}%`, height: '100%', background: '#84c9b5'}} />
        </div>
        <div
          style={{
            position: 'absolute',
            left: Math.max(0, Math.min(1, pct)) * (trackW - 16) - 0,
            top: 0,
            width: 18,
            height: 18,
            borderRadius: 99,
            background: knobHot ? C.yellow : '#fffdf5',
            border: `2.5px solid ${C.ink}`,
            boxSizing: 'border-box',
          }}
        />
      </div>
    </div>
  );
};

export const AdjustPanel: React.FC<{T: number}> = ({T}) => {
  const a = adjustAt(T);
  const scale = lerp(0.88, 1, popS(T, 1.18));
  const knobHot = (from: number, to: number) => T > from && T < to;
  const popIn = (i: number) => popS(T, 1.2 + i * 0.06);
  return (
    <div
      style={{
        position: 'absolute',
        left: L.adjust.x,
        top: L.adjust.y,
        width: L.adjust.w,
        height: L.adjust.h,
        borderRadius: 16,
        border: `2.6px solid ${C.ink}`,
        background: C.paper,
        boxSizing: 'border-box',
        transform: `scale(${scale})`,
        transformOrigin: '70% 30%',
        opacity: T >= 1.15 ? 1 : 0,
      }}
    >
      <div style={{position: 'absolute', left: 16, top: 12, fontFamily: FONT, fontSize: 23, color: C.ink}}>
        调整 <span style={{fontSize: 20}}>✦</span>
      </div>
      <Slider x={16} y={48} label="闪光" value={`${Math.round(a.flash)}%`} pct={a.flash / 100} knobHot={knobHot(16.35, 17.25)} popIn={popIn(0)} />
      <Slider
        x={16}
        y={104}
        label="饱和度"
        value={`${Math.round(a.saturation)}%`}
        pct={(a.saturation - 100) / 100}
        knobHot={knobHot(17.3, 18.55)}
        popIn={popIn(1)}
      />
      <Slider x={16} y={160} label="缩放冲击" value={`${Math.round(a.zoom)}%`} pct={a.zoom / 100} knobHot={knobHot(19.05, 19.8)} popIn={popIn(2)} />
      <Slider x={16} y={216} label="速度" value="1.0x" pct={0.45} popIn={popIn(3)} />

      {/* 爆表!! callout */}
      {T > 17.55 && T < 18.75 ? (
        <div
          style={{
            position: 'absolute',
            right: 10,
            top: 96,
            fontFamily: FONT,
            fontSize: 22,
            color: C.red,
            transform: `rotate(-8deg) scale(${popS(T, 17.55)})`,
            opacity: envelope(T, 17.55, 18.75, 0.12),
          }}
        >
          爆表!!
        </div>
      ) : null}
    </div>
  );
};
