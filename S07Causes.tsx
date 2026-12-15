import React from "react";
import { C, FONT, INK } from "../theme";
import { ramp, useT, usePop } from "../hooks";
import { InfoCard } from "../components/UI";
import { ArrowRight, CheckIcon, CloudIcon, DustIcon, EqualsIcon, FogIcon, LowPressureIcon, MoonIcon, PlusIcon } from "../components/Icons";

const Op: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => {
  const k = usePop(at);
  return <div style={{ width: 90, display: "flex", justifyContent: "center", transform: `scale(${k})` }}>{children}</div>;
};

const Row: React.FC<{ n: string; y: number; at: number; done: number; children: React.ReactNode }> = ({ n, y, at, done, children }) => {
  const k = usePop(at);
  const d = usePop(done);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, height: 300, display: "flex", alignItems: "center", justifyContent: "center", gap: 24 }}>
      <div style={{ position: "absolute", left: 70, width: 96, height: 96, borderRadius: "50%", background: C.gold, border: `4px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 700, fontSize: 56, color: INK, transform: `scale(${k})` }}>{n}</div>
      {children}
      <div style={{ position: "absolute", right: 70, transform: `scale(${d})` }}><CheckIcon size={96} /></div>
    </div>
  );
};

export const S07Causes: React.FC = () => {
  const t = useT();
  const kBar = ramp(t, 89.3, 90.8);
  const kA = usePop(73.3), kB = usePop(74.2), kR = usePop(76.4);
  const kC = usePop(79.4), kD = usePop(82.0);
  const kE = usePop(85.5), kF = usePop(86.8), kG = usePop(88.9);
  const tag = usePop(90.1);
  return (
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, #1E3A5F 0%, #0B1628 75%)" }}>
      <Row n="১" y={40} at={73.1} done={77.6}>
        <InfoCard k={kA} icon={<CloudIcon size={120} bolt color="#9CA3AF" />} label="বজ্রমেঘ" sub="ওপরে" w={380} h={260} />
        <Op at={74.0}><PlusIcon /></Op>
        <InfoCard k={kB} icon={<FogIcon size={120} />} label="ঘন কুয়াশা" sub="নিচে" w={380} h={260} />
        <Op at={75.7}><EqualsIcon /></Op>
        <InfoCard k={kR} icon={<MoonIcon size={120} />} label="রাতের মতো দুপুর" w={440} h={260} bg="#FEF3C7" size={42} />
      </Row>
      <Row n="২" y={390} at={79.2} done={84.2}>
        <InfoCard k={kC} icon={<LowPressureIcon size={120} />} label="পশ্চিমা লঘুচাপ" w={420} h={260} />
        <Op at={81.5}><ArrowRight /></Op>
        <InfoCard k={kD} icon={<CloudIcon size={120} rain color="#CBD5E1" />} label="মেঘ ও বৃষ্টি" sub="শীতের মধ্যেও" w={420} h={260} />
      </Row>
      <Row n="৩" y={730} at={85.2} done={90.6}>
        <InfoCard k={kE} icon={<DustIcon size={120} />} label="ঢাকার ধুলাবালি" w={360} h={260} size={42} />
        <Op at={86.5}><PlusIcon /></Op>
        <InfoCard k={kF} icon={<FogIcon size={120} />} label="কুয়াশা" w={320} h={260} />
        <Op at={88.5}><ArrowRight /></Op>
        <div style={{ position: "relative" }}>
          <InfoCard k={kG} icon={<MoonIcon size={90} />} label="আরও ভারী অন্ধকার" w={460} h={260} bg="#FEF3C7" size={40} />
          {kG > 0.5 && (
            <div style={{ position: "absolute", left: 40, right: 40, bottom: 26, height: 22, borderRadius: 11, background: "#E5E7EB", border: `3px solid ${INK}`, overflow: "hidden" }}>
              <div style={{ width: `${(0.35 + 0.65 * kBar) * 100}%`, height: "100%", background: "linear-gradient(90deg,#6366F1,#0F172A)" }} />
            </div>
          )}
          <div style={{ position: "absolute", right: -30, top: -26, transform: `rotate(8deg) scale(${tag})`, background: C.gold, border: `4px solid ${INK}`, borderRadius: 14, padding: "4px 20px", fontFamily: FONT, fontWeight: 700, fontSize: 38, color: INK }}>জানা যায়</div>
        </div>
      </Row>
    </div>
  );
};
