import React from "react";
import { interpolateColors } from "remotion";
import { C, FONT, INK } from "../theme";
import { lerp, noise, ramp, useT, usePop } from "../hooks";
import { ClockIcon, MoonIcon, QuestionIcon, Skyline, SunIcon } from "../components/Icons";

const mix = (k: number, a: string, b: string) => interpolateColors(k, [0, 1], [a, b]);

export const S01Intro: React.FC = () => {
  const t = useT();
  const k = ramp(t, 1.0, 3.0); // day -> night
  const cl = ramp(t, 3.1, 5.6); // clouds descend
  const hook = usePop(0.26, 2.9);
  const q = usePop(3.12);
  const sunY = lerp(230, 640, k);
  const pulse = 1 + Math.sin(t * 6) * 0.06;
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: `linear-gradient(${mix(k, "#6EC1F2", "#0A1630")}, ${mix(k, "#CDEBFF", "#26365E")})` }}>
      {Array.from({ length: 40 }).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: (i * 211) % 1920, top: (i * 97) % 520, width: 6, height: 6, borderRadius: "50%", background: "#fff", opacity: k * (0.4 + 0.6 * Math.abs(noise(t * 2 + i))) }} />
      ))}
      <div style={{ position: "absolute", left: 220, top: sunY, opacity: 1 - k, transform: "translate(-50%,-50%)" }}>
        <SunIcon size={240} />
      </div>
      <div style={{ position: "absolute", left: 1580, top: 200, opacity: k, transform: `translate(-50%,-50%) scale(${0.6 + 0.4 * k})` }}>
        <MoonIcon size={220} />
      </div>
      <div style={{ position: "absolute", left: 0, top: 780 }}>
        <Skyline fill={mix(k, "#7C93A8", "#0B1020")} lit={k} />
      </div>
      {/* clouds coming down over the city */}
      <svg width="1920" height="1080" style={{ position: "absolute", inset: 0 }}>
        <g transform={`translate(0 ${-520 + cl * 560})`}>
          {Array.from({ length: 12 }).map((_, i) => (
            <circle key={i} cx={i * 170 - 40} cy={140 + ((i * 53) % 70)} r={190 + ((i * 29) % 50)} fill={mix(cl, "#566274", "#2B3340")} />
          ))}
          {Array.from({ length: 12 }).map((_, i) => (
            <circle key={`x${i}`} cx={i * 170 + 40} cy={60 + ((i * 41) % 50)} r={160 + ((i * 17) % 40)} fill={mix(cl, "#6B778A", "#3A4454")} opacity={0.95} />
          ))}
        </g>
      </svg>
      {/* hook card */}
      <div style={{ position: "absolute", left: 960, top: 470, transform: `translate(-50%,-50%) scale(${hook})`, opacity: hook > 0 ? 1 : 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 36, background: "#fff", border: `5px solid ${INK}`, borderRadius: 48, padding: "34px 64px", boxShadow: "0 12px 0 rgba(0,0,0,0.3)" }}>
          <ClockIcon size={170} hour={0} minute={0} />
          <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 120, color: INK, lineHeight: 1.15 }}>
            দুপুর অথচ <span style={{ color: "#4F46E5" }}>আকাশে রাত।</span>
          </div>
        </div>
      </div>
      {/* question card */}
      {q > 0 && (
        <div style={{ position: "absolute", left: 960, top: 470, transform: `translate(-50%,-50%) scale(${q})` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 40, background: "#fff", border: `5px solid ${INK}`, borderRadius: 48, padding: "34px 64px", boxShadow: "0 12px 0 rgba(0,0,0,0.3)", maxWidth: 1560 }}>
            <div style={{ transform: `scale(${pulse})` }}><QuestionIcon size={190} color={C.gold} /></div>
            <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 92, color: INK, lineHeight: 1.2 }}>
              ঢাকার মাথার উপর গতকাল আসলে <span style={{ color: "#DC2626" }}>কী নেমে এসেছিল?</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
