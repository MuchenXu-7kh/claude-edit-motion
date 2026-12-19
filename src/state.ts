import {ramp, rampE, keyframes} from './utils';
import {interpolate} from 'remotion';

/* ---------------- timeline model ---------------- */

export const PPS = 68; // pixels per second in the timeline (camera scale 1)
export const AXIS_X = 122;

export const CUT_AT = 7.42;
export const CUT_END = 7.62;

export type PartKind = 'night' | 'ramen' | 'dead' | 'shiba' | 'disco';

export type TimelinePart = {
  kind: PartKind;
  start: number; // seconds on the axis
  dur: number;
  label: string | null;
  index: number;
};

/** Timeline parts; the dead segment collapses after the cut at 7.42s */
export function timelineAt(T: number): TimelinePart[] {
  const cut = rampE(T, CUT_AT, CUT_END);
  const defs: Array<{kind: PartKind; dur: number; label: string | null}> = [
    {kind: 'night', dur: 2.4, label: '夜景.mp4'},
    {kind: 'ramen', dur: 1.0, label: '拉面.mp4'},
    {kind: 'dead', dur: 0.8 * (1 - cut), label: null},
    {kind: 'ramen', dur: 2.8, label: null},
    {kind: 'shiba', dur: 2.9, label: '柴犬.mov'},
    {kind: 'disco', dur: 2.8, label: '小克蹦迪.mp4'},
  ];
  let cursor = 0;
  return defs.map((d, index) => {
    const part: TimelinePart = {...d, start: cursor, index};
    cursor += d.dur;
    return part;
  });
}

/** When each clip is slammed onto the timeline (seconds) */
export const CLIP_POP_TIMES = [2.28, 2.62, 2.86, 2.98, 3.14, 3.32];

/** text track on the timeline */
export const TEXT_START = 6.2;
export const TEXT_POP = 12.72;
export const TEXT_LONG_AT = 13.5;
export const textTrackAt = (T: number) => {
  const on = T >= TEXT_POP;
  const long = T >= TEXT_LONG_AT;
  return {
    on,
    label: long ? '前方高能预警' : '前方高能',
    dur: long ? 2.9 : 1.55,
    start: TEXT_START,
  };
};

/** transition badges (boundaries between clips after the cut) */
export const transitionBadges = (T: number) => {
  const parts = timelineAt(T).filter((p) => p.dur > 0.02);
  const out: {x: number; time: number}[] = [];
  let cursor = 0;
  const times = [10.05, 10.5, 10.95];
  parts.forEach((p, i) => {
    cursor += p.dur;
    if (i > 0 && i < parts.length - 1) {
      out.push({x: AXIS_X + cursor * PPS, time: times[Math.min(i - 1, 2)]});
    }
  });
  return out;
};

export const BEAT_START = 20.42;

/* ---------------- preview ---------------- */

export type PreviewKind = 'night' | 'ramen' | 'shiba' | 'disco';

export function previewAt(T: number): {
  kind: PreviewKind;
  text: string | null;
  focus: boolean;
  sparkle: boolean;
} {
  if (T < 6.15) return {kind: 'night', text: null, focus: false, sparkle: false};
  if (T < 7.55) return {kind: 'ramen', text: null, focus: true, sparkle: false};
  if (T < 10.7) return {kind: 'ramen', text: null, focus: false, sparkle: false};
  if (T < 12.35) return {kind: 'disco', text: null, focus: false, sparkle: false};
  if (T < 15.72) {
    const text = T < TEXT_LONG_AT ? '前方高能' : '前方高能预警';
    return {kind: 'shiba', text, focus: false, sparkle: T >= 15.05};
  }
  if (T < 21.85) return {kind: 'disco', text: null, focus: false, sparkle: false};
  if (T < 23.25) return {kind: 'shiba', text: '前方高能预警', focus: false, sparkle: false};
  return {kind: 'disco', text: null, focus: false, sparkle: false};
}

/* ---------------- adjust panel ---------------- */

export type AdjustState = {flash: number; saturation: number; zoom: number; speed: number};

export const adjustAt = (T: number): AdjustState => {
  const flash = interpolate(T, [16.35, 17.2], [0, 70], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const saturation = T < 17.3 ? 100 : keyframes(T, [17.3, 17.8, 18.6, 19.0], [100, 186, 186, 110]);
  const zoom = interpolate(T, [19.05, 19.75], [0, 60], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return {flash, saturation, zoom, speed: 1.0};
};

/* ---------------- render button ---------------- */

export const RENDER_START = 23.78;
export const RENDER_END = 25.72;
export const DONE_AT = 25.86;

export const renderAt = (T: number) => {
  if (T < RENDER_START) return {state: 'export' as const, pct: 0};
  if (T < DONE_AT) {
    const p = ramp(T, RENDER_START, RENDER_END);
    return {state: 'rendering' as const, pct: Math.min(0.99999, Math.pow(p, 0.8))};
  }
  return {state: 'done' as const, pct: 1};
};

/* ---------------- character walk path ---------------- */

export const charXAt = (T: number) =>
  keyframes(T, [2.0, 3.4, 8.4, 10.3, 12.5, 14.2, 16.2, 20.4, 22.2, 24.0, 25.9], [
    208, 208, 212, 262, 292, 286, 470, 470, 520, 640, 700,
  ]);

/* ---------------- helpers ---------------- */

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const nowClamped = (T: number, a: number, b: number) => clamp01(ramp(T, a, b));
