import {interpolate, spring} from 'remotion';

export const CLAMP = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** 0..1 ramp between two times (seconds) */
export const ramp = (sec: number, from: number, to: number) =>
  interpolate(sec, [from, to], [0, 1], CLAMP);

export const easeInOut = (t: number) => t * t * (3 - 2 * t);
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/** eased ramp in seconds */
export const rampE = (sec: number, from: number, to: number) => easeInOut(ramp(sec, from, to));

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** piecewise keyframe interpolation over seconds */
export function keyframes<T extends number[]>(
  sec: number,
  times: number[],
  values: T,
  easing: (t: number) => number = easeInOut,
): number {
  if (sec <= times[0]) return values[0];
  for (let i = 1; i < times.length; i++) {
    if (sec <= times[i]) {
      const t = easing((sec - times[i - 1]) / (times[i] - times[i - 1]));
      return lerp(values[i - 1], values[i], t);
    }
  }
  return values[values.length - 1];
}

/** spring pop-in value 0..1 (0 before startSec) */
export const pop = (
  frame: number,
  fps: number,
  startSec: number,
  config: {damping?: number; stiffness?: number; mass?: number} = {},
) => {
  const f = frame - startSec * fps;
  if (f < 0) return 0;
  return spring({
    frame: f,
    fps,
    config: {damping: 11, stiffness: 240, mass: 0.55, ...config},
  });
};

/** 0..1..0 envelope (fade in over `inDur`, fade out at `from + span`) */
export const envelope = (sec: number, from: number, to: number, fade = 0.18) => {
  if (sec <= from || sec >= to) return 0;
  return Math.min(ramp(sec, from, from + fade), 1 - ramp(sec, to - fade, to));
};
