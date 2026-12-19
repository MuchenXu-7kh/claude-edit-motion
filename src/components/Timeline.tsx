import React from 'react';
import {C, FONT} from '../theme';
import {NightCity, Ramen, Shiba, Disco} from './art';
import {pop, ramp, rampE, lerp, keyframes, envelope} from '../utils';
import {AXIS_X, PPS, timelineAt, transitionBadges, textTrackAt, BEAT_START, TimelinePart} from '../state';

const REL_X = AXIS_X - 16; // timeline is positioned at x=16
const RULER_Y = 26;
const TEXT_Y = 52;
const CLIP_Y = 88;
const CLIP_H = 68;
const AUDIO_Y = 164;
const AUDIO_H = 42;
const BEAT_Y = 222;

const popS = (T: number, start: number, cfg?: Parameters<typeof pop>[3]) => pop(T * 30, 30, start, cfg);

const ClipArt: React.FC<{kind: TimelinePart['kind']}> = ({kind}) => {
  if (kind === 'night') return <NightCity />;
  if (kind === 'ramen') return <Ramen />;
  if (kind === 'shiba') return <Shiba />;
  if (kind === 'disco') return <Disco />;
  return null;
};

const Playhead: React.FC<{T: number}> = ({T}) => {
  const times = [0, 2.1, 3.2, 5.6, 6.2, 7.4, 7.62, 8.4, 11.5, 12.2, 12.7, 13.4, 14.0, 15.7, 16.2, 20.2, 21.9, 23.7, 26.0, 30];
  const vals = [0, 0.1, 1.0, 3.2, 3.42, 3.5, 3.5, 3.8, 4.2, 5.2, 6.2, 6.3, 6.6, 6.8, 7.1, 7.2, 7.5, 7.7, 8.4, 8.4];
  const t = keyframes(T, times, vals);
  const x = REL_X + t * PPS;
  const show = T >= 2.0;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: show ? 1 : 0}}>
      <div
        style={{
          position: 'absolute',
          left: x - 1.5,
          top: RULER_Y - 8,
          width: 3,
          height: 292,
          background: C.red,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: x - 8,
          top: RULER_Y - 26,
          width: 16,
          height: 20,
          background: C.red,
          border: `2px solid ${C.ink}`,
          borderRadius: '5px 5px 8px 8px',
          boxSizing: 'border-box',
        }}
      />
    </div>
  );
};

export const Timeline: React.FC<{T: number}> = ({T}) => {
  const scale = lerp(0.94, 1, popS(T, 1.32));
  const parts = timelineAt(T);
  const badges = transitionBadges(T);
  const text = textTrackAt(T);
  const totalDur = parts.reduce((a, p) => a + p.dur, 0);
  const lift = ramp(T, 7.44, 7.58);
  const deadGone = ramp(T, 7.56, 7.62);

  const bars: React.ReactNode[] = [];
  const barCount = 170;
  for (let i = 0; i < barCount; i++) {
    const h = 6 + 12 * Math.abs(Math.sin(i * 0.61) * Math.cos(i * 0.29 + 1.2)) + 6 * Math.abs(Math.sin(i * 1.7));
    bars.push(<rect key={i} x={i * 5.6} y={20 - h / 2} width={2.6} height={h} rx={1.2} fill="#8e88c8" opacity={0.9} />);
  }

  const rulerTicks: React.ReactNode[] = [];
  for (let s = 0; s <= 17; s += 0.5) {
    const x = REL_X + s * PPS;
    if (x > 1234) break;
    const major = Number.isInteger(s) && s % 2 === 0;
    rulerTicks.push(
      <div
        key={`tick-${s}`}
        style={{
          position: 'absolute',
          left: x,
          top: RULER_Y - (major ? 10 : 5),
          width: 1.6,
          height: major ? 10 : 5,
          background: C.ink,
          opacity: major ? 0.8 : 0.55,
        }}
      />,
    );
    if (major) {
      rulerTicks.push(
        <div
          key={`lbl-${s}`}
          style={{
            position: 'absolute',
            left: x - 24,
            top: RULER_Y - 32,
            width: 48,
            textAlign: 'center',
            fontFamily: FONT,
            fontSize: 14,
            color: C.ink,
          }}
        >
          {`0:${String(s).padStart(2, '0')}`}
        </div>,
      );
    }
  }

  return (
    <div
      style={{
        position: 'absolute',
        left: 16,
        top: 370,
        width: 1248,
        height: 342,
        borderRadius: 18,
        border: `2.6px solid ${C.ink}`,
        background: C.paper,
        boxSizing: 'border-box',
        transform: `scale(${scale})`,
        transformOrigin: '50% 10%',
        opacity: T >= 1.28 ? 1 : 0,
      }}
    >
      {/* ruler line */}
      <div style={{position: 'absolute', left: REL_X, top: RULER_Y, width: 1110, height: 2, background: C.ink, opacity: 0.75}} />
      {rulerTicks}

      {/* tools */}
      <div
        style={{
          position: 'absolute',
          left: 18,
          top: 60,
          width: 42,
          height: 36,
          borderRadius: 9,
          border: `2.2px solid ${C.ink}`,
          background: '#fdf4cf',
          fontFamily: FONT,
          fontSize: 25,
          lineHeight: '32px',
          textAlign: 'center',
          color: C.ink,
        }}
      >
        T
      </div>
      <div
        style={{
          position: 'absolute',
          left: 18,
          top: 104,
          width: 42,
          height: 60,
          borderRadius: 9,
          border: `2.2px solid ${C.ink}`,
          background: '#e3f1e7',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{width: 0, height: 0, borderTop: '11px solid transparent', borderBottom: '11px solid transparent', borderLeft: `18px solid ${C.ink}`, marginLeft: 4}} />
      </div>
      <div
        style={{
          position: 'absolute',
          left: 18,
          top: 170,
          width: 42,
          height: 38,
          borderRadius: 9,
          border: `2.2px solid ${C.ink}`,
          background: '#ded9f3',
          fontFamily: FONT,
          fontSize: 22,
          lineHeight: '34px',
          textAlign: 'center',
          color: C.ink,
        }}
      >
        ♪
      </div>

      {/* clips */}
      {parts.map((part, i) => {
        if (part.dur <= 0.005) return null;
        const popT = [2.28, 2.62, 2.86, 2.98, 3.14, 3.32][i];
        const s = popS(T, popT);
        const x = REL_X + part.start * PPS;
        const w = part.dur * PPS;
        if (part.kind === 'dead') {
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: x,
                top: CLIP_Y,
                width: w,
                height: CLIP_H,
                borderRadius: 8,
                overflow: 'hidden',
                border: `2px solid ${C.ink}`,
                boxSizing: 'border-box',
                opacity: lerp(0.9, 0, deadGone),
                transform: `translateY(${-86 * lift}px) rotate(${-16 * lift}deg) scale(${1 - 0.3 * lift})`,
                background: 'repeating-linear-gradient(45deg, #86827e 0 7px, #a6a19c 7px 13px)',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 3,
                  border: '2px dashed rgba(255,255,255,0.5)',
                  borderRadius: 5,
                }}
              />
            </div>
          );
        }
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: CLIP_Y,
              width: w,
              height: CLIP_H,
              borderRadius: 8,
              overflow: 'hidden',
              border: `2.2px solid ${C.ink}`,
              boxSizing: 'border-box',
              transform: `scale(${lerp(0.55, 1, s)})`,
              transformOrigin: '50% 50%',
              opacity: s > 0.02 ? 1 : 0,
              background: '#fff',
            }}
          >
            <ClipArt kind={part.kind} />
            {part.label ? (
              <div
                style={{
                  position: 'absolute',
                  left: 4,
                  top: 3,
                  padding: '0 5px',
                  borderRadius: 5,
                  background: 'rgba(255,253,246,0.92)',
                  border: `1.4px solid ${C.ink}`,
                  fontFamily: FONT,
                  fontSize: 11,
                  lineHeight: '16px',
                  color: C.ink,
                  whiteSpace: 'nowrap',
                }}
              >
                {part.label}
              </div>
            ) : null}
          </div>
        );
      })}

      {/* transition badges */}
      {badges.map((b, i) => {
        const s = popS(T, b.time);
        if (s <= 0.01 || T < 7.62) return null;
        return (
          <div
            key={`badge-${i}`}
            style={{
              position: 'absolute',
              left: b.x - 11,
              top: CLIP_Y + CLIP_H / 2 - 11,
              width: 22,
              height: 22,
              borderRadius: 99,
              background: C.mint,
              border: `2px solid ${C.ink}`,
              boxSizing: 'border-box',
              transform: `scale(${s})`,
              zIndex: 3,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14">
              <path d="M11 7a4 4 0 1 1-1.4-3" stroke={C.ink} strokeWidth="2" fill="none" strokeLinecap="round" />
              <path d="M11 2v3H8" stroke={C.ink} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        );
      })}

      {/* text track */}
      {text.on ? (
        <div
          style={{
            position: 'absolute',
            left: REL_X + text.start * PPS,
            top: TEXT_Y,
            width: text.dur * PPS,
            height: 26,
            borderRadius: 6,
            border: `2px solid ${C.ink}`,
            background: '#f8dd7d',
            boxSizing: 'border-box',
            fontFamily: FONT,
            fontSize: 14,
            lineHeight: '22px',
            paddingLeft: 22,
            color: C.ink,
            whiteSpace: 'nowrap',
            transform: `scale(${lerp(0.6, 1, popS(T, 12.72))})`,
            transformOrigin: '10% 50%',
            opacity: T >= 12.7 ? 1 : 0,
          }}
        >
          <span style={{position: 'absolute', left: 5, top: 1, fontSize: 12}}>T</span>
          {text.label}
        </div>
      ) : null}

      {/* audio track */}
      {T >= 3.32 ? (
        <div
          style={{
            position: 'absolute',
            left: REL_X,
            top: AUDIO_Y,
            width: totalDur * PPS,
            height: AUDIO_H,
            borderRadius: 7,
            border: `2.2px solid ${C.ink}`,
            background: '#e6e2f2',
            boxSizing: 'border-box',
            overflow: 'hidden',
            transform: `scale(${lerp(0.6, 1, popS(T, 3.32))})`,
            transformOrigin: '0% 50%',
          }}
        >
          <div style={{position: 'absolute', left: 4, top: 0, fontFamily: FONT, fontSize: 11, color: C.ink, zIndex: 2}}>
            ♪ bgm_小克.wav
          </div>
          <svg width="100%" height="100%" viewBox="0 0 952 42" preserveAspectRatio="none" style={{position: 'absolute', left: 0, top: 0}}>
            {bars}
          </svg>
          <div
            style={{
              position: 'absolute',
              right: 2,
              top: 6,
              width: 22,
              height: 22,
              borderRadius: 99,
              background: '#fffdf5',
              border: `2px solid ${C.ink}`,
              boxSizing: 'border-box',
            }}
          >
            <div style={{position: 'absolute', left: 5, top: 5, width: 8, height: 8, borderRadius: 99, border: `2px solid ${C.ink}`}} />
          </div>
        </div>
      ) : null}

      {/* beat markers */}
      {Array.from({length: 31}).map((_, i) => {
        const s = popS(T, BEAT_START + i * 0.012);
        if (s <= 0.02) return null;
        const x = 20 + i * 39.2;
        return (
          <div
            key={`beat-${i}`}
            style={{
              position: 'absolute',
              left: x,
              top: BEAT_Y,
              width: 0,
              height: 0,
              borderLeft: '7px solid transparent',
              borderRight: '7px solid transparent',
              borderTop: `12px solid ${C.yellowDeep}`,
              transform: `scale(${s})`,
              filter: `drop-shadow(0 0 0 ${C.ink})`,
            }}
          />
        );
      })}

      {/* kadian button */}
      {T >= 21.75 ? (
        <div
          style={{
            position: 'absolute',
            left: 1150,
            top: 170,
            width: 84,
            height: 32,
            borderRadius: 8,
            border: `2px solid ${C.ink}`,
            background: C.yellow,
            fontFamily: FONT,
            fontSize: 16,
            lineHeight: '28px',
            textAlign: 'center',
            color: C.ink,
            transform: `scale(${popS(T, 21.75)})`,
          }}
        >
          ▽ 卡点
        </div>
      ) : null}

      {/* bottom zoom slider */}
      <div style={{position: 'absolute', left: 18, top: 312, width: 140, height: 2, background: '#8e8780'}} />
      <div
        style={{
          position: 'absolute',
          left: 76,
          top: 305,
          width: 16,
          height: 16,
          borderRadius: 99,
          border: `2px solid ${C.ink}`,
          background: C.paper,
          boxSizing: 'border-box',
        }}
      />
      <div style={{position: 'absolute', left: 156, top: 304, fontFamily: FONT, fontSize: 14, color: C.inkSoft}}>+</div>
      <div style={{position: 'absolute', left: 8, top: 304, fontFamily: FONT, fontSize: 14, color: C.inkSoft}}>−</div>
      <div style={{position: 'absolute', right: 14, top: 310, fontFamily: FONT, fontSize: 11, color: C.inkFaint, opacity: 0.55}}>
        片段 4 · 总时长 0:10.5
      </div>

      <Playhead T={T} />
    </div>
  );
};
