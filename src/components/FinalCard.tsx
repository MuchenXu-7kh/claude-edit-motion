import React from 'react';
import {C, FONT} from '../theme';
import {PreviewArt} from './artTall';
import {CharSprite, Sparkle} from './Char';
import {Confetti} from './Overlays';
import {pop, ramp, lerp} from '../utils';

const popS = (T: number, start: number) => pop(T * 30, 30, start);

/* ------------------------------------------------------------------ */

const Heart: React.FC<{size?: number}> = ({size = 26}) => (
  <svg width={size} height={size} viewBox="0 0 32 30">
    <path
      d="M16 28C8 22 2 17 2 10.5 2 5.8 5.6 2 10 2c2.6 0 4.8 1.3 6 3.2C17.2 3.3 19.4 2 22 2c4.4 0 8 3.8 8 8.5C30 17 24 22 16 28z"
      fill="#f08fae"
      stroke={C.ink}
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
  </svg>
);

const CommentIcon: React.FC = () => (
  <svg width="26" height="24" viewBox="0 0 28 26">
    <path d="M3 5h22v14H12l-6 5v-5H3z" fill="#fffdf6" stroke={C.ink} strokeWidth="2.4" strokeLinejoin="round" />
    <circle cx="9" cy="12" r="1.5" fill={C.ink} />
    <circle cx="14" cy="12" r="1.5" fill={C.ink} />
    <circle cx="19" cy="12" r="1.5" fill={C.ink} />
  </svg>
);

const ShareIcon: React.FC = () => (
  <svg width="26" height="24" viewBox="0 0 28 26">
    <path d="M4 20c3-8 9-10 14-10V4l8 8-8 8v-6c-6 0-10 1.5-14 6z" fill="#fffdf6" stroke={C.ink} strokeWidth="2.4" strokeLinejoin="round" />
  </svg>
);

const Stat: React.FC<{top: number; icon: React.ReactNode; label: string}> = ({top, icon, label}) => (
  <div
    style={{
      position: 'absolute',
      right: 16,
      top,
      width: 46,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 1,
    }}
  >
    {icon}
    <div
      style={{
        fontFamily: FONT,
        fontSize: 12,
        color: '#fff',
        textShadow: `0 0 3px ${C.ink}, 0 1.5px 0 ${C.ink}`,
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </div>
  </div>
);

/* ------------------------------------------------------------------ */

export const FinalCard: React.FC<{T: number}> = ({T}) => {
  if (T < 26.1) return null;

  const wash = ramp(T, 26.1, 26.55);
  const phoneS = lerp(0.88, 1, popS(T, 26.45));
  const noteS = lerp(0.88, 1, popS(T, 26.62));
  const charOp = ramp(T, 26.85, 27.25);
  const kind: 'ramen' | 'disco' = T < 28.08 ? 'ramen' : 'disco';
  const t2 = T;

  const line1 = '30 秒剪完，';
  const line2 = 'Opus 5.5';
  const n1 = Math.floor(ramp(T, 27.0, 27.6) * Array.from(line1).length);
  const n2 = Math.floor(ramp(T, 28.0, 28.72) * Array.from(line2).length);
  const underline = ramp(T, 28.75, 29.05);
  const signOp = ramp(T, 29.02, 29.25);

  const nameS = popS(T, 28.9);
  const pose = T < 28.55 ? 'shades' : 'happy';
  const wave = Math.sin((T - 27) * 5.2) * 6;

  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: `rgba(247, 244, 235, ${0.86 * wash})`}} />

      {/* ---------------- note ---------------- */}
      <div
        style={{
          position: 'absolute',
          left: 46,
          top: 166,
          width: 368,
          height: 330,
          transform: `rotate(-2.4deg) scale(${noteS})`,
          transformOrigin: '50% 60%',
          opacity: ramp(T, 26.55, 26.8),
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: '#fffefa',
            border: `3.4px solid ${C.ink}`,
            borderRadius: 14,
            boxShadow: '0 8px 18px rgba(43,38,37,0.12)',
            overflow: 'hidden',
          }}
        >
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: 52 + i * 34,
                height: 1.5,
                background: '#eae5d9',
              }}
            />
          ))}
        </div>
        {/* tape */}
        <div
          style={{
            position: 'absolute',
            left: 138,
            top: -17,
            width: 92,
            height: 28,
            background: '#f5d77c',
            border: `2px solid ${C.yellowDeep}`,
            transform: 'rotate(2.4deg)',
            opacity: 0.95,
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 30,
            top: 34,
            fontFamily: FONT,
            fontSize: 30,
            color: C.ink,
            whiteSpace: 'pre',
          }}
        >
          {Array.from(line1).slice(0, n1).join('')}
        </div>
        <div
          style={{
            position: 'absolute',
            left: 24,
            top: 120,
            fontFamily: FONT,
            fontSize: 64,
            color: C.ink,
            whiteSpace: 'pre',
            letterSpacing: 1,
          }}
        >
          {Array.from(line2).slice(0, n2).join('')}
        </div>
        {/* red brush underline */}
        <svg width="320" height="24" viewBox="0 0 320 24" style={{position: 'absolute', left: 22, top: 196}}>
          <path
            d="M2 12 Q60 4 120 12 T238 9 T318 13"
            fill="none"
            stroke="#d9463a"
            strokeWidth="7"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1 - underline}
            opacity={0.95}
          />
        </svg>
        <div
          style={{
            position: 'absolute',
            left: 150,
            top: 246,
            fontFamily: FONT,
            fontSize: 26,
            color: C.inkSoft,
            opacity: signOp,
            whiteSpace: 'nowrap',
          }}
        >
          — 小克 收工 ✦
        </div>
      </div>

      {/* ---------------- final phone ---------------- */}
      <div
        style={{
          position: 'absolute',
          left: 470,
          top: 118,
          width: 286,
          height: 470,
          opacity: ramp(T, 26.35, 26.6),
          transform: `scale(${phoneS})`,
          transformOrigin: '50% 55%',
        }}
      >
        <div
          style={{
            position: 'absolute',
            right: -96,
            top: 20,
            width: 150,
            height: 320,
            pointerEvents: 'none',
          }}
        >
          <svg width="150" height="320" viewBox="0 0 150 320">
            <Sparkle x={26} y={30} size={11} color="#fff3b0" rot={t2 * 30} />
            <Sparkle x={64} y={96} size={7} color="#fff3b0" rot={-t2 * 26} />
            <Sparkle x={30} y={196} size={8} color="#ffe9a3" rot={t2 * 22} />
          </svg>
        </div>

        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: 46,
            background: '#252120',
            border: `4px solid ${C.ink}`,
            boxSizing: 'border-box',
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 11,
              top: 11,
              width: 256,
              height: 440,
              borderRadius: 36,
              overflow: 'hidden',
              background: '#1b1918',
            }}
          >
            <div style={{position: 'absolute', inset: 0}}><PreviewArt kind={kind} /></div>

            {kind === 'disco' ? (
              <>
                {/* big yellow sticker text */}
                {nameS > 0.001 ? (
                  <svg
                    viewBox="0 0 256 440"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      transform: `rotate(-4deg) scale(${nameS})`,
                      transformOrigin: '50% 33%',
                    }}
                  >
                    <text
                      x="116"
                      y="150"
                      textAnchor="middle"
                      fontFamily={FONT}
                      fontSize="48"
                      fill="#f4cb5a"
                      stroke={C.ink}
                      strokeWidth="13"
                      strokeLinejoin="round"
                      paintOrder="stroke"
                    >
                      拿捏了!
                    </text>
                  </svg>
                ) : null}

                {/* sparkles */}
                <svg viewBox="0 0 256 440" style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}}>
                  <Sparkle x={40} y={40} size={9} color="#fff3b0" rot={t2 * 42} />
                  <Sparkle x={96} y={30} size={7} color="#fff3b0" rot={-t2 * 36} />
                  <Sparkle x={120} y={86} size={9} color="#fff3b0" rot={t2 * 32} />
                  <Sparkle x={48} y={96} size={6} color="#fff3b0" rot={-t2 * 28} />
                </svg>

                {/* social rail */}
                <div
                  style={{
                    position: 'absolute',
                    right: 14,
                    top: 42,
                    width: 38,
                    height: 38,
                    borderRadius: 99,
                    background: C.char,
                    border: `2.4px solid ${C.ink}`,
                    boxSizing: 'border-box',
                  }}
                >
                  <div style={{position: 'absolute', left: 10, top: 13, width: 4, height: 6, borderRadius: 3, background: C.ink}} />
                  <div style={{position: 'absolute', left: 21, top: 13, width: 4, height: 6, borderRadius: 3, background: C.ink}} />
                  <div
                    style={{
                      position: 'absolute',
                      left: 10,
                      top: 30,
                      width: 16,
                      height: 16,
                      borderRadius: 99,
                      background: C.red,
                      border: `1.8px solid #fff`,
                      color: '#fff',
                      fontFamily: FONT,
                      fontSize: 13,
                      lineHeight: '13px',
                      textAlign: 'center',
                    }}
                  >
                    +
                  </div>
                </div>
                {T >= 28.45 ? (
                  <>
                    <Stat top={100} icon={<Heart />} label="10.2w" />
                    <Stat top={158} icon={<CommentIcon />} label="2333" />
                    <Stat top={214} icon={<ShareIcon />} label="分享" />
                    <div
                      style={{
                        position: 'absolute',
                        left: 18,
                        bottom: 44,
                        fontFamily: FONT,
                        fontSize: 14,
                        color: '#fff',
                        textShadow: `0 0 4px ${C.ink}, 0 1.5px 0 ${C.ink}`,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      @小克 · Opus 5.5
                    </div>
                    <div
                      style={{
                        position: 'absolute',
                        left: 18,
                        bottom: 22,
                        fontFamily: FONT,
                        fontSize: 12,
                        color: '#f4efe2',
                        textShadow: `0 0 4px ${C.ink}, 0 1.5px 0 ${C.ink}`,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      #AI剪辑 #卡点 #code2video
                    </div>
                  </>
                ) : null}
              </>
            ) : null}

            {/* camera pill */}
            <div
              style={{
                position: 'absolute',
                left: 104,
                top: 6,
                width: 48,
                height: 11,
                borderRadius: 6,
                background: '#252120',
                zIndex: 6,
              }}
            />
          </div>
        </div>
      </div>

      {/* ---------------- 小克 ---------------- */}
      <div
        style={{
          position: 'absolute',
          left: 960,
          top: 448,
          width: 118,
          height: 130,
          opacity: charOp,
          transform: `rotate(${wave * 0.5}deg)`,
          transformOrigin: '50% 100%',
        }}
      >
        <CharSprite pose={pose} />
        <svg viewBox="0 0 118 130" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
          <g transform={`rotate(${wave} 98 50)`}>
            <path d="M95 48 Q112 28 104 2" stroke={C.ink} strokeWidth={12} strokeLinecap="round" fill="none" />
            <path d="M95 48 Q112 28 104 2" stroke={C.char} strokeWidth={7} strokeLinecap="round" fill="none" />
          </g>
        </svg>
      </div>

      <Confetti T={T} from={26.35} count={44} />
    </>
  );
};
