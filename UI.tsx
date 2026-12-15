import React from "react";
import { FONT, INK } from "../theme";
import { CHUNKS } from "../timeline";
import { fade, ramp, useT, usePop } from "../hooks";

export const SpeechBubble: React.FC<{
  from: number;
  to: number;
  text: string;
  x: number; // tail tip (world px)
  y: number;
  tail?: "down" | "left";
  maxWidth?: number;
  size?: number;
  bg?: string;
}> = ({ from, to, text, x, y, tail = "down", maxWidth = 640, size = 50, bg = "#fff" }) => {
  const k = usePop(from, to);
  if (k <= 0.001) return null;
  const down = tail === "down";
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `${down ? "translate(-50%, -100%)" : "translate(0, -50%)"} scale(${k})`,
        transformOrigin: down ? "50% 100%" : "0% 50%",
        marginTop: down ? -30 : 0,
        marginLeft: down ? 0 : 30,
        opacity: Math.min(1, k * 1.5),
      }}
    >
      <div
        style={{
          background: bg,
          border: `4px solid ${INK}`,
          borderRadius: 38,
          padding: "20px 34px",
          fontFamily: FONT,
          fontWeight: 600,
          fontSize: size,
          lineHeight: 1.3,
          color: INK,
          maxWidth,
          width: "max-content",
          textAlign: "center",
          boxShadow: "0 8px 0 rgba(0,0,0,0.18)",
          position: "relative",
        }}
      >
        {text}
      </div>
      <div
        style={{
          position: "absolute",
          width: 34,
          height: 34,
          background: bg,
          borderRight: down ? `4px solid ${INK}` : undefined,
          borderBottom: down ? `4px solid ${INK}` : undefined,
          borderLeft: down ? undefined : `4px solid ${INK}`,
          borderTop: down ? undefined : `4px solid ${INK}`,
          transform: "rotate(45deg)",
          ...(down ? { left: "calc(50% - 17px)", bottom: -19 } : { left: -19, top: "calc(50% - 17px)" }),
        }}
      />
    </div>
  );
};

export const ThoughtBubble: React.FC<{
  from: number;
  to: number;
  x: number; // tip (world px)
  y: number;
  w?: number;
  h?: number;
  children: React.ReactNode;
}> = ({ from, to, x, y, w = 360, h = 300, children }) => {
  const k = usePop(from, to);
  if (k <= 0.001) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `scale(${k})`, transformOrigin: "0 0" }}>
      {[18, 30, 44].map((r, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: -r / 2 - 6 + i * 6,
            top: -(i * 30 + 30) - r / 2,
            width: r,
            height: r,
            borderRadius: "50%",
            background: "#fff",
            border: `4px solid ${INK}`,
          }}
        />
      ))}
      <div
        style={{
          position: "absolute",
          left: -w / 2,
          top: -h - 90,
          width: w,
          height: h,
          borderRadius: "50%",
          background: "#fff",
          border: `4px solid ${INK}`,
          boxShadow: "0 8px 0 rgba(0,0,0,0.18)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        {children}
      </div>
    </div>
  );
};

/** floating pill badge (location / date / name) — always an overlay on the full-screen scene */
export const Pill: React.FC<{
  from: number;
  to: number;
  bg: string;
  color?: string;
  icon?: React.ReactNode;
  text: string;
  style: React.CSSProperties;
  size?: number;
}> = ({ from, to, bg, color = INK, icon, text, style, size = 38 }) => {
  const k = usePop(from, to);
  if (k <= 0.001) return null;
  return (
    <div
      style={{
        position: "absolute",
        display: "flex",
        alignItems: "center",
        gap: 14,
        background: bg,
        color,
        border: `3.5px solid ${INK}`,
        borderRadius: 999,
        padding: "10px 28px 10px 18px",
        fontFamily: FONT,
        fontWeight: 700,
        fontSize: size,
        boxShadow: "0 6px 0 rgba(0,0,0,0.22)",
        transform: `translateY(${(1 - k) * -40}px) scale(${0.6 + 0.4 * k})`,
        opacity: Math.min(1, k * 2),
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {icon}
      {text}
    </div>
  );
};

/** Bottom caption: only rendered when narration-only (no bubble / card on screen) */
export const Captions: React.FC = () => {
  const t = useT();
  const c = CHUNKS.find((ch) => t >= ch.from && t < ch.to);
  if (!c) return null;
  const k = ramp(t, c.from, c.from + 0.18) * (1 - ramp(t, c.to - 0.08, c.to));
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 62, display: "flex", justifyContent: "center", pointerEvents: "none" }}>
      <div
        style={{
          transform: `translateY(${(1 - k) * 26}px)`,
          opacity: k,
          background: "rgba(12,16,28,0.72)",
          borderRadius: 26,
          padding: "10px 44px 14px",
          fontFamily: FONT,
          fontWeight: 700,
          fontSize: 70,
          color: "#fff",
          whiteSpace: "nowrap",
          textShadow: "0 3px 0 rgba(0,0,0,0.5)",
        }}
      >
        {c.words.map((w, i) => (
          <span key={i} style={{ color: w.hl ? "#FFD23F" : "#fff" }}>
            {w.w}
            {i < c.words.length - 1 ? " " : ""}
          </span>
        ))}
      </div>
    </div>
  );
};

/** white info card: icon + label */
export const InfoCard: React.FC<{
  icon: React.ReactNode;
  label: string;
  sub?: string;
  k: number;
  w?: number;
  h?: number;
  bg?: string;
  size?: number;
}> = ({ icon, label, sub, k, w = 400, h = 270, bg = "#fff", size = 46 }) => (
  <div
    style={{
      width: w,
      height: h,
      background: bg,
      border: `4px solid ${INK}`,
      borderRadius: 36,
      boxShadow: "0 10px 0 rgba(0,0,0,0.3)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      transform: `scale(${k})`,
      opacity: Math.min(1, k * 2),
      fontFamily: FONT,
      color: INK,
      textAlign: "center",
      flexShrink: 0,
    }}
  >
    {icon}
    <div style={{ fontWeight: 700, fontSize: size, lineHeight: 1.15 }}>{label}</div>
    {sub && <div style={{ fontWeight: 600, fontSize: size * 0.6, color: "#475569" }}>{sub}</div>}
  </div>
);

export { fade };
