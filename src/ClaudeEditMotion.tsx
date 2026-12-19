import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {loadFont} from '@remotion/fonts';
import {C, FONT} from './theme';
import {ramp, rampE, keyframes, lerp} from './utils';
import {WindowFrame, TitleBar, LeftPanel, PhonePanel, AdjustPanel, L} from './components/Editor';
import {Timeline} from './components/Timeline';
import {WorldOverlays, TerminalIntro} from './components/Overlays';
import {FinalCard} from './components/FinalCard';
import {CharSprite, CharPose} from './components/Char';
import {adjustAt, charXAt} from './state';

loadFont({
  family: 'ZCOOL KuaiLe',
  url: staticFile('fonts/ZCOOLKuaiLe-Regular.ttf'),
  weight: '400',
});

/* ------------------------------------------------------------------ */
/* camera                                                              */
/* ------------------------------------------------------------------ */

type CamKey = {t: number; s: number; x: number; y: number};

const CAM_KEYS: CamKey[] = [
  {t: 0, s: 1, x: 0, y: 0},
  {t: 2.6, s: 1, x: 0, y: 0},
  {t: 3.4, s: 1.1, x: 0, y: -56},
  {t: 5.65, s: 1.1, x: 0, y: -56},
  {t: 6.3, s: 1.32, x: 26, y: -168},
  {t: 7.42, s: 1.32, x: 26, y: -168},
  {t: 8.0, s: 1.14, x: 0, y: -58},
  {t: 8.72, s: 1.14, x: 0, y: -58},
  {t: 9.4, s: 1.2, x: -36, y: -60},
  {t: 11.35, s: 1.2, x: -36, y: -60},
  {t: 12.1, s: 1.15, x: 0, y: -66},
  {t: 13.5, s: 1.15, x: 0, y: -66},
  {t: 14.0, s: 1.06, x: 0, y: -30},
  {t: 15.4, s: 1.06, x: 0, y: -30},
  {t: 16.1, s: 1.34, x: -466, y: 6},
  {t: 20.2, s: 1.34, x: -466, y: 6},
  {t: 20.8, s: 1.06, x: 0, y: -28},
  {t: 23.75, s: 1.06, x: 0, y: -28},
  {t: 24.3, s: 1.37, x: -480, y: -18},
  {t: 25.8, s: 1.37, x: -480, y: -18},
  {t: 26.35, s: 1, x: 0, y: 0},
  {t: 30, s: 1, x: 0, y: 0},
];

const camAt = (T: number) => {
  const ts = CAM_KEYS.map((k) => k.t);
  return {
    s: keyframes(T, ts, CAM_KEYS.map((k) => k.s)),
    x: keyframes(T, ts, CAM_KEYS.map((k) => k.x)),
    y: keyframes(T, ts, CAM_KEYS.map((k) => k.y)),
  };
};

/* ------------------------------------------------------------------ */
/* world character                                                     */
/* ------------------------------------------------------------------ */

const charPoseAt = (T: number): CharPose => {
  if (T < 2.06) return 'sleep';
  if (T < 2.55) return 'happy';
  if (T < 5.7) return 'normal';
  if (T < 7.5) return 'normal';
  if (T < 8.65) return 'happy';
  if (T < 9.8) return 'normal';
  if (T < 11.1) return 'happy';
  if (T < 13.95) return 'normal';
  if (T < 15.15) return 'happy';
  if (T < 21.55) return 'shades';
  if (T < 23.3) return 'happy';
  if (T < 26.0) return 'shades';
  return 'happy';
};

const WorldChar: React.FC<{T: number}> = ({T}) => {
  if (T < 1.45 || T > 26.3) return null;
  const x = T < 2.05 ? 176 : charXAt(T);
  const visible = ramp(T, 1.45, 1.7);
  const jump = T >= 2.02 && T <= 2.34 ? Math.sin(((T - 2.02) / 0.32) * Math.PI) : 0;
  const bob = 2.4 * Math.sin(T * 6.2);
  const breathe = 1 + 0.025 * Math.sin(T * 6.2);
  return (
    <div
      style={{
        position: 'absolute',
        left: x - 32,
        top: 459 - 65 - jump * 46 + bob * 0.4,
        width: 64,
        height: 70,
        opacity: visible,
        transform: `scale(${1 / breathe}, ${breathe})`,
        transformOrigin: '50% 100%',
      }}
    >
      <CharSprite pose={charPoseAt(T)} />
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* reveal helper                                                       */
/* ------------------------------------------------------------------ */

const Reveal: React.FC<{T: number; from: number; dy?: number; children: React.ReactNode}> = ({
  T,
  from,
  dy = 14,
  children,
}) => {
  const p = rampE(T, from, from + 0.3);
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        opacity: p,
        transform: `translateY(${(1 - p) * dy}px)`,
      }}
    >
      {children}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* composition                                                         */
/* ------------------------------------------------------------------ */

export const ClaudeEditMotion: React.FC = () => {
  const frame = useCurrentFrame();
  const T = frame / 30;
  const cam = camAt(T);
  const adjust = adjustAt(T);
  const drawP = rampE(T, 0.62, 1.02);

  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: FONT, overflow: 'hidden'}}>
      <Audio src={staticFile('reference-audio.m4a')} />

      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 1280,
          height: 720,
          transform: `translate(${cam.x}px, ${cam.y}px) scale(${cam.s})`,
          transformOrigin: '0 0',
        }}
      >
        <Reveal T={T} from={0.94} dy={0}>
          <WindowFrame />
        </Reveal>

        {/* hand-drawn frame reveal */}
        {drawP < 1 ? (
          <svg width="1280" height="720" viewBox="0 0 1280 720" style={{position: 'absolute', left: 0, top: 0}}>
            <rect
              x={L.win.x + 2}
              y={L.win.y + 2}
              width={L.win.w - 4}
              height={L.win.h - 4}
              rx={L.win.r}
              fill="none"
              stroke={C.ink}
              strokeWidth={4}
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - drawP}
            />
          </svg>
        ) : null}

        <Reveal T={T} from={0.9} dy={-8}>
          <TitleBar T={T} />
        </Reveal>
        <Reveal T={T} from={0.94} dy={12}>
          <LeftPanel T={T} />
        </Reveal>
        <Reveal T={T} from={1.03} dy={16}>
          <PhonePanel T={T} adjust={adjust} />
        </Reveal>
        <Reveal T={T} from={1.08} dy={10}>
          <AdjustPanel T={T} />
        </Reveal>
        <Reveal T={T} from={1.22} dy={22}>
          <Timeline T={T} />
        </Reveal>

        <WorldChar T={T} />
        <WorldOverlays T={T} />
      </div>

      <TerminalIntro T={T} />
      <FinalCard T={T} />
    </AbsoluteFill>
  );
};
