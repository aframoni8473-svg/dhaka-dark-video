import React, { createContext, useContext } from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const SceneCtx = createContext<number>(0);

/** absolute time in seconds on the full video timeline */
export const useT = (): number => {
  const f = useCurrentFrame();
  const from = useContext(SceneCtx);
  return (f + from) / 30;
};

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const ramp = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const smooth = (x: number) => x * x * (3 - 2 * x);
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

/** piecewise-linear keyframes [[t, v], ...] with smoothstep easing */
export const keys = (t: number, kf: number[][]): number => {
  if (t <= kf[0][0]) return kf[0][1];
  for (let i = 1; i < kf.length; i++) {
    if (t <= kf[i][0]) {
      const k = smooth(ramp(t, kf[i - 1][0], kf[i][0]));
      return lerp(kf[i - 1][1], kf[i][1], k);
    }
  }
  return kf[kf.length - 1][1];
};

/** pop-in spring 0..1 starting at absolute time `at`, 0 after `until` (with quick exit) */
export const usePop = (at: number, until = 1e9, cfg = { damping: 12, stiffness: 160 }) => {
  const f = useCurrentFrame();
  const from = useContext(SceneCtx);
  const { fps } = useVideoConfig();
  const abs = f + from;
  const enter = spring({ frame: abs - Math.round(at * fps), fps, config: cfg });
  const exit = 1 - ramp(abs / fps, until, until + 0.25);
  return abs < at * fps ? 0 : enter * exit;
};

export const fade = (t: number, a: number, b: number, dur = 0.3) =>
  ramp(t, a, a + dur) * (1 - ramp(t, b - dur, b));

export const noise = (x: number) => Math.sin(x * 12.9898) * 0.5 + Math.sin(x * 4.1414 + 1.7) * 0.5;

export type Children = { children?: React.ReactNode };
