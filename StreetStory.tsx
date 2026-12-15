import React from "react";
import { C, FONT, INK } from "../theme";
import { fade, keys, lerp, ramp, useT, usePop } from "../hooks";
import { speaking } from "../timeline";
import { Karim, Mitu, blinkAt, mouthAt, Expr } from "../components/Characters";
import { Atmosphere, Street, StallFront, World } from "../components/Street";
import { Pill, SpeechBubble, ThoughtBubble } from "../components/UI";
import {
  CalendarIcon, ClockIcon, CloudIcon, CurtainIcon, ExclaimIcon, FogIcon, PinIcon, WarnIcon, WeatherOfficeIcon,
} from "../components/Icons";

const pick = <T,>(t: number, list: [number, T][]): T => {
  let v = list[0][1];
  for (const [a, x] of list) if (t >= a) v = x;
  return v;
};

const KARIM_EXPR: [number, Expr][] = [[0, "calm"], [16.6, "surprised"], [25, "surprised"], [31.3, "worried"], [37, "worried"], [52, "think"], [56, "surprised"], [70.5, "think"], [91.7, "surprised"], [96.3, "laugh"], [102.2, "happy"]];
const MITU_EXPR: [number, Expr][] = [[0, "calm"], [16.6, "excited"], [31, "surprised"], [37, "worried"], [46.4, "stern"], [52, "think"], [72.5, "happy"], [96.3, "laugh"], [102.2, "happy"]];

const PostCard: React.FC<{ at: number; to: number; y: number; text: string; warn?: boolean; rot: number }> = ({ at, to, y, text, warn, rot }) => {
  const k = usePop(at, to);
  if (k <= 0.001) return null;
  return (
    <div
      style={{
        position: "absolute", left: 1010, top: y, width: 640, display: "flex", alignItems: "center", gap: 22,
        background: "#fff", border: `4px solid ${INK}`, borderRadius: 30, padding: "16px 28px",
        boxShadow: "0 8px 0 rgba(0,0,0,0.25)", fontFamily: FONT, fontWeight: 700, fontSize: 52, color: INK,
        transform: `scale(${k}) rotate(${rot}deg)`, transformOrigin: "20% 100%",
      }}
    >
      <Img src="img/fb.png" size={70} />
      <div style={{ flex: 1 }}>{text}</div>
      {warn ? <WarnIcon size={64} /> : <ExclaimIcon size={64} />}
    </div>
  );
};

import { Img as RImg, staticFile } from "remotion";
const Img: React.FC<{ src: string; size: number }> = ({ src, size }) => (
  <RImg src={staticFile(src)} style={{ width: size, height: size, borderRadius: "50%", objectFit: "cover" }} />
);

const BadgeAt: React.FC<{ x: number; y: number; from: number; to: number; bg: string; text: string }> = ({ x, y, from, to, bg, text }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: "translateX(-50%)" }}>
    <Pill from={from} to={to} bg={bg} text={text} style={{ position: "relative" }} size={40} />
  </div>
);

export const StreetStory: React.FC = () => {
  const t = useT();
  const absF = Math.round(t * 30);

  const shutterY = keys(t, [[0, 330], [46.5, 330], [50.4, 492], [52.5, 470], [92, 470], [95.5, 330]]);
  const shake =
    (t > 41.6 && t < 46.4 ? 5 : 0) +
    ([[57.6, 57.8], [58.35, 58.5], [59.9, 60.1]].some(([a, b]) => t > a && t < b) ? 9 : 0) +
    (t > 96.4 && t < 99 ? 3 : 0);

  const stand = ramp(t, 24.0, 24.9);
  const mLeg = lerp(70, 135, stand);
  const mTop = 880 - (385 + mLeg) * 1.1 + Math.sin(t * 2.1) * 3;
  const kTop = 880 - 485 * 1.15 + Math.sin(t * 2 + 1) * 3;

  const mArmR = keys(t, [[0, -10], [19.5, -12], [23.5, -165], [31, -165], [32.5, -120], [37, -120], [39, -35], [52, -35], [53, -110], [72, -110], [74, -30], [95, -30], [96, -60], [102, -60]]);
  const mArmL = keys(t, [[0, 8], [46.2, 8], [47.2, 108], [51.8, 108], [53, 8], [100, 8]]);
  const kArmR = keys(t, [[0, -12], [46.3, -12], [47, -165], [50.4, -165], [51.6, -12]]);
  const pour = t < 46 ? Math.max(0, Math.sin(t * 1.3)) * (t < 16.6 ? 1 : 0.35) : 0;

  const kTrem = t > 31.3 && t < 37 ? 1.3 : t > 96.3 && t < 102 ? 2.2 : t > 16.8 && t < 19 ? 0.8 : 0;
  const mTrem = t > 41.5 && t < 46.4 ? 1.2 : t > 25.4 && t < 30.5 ? 0.7 : t > 96.3 && t < 102 ? 1.8 : 0;

  const ex1 = usePop(50.7, 52.2);
  const dArrow = ramp(t, 69.5, 70);
  const clockK = usePop(16.9, 24.5);
  const handT = Math.max(0, t - 16.9);

  return (
    <>
      <World shake={shake}>
        <Street shutterY={shutterY} />
        {/* Karim (behind counter) */}
        <div style={{ position: "absolute", left: 430 - 150 * 1.15, top: kTop, transform: "scale(1.15)", transformOrigin: "0 0" }}>
          <Karim
            expr={pick(t, KARIM_EXPR)}
            mouth={mouthAt(absF, speaking("karim", t))}
            blink={blinkAt(absF, 1)}
            tremble={kTrem}
            armL={62}
            armR={kArmR}
            legLen={100}
            sweat={t > 31.3 && t < 52}
            lookY={t > 17 && t < 36 ? -3 : 0}
          />
        </div>
        <StallFront pour={pour} />
        {/* Mitu */}
        <div style={{ position: "absolute", left: 1270 - 165, top: mTop, transform: "scale(1.1)", transformOrigin: "0 0" }}>
          <Mitu
            expr={pick(t, MITU_EXPR)}
            mouth={mouthAt(absF, speaking("mitu", t))}
            blink={blinkAt(absF, 3)}
            tremble={mTrem}
            armL={mArmL}
            armR={mArmR}
            legLen={mLeg}
            lookY={t > 20.5 && t < 31 ? -4 : 0}
            sweat={t > 41.5 && t < 46.4}
          />
        </div>

        {stand < 1 && (
          <div style={{ position: "absolute", left: 1060, top: 800, width: 420, height: 26, borderRadius: 8, background: "#7A4F31", border: `3px solid ${INK}`, opacity: 1 - stand }} />
        )}

        {/* name badges (pill overlays) */}
        <BadgeAt x={430} y={366} from={12.6} to={15.8} bg="#BEE3F8" text="করিম চাচা" />
        <BadgeAt x={1270} y={346} from={20.8} to={24.6} bg="#FDE68A" text="মিতু" />

        {/* dialogue callouts */}
        <SpeechBubble from={25.42} to={30.9} x={1270} y={385} text="চাচা দেখেন, দেখেন। এই video দিলে কেউ বিশ্বাসই করবে না এটা দুপুর।" />
        <SpeechBubble from={31.32} to={34.5} x={545} y={470} tail="left" text="আমার এত বয়সে এমন দুপুর কমই দেখছি মা।" maxWidth={600} />
        <SpeechBubble from={34.6} to={36.86} x={545} y={470} tail="left" text="লক্ষণ ভালো ঠেকতেছে না।" maxWidth={600} />
        <SpeechBubble from={52.0} to={56.2} x={1270} y={385} text="দাঁড়ান চাচা, আগে আবহাওয়া অফিস কী বলছে সেটা দেখি।" />
        <SpeechBubble from={96.38} to={99.4} x={545} y={470} tail="left" text="ওমা, তাইলে এই ব্যাপার।" maxWidth={600} />
        <SpeechBubble from={99.7} to={102.5} x={545} y={470} tail="left" text="আমি তো দোকানই বন্ধ কইরা দিতেছিলাম।" maxWidth={600} />

        {/* social posts floating out of the phone */}
        <PostCard at={41.54} to={46.38} y={110} text="ভয়ঙ্কর ঝড় আসছে" warn rot={-2} />
        <PostCard at={43.6} to={46.38} y={250} text="এটা অশুভ সংকেত" rot={2} />

        {/* stop! mark above Karim */}
        {ex1 > 0 && (
          <div style={{ position: "absolute", left: 430 - 55, top: 330, transform: `scale(${ex1})` }}>
            <ExclaimIcon size={110} />
          </div>
        )}

        {/* Mitu thinks: weather office -> curtain -> ! -> fog */}
        <ThoughtBubble from={56.48} to={61.2} x={1250} y={365} w={380} h={250}>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <WeatherOfficeIcon size={130} />
            <CloudIcon size={130} bolt />
          </div>
        </ThoughtBubble>
        <ThoughtBubble from={61.26} to={67.1} x={1250} y={365} w={380} h={250}>
          <CurtainIcon size={190} close={ramp(t, 61.8, 64.6)} />
        </ThoughtBubble>
        <ThoughtBubble from={67.2} to={69.4} x={1250} y={365} w={380} h={250}>
          <ExclaimIcon size={150} />
        </ThoughtBubble>
        <ThoughtBubble from={69.5} to={72.7} x={1250} y={365} w={380} h={250}>
          <FogIcon size={170} />
        </ThoughtBubble>
        {dArrow > 0 && t < 72.8 && (
          <svg width="120" height="150" viewBox="0 0 100 130" style={{ position: "absolute", left: 1210, top: 820 + Math.sin(t * 10) * 12, opacity: dArrow }}>
            <path d="M32 4 h36 v52 h24 l-42 60 l-42 -60 h24 z" fill={C.gold} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
          </svg>
        )}
        <Atmosphere />
      </World>

      {/* screen-space floating overlays (on top of full-screen scene) */}
      <Pill from={7.2} to={12.2} bg="#FFF3C4" icon={<CalendarIcon size={54} />} text="রোববার, 13 ডিসেম্বর" style={{ left: 50, top: 46 }} />
      <Pill from={7.7} to={12.7} bg="#DCFCE7" icon={<PinIcon size={50} />} text="কারওয়ান বাজার" style={{ left: 50, top: 134 }} />
      {clockK > 0.01 && (
        <div style={{ position: "absolute", right: 56, top: 46, transform: `scale(${clockK})`, background: "#fff", borderRadius: "50%", border: `4px solid ${INK}`, padding: 6, boxShadow: "0 6px 0 rgba(0,0,0,0.25)" }}>
          <ClockIcon size={120} hour={handT * 6} minute={handT * 72} />
        </div>
      )}
    </>
  );
};
