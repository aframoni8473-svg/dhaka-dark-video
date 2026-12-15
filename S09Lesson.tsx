import React from "react";
import { Img, staticFile } from "remotion";
import { C, FONT, INK } from "../theme";
import { ramp, useT, usePop } from "../hooks";
import { InfoCard } from "../components/UI";
import { CheckIcon, CloudIcon, CrossIcon, SunIcon, WeatherOfficeIcon } from "../components/Icons";

export const S09Lesson: React.FC = () => {
  const t = useT();
  const head = usePop(102.7, 109.2);
  const l = usePop(103.4, 109.2), r = usePop(106.4, 109.2);
  const x = usePop(105.2, 109.2), ok = usePop(107.6, 109.2);
  const q = usePop(109.44);
  const sun = ramp(t, 110.9, 111.6);
  return (
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, #1F4E5F 0%, #0B1D27 78%)" }}>
      <div style={{ position: "absolute", left: 960, top: 90, transform: `translateX(-50%) scale(${head})`, background: C.gold, border: `5px solid ${INK}`, borderRadius: 999, padding: "10px 70px", fontFamily: FONT, fontWeight: 700, fontSize: 84, color: INK, boxShadow: "0 8px 0 rgba(0,0,0,0.3)" }}>মনে রাখবেন</div>
      <div style={{ position: "absolute", left: 300, top: 290 }}>
        <InfoCard k={l} w={580} h={470} bg="#FEE2E2" label="Facebook-এর মন্তব্য" size={54}
          icon={<Img src={staticFile("img/fb.png")} style={{ width: 170, height: 170, borderRadius: "50%" }} />} />
        <div style={{ position: "absolute", right: -30, top: -34, transform: `scale(${x})` }}><CrossIcon size={120} /></div>
      </div>
      <div style={{ position: "absolute", left: 1040, top: 290 }}>
        <InfoCard k={r} w={580} h={470} bg="#DCFCE7" label="আবহাওয়া অফিসের খবর" size={54} icon={<WeatherOfficeIcon size={190} />} />
        <div style={{ position: "absolute", right: -30, top: -34, transform: `scale(${ok})` }}><CheckIcon size={120} /></div>
      </div>
      {q > 0 && (
        <div style={{ position: "absolute", inset: 0, background: "rgba(5,12,18,0.82)", opacity: Math.min(1, q) }}>
          <div style={{ position: "absolute", left: 960, top: 540, transform: `translate(-50%,-50%) scale(${q})`, width: 1380, background: "#fff", border: `5px solid ${INK}`, borderRadius: 52, padding: "40px 60px", textAlign: "center", boxShadow: "0 14px 0 rgba(0,0,0,0.35)" }}>
            <div style={{ position: "relative", height: 190, display: "flex", justifyContent: "center" }}>
              <div style={{ position: "absolute", opacity: 1 - sun }}><CloudIcon size={190} bolt color="#6B7280" /></div>
              <div style={{ position: "absolute", opacity: sun, transform: `scale(${0.7 + 0.3 * sun})` }}><SunIcon size={190} /></div>
            </div>
            <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 84, color: INK, lineHeight: 1.25, marginTop: 10 }}>
              তাহলে মেঘ খেয়ে আর <span style={{ color: "#DC2626" }}>অশুভ সংকেত</span> মনে হবে না।
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
