import React from "react";
import { interpolateColors } from "remotion";
import { FONT, INK } from "../theme";
import { camAt, world } from "../timeline";
import { noise, ramp, useT } from "../hooks";
import { Extra } from "./Characters";

const mix = (k: number, a: string, b: string) => interpolateColors(k, [0, 1], [a, b]);

/* ---------- camera + shake wrapper (everything inside is world space 1920x1080) ---------- */
export const World: React.FC<{ children: React.ReactNode; shake?: number }> = ({ children, shake = 0 }) => {
  const t = useT();
  const { cx, cy, s } = camAt(t);
  const w = world(t);
  const sx = shake ? noise(t * 40) * shake : 0;
  const sy = shake ? noise(t * 33 + 5) * shake : 0;
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#222" }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 1920,
          height: 1080,
          transformOrigin: "0 0",
          transform: `translate(${960 + sx}px, ${540 + sy}px) scale(${s}) translate(${-cx}px, ${-cy}px)`,
          filter: `brightness(${1 - w.dark * 0.12})`,
        }}
      >
        {children}
      </div>
    </div>
  );
};

/* ---------- vehicles ---------- */
const CARS: { at: number; dur: number; dir: 1 | -1; color: string }[] = [
  { at: 8, dur: 8, dir: 1, color: "#E63946" },
  { at: 12.5, dur: 8, dir: -1, color: "#457B9D" },
  { at: 16.8, dur: 6, dir: 1, color: "#E63946" },
  { at: 20, dur: 7, dir: -1, color: "#2A9D8F" },
  { at: 27, dur: 6.5, dir: 1, color: "#F4A261" },
  { at: 34, dur: 7, dir: -1, color: "#6C757D" },
  { at: 40, dur: 6.5, dir: 1, color: "#E9C46A" },
  { at: 47, dur: 7, dir: -1, color: "#457B9D" },
  { at: 55, dur: 6.5, dir: 1, color: "#E63946" },
  { at: 63, dur: 7, dir: -1, color: "#2A9D8F" },
  { at: 69.5, dur: 6.5, dir: 1, color: "#F4A261" },
  { at: 92, dur: 7, dir: 1, color: "#457B9D" },
  { at: 96.5, dur: 7, dir: -1, color: "#E63946" },
];

const Car: React.FC<{ x: number; dir: 1 | -1; color: string; glow: number }> = ({ x, dir, color, glow }) => (
  <g transform={`translate(${x} 950) scale(${dir} 1)`}>
    <defs>
      <linearGradient id="cone" x1="0" x2="1">
        <stop offset="0" stopColor="#FFF6C2" stopOpacity="0.85" />
        <stop offset="1" stopColor="#FFF6C2" stopOpacity="0" />
      </linearGradient>
    </defs>
    <polygon points="292,62 860,-10 860,150" fill="url(#cone)" opacity={glow} />
    <ellipse cx="150" cy="112" rx="150" ry="10" fill="#000" opacity="0.2" />
    <path d="M6 96 v-28 q0 -12 12 -14 l50 -8 l36 -34 q8 -8 18 -8 h72 q12 0 20 8 l28 32 l40 8 q12 2 12 14 v30 q0 8 -8 8 H14 q-8 0 -8 -8 z" fill={color} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
    <path d="M96 56 l28 -26 h66 l24 26 z" fill="#CDE8F6" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
    <line x1="158" y1="30" x2="158" y2="56" stroke={INK} strokeWidth="3" />
    {[70, 238].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy="104" r="26" fill="#2B2B2B" stroke={INK} strokeWidth="3" />
        <circle cx={cx} cy="104" r="11" fill="#CBD5E1" />
      </g>
    ))}
    <circle cx="290" cy="70" r="10" fill={glow > 0.2 ? "#FFF6C2" : "#E5E7EB"} stroke={INK} strokeWidth="3" />
    <circle cx="290" cy="70" r={10 + 22 * glow} fill="#FFF3A8" opacity={0.35 * glow} />
    <rect x="6" y="64" width="8" height="14" rx="3" fill="#EF4444" stroke={INK} strokeWidth="2" />
  </g>
);

/* ---------- background (sky, skyline, pavement, stall back, bench, road, cars) ---------- */
const BUILD = Array.from({ length: 24 }).map((_, i) => ({
  x: -520 + i * 130,
  w: 100 + ((i * 37) % 50),
  h: 130 + ((i * 71) % 190),
}));

export const Street: React.FC<{ shutterY: number; showClock?: boolean }> = ({ shutterY }) => {
  const t = useT();
  const { dark, cloud } = world(t);
  const lights = ramp(dark, 0.5, 0.8);
  const skyTop = mix(dark, "#BBD6E8", "#232F3D");
  const skyLow = mix(dark, "#EAF2F5", "#55657A");
  const bld = mix(dark, "#A9BCCB", "#1C2631");
  const bld2 = mix(dark, "#BFCFDB", "#2A3644");
  const pave = mix(dark, "#D9D1C3", "#4A4947");
  const road = mix(dark, "#7B8088", "#2B2D31");
  const wood = mix(dark, "#A06A42", "#5C3D27");
  const wall = mix(dark, "#EBD9B8", "#6B6250");
  const cloudA = mix(dark, "#E7ECF1", "#39424F");
  const cloudB = mix(dark, "#CBD5DF", "#272F3A");
  const flash = [[57.6, 57.78], [58.35, 58.5], [59.9, 60.12]].some(([a, b]) => t >= a && t <= b) ? 1 : 0;

  return (
    <svg width={2920} height={1080} viewBox="-500 0 2920 1080" style={{ position: "absolute", left: -500, top: 0 }}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={skyTop} />
          <stop offset="1" stopColor={skyLow} />
        </linearGradient>
        <radialGradient id="lampg">
          <stop offset="0" stopColor="#FFE9A8" stopOpacity="0.9" />
          <stop offset="1" stopColor="#FFE9A8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="-500" y="0" width="2920" height="700" fill="url(#sky)" />
      <circle cx="1560" cy="220" r="130" fill="#FFF4C2" opacity={(1 - dark) * 0.45} />
      <circle cx="1560" cy="220" r="64" fill="#FFF9DD" opacity={(1 - dark) * 0.9} />
      {/* dark thunder clouds (come down with `cloud`) */}
      <g transform={`translate(0 ${-390 + cloud * 340})`}>
        {Array.from({ length: 16 }).map((_, i) => (
          <circle key={`b${i}`} cx={-500 + i * 190} cy={150 + ((i * 53) % 70)} r={190 + ((i * 29) % 50)} fill={cloudB} />
        ))}
        {Array.from({ length: 16 }).map((_, i) => (
          <circle key={`a${i}`} cx={-400 + i * 190} cy={90 + ((i * 41) % 60)} r={170 + ((i * 17) % 50)} fill={cloudA} opacity={0.9} />
        ))}
      </g>
      {flash > 0 && <polygon points="1500,300 1450,430 1500,430 1440,580 1560,400 1505,400 1550,300" fill="#FFF36B" stroke="#FFFFFF" strokeWidth="4" />}
      {/* skyline */}
      {BUILD.map((b, i) => (
        <g key={i}>
          <rect x={b.x + 60} y={640 - b.h - 50} width={b.w} height={b.h + 50} fill={bld2} />
          <rect x={b.x} y={650 - b.h} width={b.w} height={b.h} fill={bld} />
          {lights > 0 &&
            Array.from({ length: Math.floor(b.h / 46) }).map((_, r) => (
              <rect key={r} x={b.x + 18 + ((r + i) % 2) * 34} y={668 - b.h + r * 46} width="16" height="20" fill="#FFE08A" opacity={lights * ((r + i) % 3 === 0 ? 0.25 : 0.85)} />
            ))}
        </g>
      ))}
      {/* pedestrians far away */}
      {[
        { sp: 46, off: 200, shirt: "#E76F51", pants: "#264653" },
        { sp: -38, off: 2500, shirt: "#8AB17D", pants: "#3D405B" },
        { sp: 30, off: 1200, shirt: "#E9C46A", pants: "#5C4033" },
      ].map((p, i) => {
        const x = ((p.off + t * p.sp) % 2800 + 2800) % 2800 - 400;
        return (
          <g key={i} transform={`translate(${x} ${612})`}>
            <foreignObject x="0" y="0" width="60" height="110" style={{ overflow: "visible" }}>
              <Extra shirt={p.shirt} pants={p.pants} walk={t * 6 + i} scale={0.42} umbrella={t > 92.5 && t < 103 && i !== 1} />
            </foreignObject>
          </g>
        );
      })}
      {/* pavement + road */}
      <rect x="-500" y="650" width="2920" height="290" fill={pave} />
      <rect x="-500" y="650" width="2920" height="10" fill="#000" opacity="0.15" />
      <rect x="-500" y="930" width="2920" height="16" fill={mix(dark, "#B8B0A2", "#3A3937")} stroke={INK} strokeWidth="2" />
      <rect x="-500" y="946" width="2920" height="140" fill={road} />
      {Array.from({ length: 14 }).map((_, i) => (
        <rect key={i} x={-500 + i * 230} y="1025" width="120" height="10" rx="4" fill="#F5F5DC" opacity="0.8" />
      ))}
      {/* tea stall: back wall, shelves, shutter, posts, awning */}
      <rect x="100" y="320" width="660" height="560" fill={wall} stroke={INK} strokeWidth="3" />
      {[430, 520].map((y) => (
        <rect key={y} x="560" y={y} width="180" height="12" fill={wood} stroke={INK} strokeWidth="2" />
      ))}
      {[[580, 390], [630, 392], [680, 388], [590, 480], [640, 482], [700, 478]].map(([x, y], i) => (
        <g key={i}>
          <rect x={x} y={y} width="34" height="42" rx="6" fill="#DDEFF7" stroke={INK} strokeWidth="2.5" />
          <rect x={x - 2} y={y - 6} width="38" height="8" rx="3" fill="#E76F51" stroke={INK} strokeWidth="2" />
        </g>
      ))}
      <rect x="130" y="470" width="170" height="12" fill={wood} stroke={INK} strokeWidth="2" />
      {[150, 190, 230, 268].map((x, i) => <circle key={x} cx={x} cy={452 + (i % 2) * 2} r="18" fill="#F6D58A" stroke={INK} strokeWidth="2.5" />)}
      {/* rolling shutter (ঝাঁপ) */}
      <rect x="130" y="320" width="600" height={Math.max(0, shutterY - 320)} fill={mix(dark, "#8DA9B8", "#3B4B55")} stroke={INK} strokeWidth="3" />
      {Array.from({ length: Math.max(0, Math.floor((shutterY - 320) / 22)) }).map((_, i) => (
        <line key={i} x1="130" x2="730" y1={340 + i * 22} y2={340 + i * 22} stroke={INK} strokeWidth="1.5" opacity="0.35" />
      ))}
      <rect x="130" y={shutterY - 8} width="600" height="16" rx="6" fill="#5B6B75" stroke={INK} strokeWidth="3" />
      <rect x="84" y="320" width="22" height="560" fill={wood} stroke={INK} strokeWidth="3" />
      <rect x="756" y="320" width="22" height="560" fill={wood} stroke={INK} strokeWidth="3" />
      {Array.from({ length: 10 }).map((_, i) => (
        <polygon
          key={i}
          points={`${70 + i * 74},230 ${144 + i * 74},230 ${144 + i * 74 + 6},322 ${70 + i * 74 - 6},322`}
          fill={i % 2 ? "#FFFFFF" : "#D62828"}
          stroke={INK}
          strokeWidth="3"
        />
      ))}
      <rect x="56" y="218" width="748" height="18" rx="8" fill={mix(dark, "#8B5E3C", "#4A3220")} stroke={INK} strokeWidth="3" />
      <rect x="150" y="336" width="150" height="76" rx="14" fill="#FFE9A8" stroke={INK} strokeWidth="3.5" />
      <text x="225" y="394" textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize="64" fill={INK}>চা</text>
      <line x1="170" y1="322" x2="170" y2="336" stroke={INK} strokeWidth="3" />
      <line x1="280" y1="322" x2="280" y2="336" stroke={INK} strokeWidth="3" />
      {/* bulb glow inside stall */}
      <circle cx="440" cy="340" r="14" fill="#FFF3A8" stroke={INK} strokeWidth="2.5" />
      <circle cx="440" cy="340" r="260" fill="url(#lampg)" opacity={lights * 0.7} />
      {/* bench */}
      <rect x="1060" y="690" width="420" height="82" rx="8" fill={wood} stroke={INK} strokeWidth="3" />
      {[1, 2].map((i) => <line key={i} x1="1060" x2="1480" y1={690 + i * 27} y2={690 + i * 27} stroke={INK} strokeWidth="2" opacity="0.5" />)}
      <rect x="1060" y="800" width="420" height="26" rx="8" fill={wood} stroke={INK} strokeWidth="3" />
      <rect x="1086" y="826" width="22" height="54" fill="#444" stroke={INK} strokeWidth="3" />
      <rect x="1432" y="826" width="22" height="54" fill="#444" stroke={INK} strokeWidth="3" />
      {/* lamp post */}
      <rect x="936" y="330" width="16" height="550" fill="#3C4650" stroke={INK} strokeWidth="3" />
      <path d="M900 330 h88 l-10 -34 h-68 z" fill="#3C4650" stroke={INK} strokeWidth="3" />
      <ellipse cx="944" cy="336" rx="34" ry="9" fill={lights > 0.3 ? "#FFF3A8" : "#CBD5E1"} stroke={INK} strokeWidth="2.5" />
      <circle cx="944" cy="350" r="330" fill="url(#lampg)" opacity={lights * 0.65} />
      {/* cars on the road */}
      {CARS.map((c, i) => {
        const p = (t - c.at) / c.dur;
        if (p < 0 || p > 1) return null;
        const x = c.dir > 0 ? -400 + p * 2900 : 2500 - p * 2900;
        return <Car key={i} x={x} dir={c.dir} color={c.color} glow={lights} />;
      })}
      {flash > 0 && <rect x="-500" y="0" width="2920" height="1080" fill="#fff" opacity="0.55" />}
    </svg>
  );
};

/* ---------- stall front: counter, kettle, steam (drawn in front of Karim) ---------- */
export const StallFront: React.FC<{ pour?: number }> = ({ pour = 0 }) => {
  const t = useT();
  const { dark } = world(t);
  const wood = mix(dark, "#A06A42", "#5C3D27");
  const top = mix(dark, "#7A4A2B", "#412A1A");
  return (
    <svg width={2920} height={1080} viewBox="-500 0 2920 1080" style={{ position: "absolute", left: -500, top: 0 }}>
      <rect x="60" y="730" width="740" height="150" fill={wood} stroke={INK} strokeWidth="3.5" />
      {[1, 2, 3].map((i) => <line key={i} x1="60" x2="800" y1={730 + i * 38} y2={730 + i * 38} stroke={INK} strokeWidth="2" opacity="0.35" />)}
      <rect x="50" y="716" width="760" height="22" rx="6" fill={top} stroke={INK} strokeWidth="3.5" />
      {/* stove + kettle */}
      <rect x="200" y="690" width="120" height="28" rx="6" fill="#4B5563" stroke={INK} strokeWidth="3" />
      <g transform={`rotate(${-pour * 14} 262 690)`}>
        <path d="M222 690 q-6 -62 40 -64 q46 2 40 64 z" fill="#CBD5E1" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M222 666 q-36 -4 -40 -30 l12 -4 q6 18 28 20" fill="#CBD5E1" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <rect x="248" y="618" width="28" height="12" rx="5" fill="#94A3B8" stroke={INK} strokeWidth="3" />
      </g>
      {[0, 1, 2].map((i) => {
        const k = ((t * 0.6 + i / 3) % 1);
        return <circle key={i} cx={262 + Math.sin(k * 9 + i) * 10} cy={612 - k * 90} r={10 + k * 16} fill="#fff" opacity={(1 - k) * 0.55} />;
      })}
      {[560, 620, 690].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 690 h30 l-4 26 h-22 z`} fill="#F8FAFC" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          <rect x={x + 3} y="696" width="24" height="8" fill="#B45309" opacity="0.8" />
        </g>
      ))}
    </svg>
  );
};

/* ---------- fog + rain overlay (screen-wide, above characters) ---------- */
export const Atmosphere: React.FC = () => {
  const t = useT();
  const { dark, fog, rain } = world(t);
  const fogCol = mix(dark, "#F4F7F9", "#8E99A6");
  return (
    <svg width={2920} height={1080} viewBox="-500 0 2920 1080" style={{ position: "absolute", left: -500, top: 0, pointerEvents: "none" }}>
      <defs>
        <linearGradient id="fogv" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={fogCol} stopOpacity="0" />
          <stop offset="0.5" stopColor={fogCol} stopOpacity="1" />
          <stop offset="1" stopColor={fogCol} stopOpacity="0" />
        </linearGradient>
      </defs>
      {[[560, 200], [690, 240], [820, 260], [960, 220]].map(([y, h], i) => (
        <rect key={i} x={-500 + ((t * (12 + i * 5) * (i % 2 ? -1 : 1)) % 400)} y={y - h / 2} width="3400" height={h} fill="url(#fogv)" opacity={fog * (0.5 - i * 0.05)} />
      ))}
      <rect x="-500" y="520" width="2920" height="560" fill={fogCol} opacity={Math.max(0, fog - 0.5) * 0.45} />
      {rain > 0 &&
        Array.from({ length: 110 }).map((_, i) => {
          const x = -500 + ((i * 173) % 2920) - ((t * 260) % 40);
          const y = (((i * 97) % 1300) + t * 1100 * (0.8 + (i % 5) * 0.08)) % 1300 - 120;
          return <line key={i} x1={x} y1={y} x2={x - 18} y2={y + 70} stroke="#D9EEFF" strokeWidth="3" strokeLinecap="round" opacity={0.55 * rain} />;
        })}
    </svg>
  );
};
