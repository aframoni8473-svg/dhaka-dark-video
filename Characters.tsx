import React from "react";
import { useCurrentFrame } from "remotion";
import { C, INK, SW } from "../theme";
import { noise } from "../hooks";

export type Expr = "calm" | "happy" | "surprised" | "worried" | "laugh" | "think" | "stern" | "excited";

export type CharProps = {
  expr?: Expr;
  mouth?: 0 | 1 | 2; // 0 closed, 1 small open, 2 big open (lip-sync)
  blink?: boolean;
  tremble?: number;
  armL?: number; // viewer's left arm rotation (deg, 0 = hanging down)
  armR?: number;
  legLen?: number;
  phone?: boolean;
  lookX?: number;
  lookY?: number;
  sweat?: boolean;
};

const st = { stroke: INK, strokeWidth: SW, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

const BROW: Record<Expr, [number, number, number]> = {
  calm: [0, 0, 0],
  happy: [-6, 6, 4],
  surprised: [0, 0, 12],
  worried: [-18, 18, 2],
  laugh: [-8, 8, 6],
  think: [0, -10, 6],
  stern: [14, -14, -2],
  excited: [-5, 5, 8],
};

const Face: React.FC<{ p: CharProps; glasses?: boolean; browColor?: string; browW?: number }> = ({
  p,
  glasses,
  browColor = "#2B2B2B",
  browW = 5,
}) => {
  const { expr = "calm", mouth = 0, blink, lookX = 0, lookY = 0 } = p;
  const [la, ra, lift] = BROW[expr];
  const closedEyes = blink || expr === "happy" || expr === "laugh";
  const eyeY = 150;
  const eye = (cx: number) =>
    closedEyes ? (
      <path d={`M${cx - 10} ${eyeY + 3} q10 -13 20 0`} fill="none" {...st} strokeWidth={3.5} />
    ) : (
      <g>
        <ellipse cx={cx} cy={eyeY} rx={expr === "surprised" ? 12 : 10} ry={expr === "surprised" ? 14 : 12} fill="#fff" {...st} />
        <circle cx={cx + lookX} cy={eyeY + lookY} r={expr === "surprised" ? 4.5 : 6} fill={INK} />
        <circle cx={cx + lookX + 2} cy={eyeY + lookY - 2} r={1.8} fill="#fff" />
      </g>
    );
  const my = 192;
  let m: React.ReactNode;
  if (mouth === 1) m = <ellipse cx="150" cy={my} rx="10" ry="6" fill="#7A1F2B" {...st} />;
  else if (mouth === 2)
    m = (
      <g>
        <ellipse cx="150" cy={my + 2} rx="15" ry="13" fill="#7A1F2B" {...st} />
        <ellipse cx="150" cy={my + 9} rx="8" ry="4.5" fill="#E8647C" />
      </g>
    );
  else if (expr === "laugh")
    m = (
      <g>
        <path d={`M126 ${my - 6} q24 44 48 0 z`} fill="#7A1F2B" {...st} />
        <path d={`M138 ${my + 12} q12 -9 24 0 q-12 12 -24 0`} fill="#E8647C" />
      </g>
    );
  else if (expr === "surprised") m = <ellipse cx="150" cy={my + 2} rx="9" ry="12" fill="#7A1F2B" {...st} />;
  else if (expr === "worried") m = <path d={`M136 ${my + 8} q14 -12 28 0`} fill="none" {...st} strokeWidth={3.5} />;
  else if (expr === "stern") m = <path d={`M138 ${my + 3} h24`} fill="none" {...st} strokeWidth={3.5} />;
  else if (expr === "think") m = <path d={`M138 ${my + 4} l24 -4`} fill="none" {...st} strokeWidth={3.5} />;
  else if (expr === "happy" || expr === "excited")
    m = <path d={`M130 ${my - 6} q20 28 40 0 z`} fill="#fff" {...st} strokeWidth={3} />;
  else m = <path d={`M136 ${my} q14 10 28 0`} fill="none" {...st} strokeWidth={3.5} />;

  const brow = (cx: number, a: number) => (
    <line
      x1={cx - 13}
      x2={cx + 13}
      y1={120 - lift}
      y2={120 - lift}
      transform={`rotate(${a} ${cx} ${120 - lift})`}
      stroke={browColor}
      strokeWidth={browW}
      strokeLinecap="round"
    />
  );
  return (
    <g>
      {glasses && (
        <g>
          <circle cx="128" cy={eyeY} r="22" fill="#BFE3FF" fillOpacity={0.35} />
          <circle cx="172" cy={eyeY} r="22" fill="#BFE3FF" fillOpacity={0.35} />
        </g>
      )}
      {eye(128)}
      {eye(172)}
      {glasses && (
        <g fill="none" {...st} strokeWidth={3}>
          <circle cx="128" cy={eyeY} r="22" />
          <circle cx="172" cy={eyeY} r="22" />
          <path d="M150 148 h0 M148 146 q2 -4 4 0" />
          <path d="M106 146 l-12 -5 M194 146 l12 -5" />
        </g>
      )}
      {brow(128, la)}
      {brow(172, ra)}
      {(expr === "happy" || expr === "laugh" || expr === "excited") && (
        <g fill="#FF8FA3" opacity={0.55}>
          <ellipse cx="108" cy="178" rx="11" ry="7" />
          <ellipse cx="192" cy="178" rx="11" ry="7" />
        </g>
      )}
      {m}
      {p.sweat && <path d="M206 104 q-9 15 0 21 q9 -6 0 -21 z" fill="#7DD3FC" {...st} strokeWidth={2} />}
    </g>
  );
};

const Arm: React.FC<{ x: number; y: number; a: number; sleeve: string; skin: string; len?: number; children?: React.ReactNode }> = ({
  x,
  y,
  a,
  sleeve,
  skin,
  len = 96,
  children,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <rect x="-13" y="-8" width="26" height={len + 4} rx="13" fill={skin} {...st} />
    <rect x="-14" y="-10" width="28" height={len * 0.58} rx="14" fill={sleeve} {...st} />
    <circle cx="0" cy={len + 6} r="15" fill={skin} {...st} />
    {children}
  </g>
);

const Phone: React.FC = () => (
  <g transform="translate(0 96)">
    <rect x="-11" y="-6" width="22" height="42" rx="5" fill="#1F2937" {...st} strokeWidth={2.5} />
    <rect x="-8" y="-1" width="16" height="30" rx="2" fill="#93C5FD" />
    <rect x="-5" y="3" width="10" height="3" rx="1.5" fill="#fff" opacity={0.8} />
  </g>
);

const Wrap: React.FC<{ tremble?: number; children: React.ReactNode }> = ({ tremble = 0, children }) => {
  const f = useCurrentFrame();
  const jx = tremble ? noise(f * 0.9) * tremble : 0;
  const jy = tremble ? noise(f * 1.3 + 9) * tremble * 0.5 : 0;
  return (
    <svg width={300} height={560} viewBox="0 0 300 560" style={{ overflow: "visible", display: "block" }}>
      <g transform={`translate(${jx} ${jy})`}>{children}</g>
    </svg>
  );
};

/** Mitu — 20, college student: yellow salwar-kameez, green orna, round glasses, blue backpack, smartphone */
export const Mitu: React.FC<CharProps> = (p) => {
  const { legLen = 135, armL = 8, armR = -8, phone = true } = p;
  const hair = "#2B2B2B";
  const feetY = 385 + legLen;
  return (
    <Wrap tremble={p.tremble}>
      {/* backpack */}
      <rect x="80" y="226" width="140" height="130" rx="30" fill={C.blue} {...st} />
      <rect x="108" y="300" width="84" height="44" rx="12" fill="#1E4FA3" {...st} />
      {/* back hair */}
      <path d="M92 140 C80 210 88 262 112 264 L188 264 C212 262 220 210 208 140 Z" fill={hair} {...st} />
      {/* legs: salwar + shoes */}
      {[128, 172].map((x) => (
        <g key={x}>
          <rect x={x - 19} y="372" width="38" height={legLen + 8} rx="18" fill="#F0B429" {...st} />
          <ellipse cx={x} cy={feetY + 6} rx="24" ry="11" fill="#7C4A2D" {...st} />
        </g>
      ))}
      {/* kameez */}
      <path d="M100 214 h100 a8 8 0 0 1 8 8 v150 q0 28 -28 28 h-60 q-28 0 -28 -28 v-150 a8 8 0 0 1 8 -8 z" fill={C.yellow} {...st} />
      <path d="M150 396 v-14 M110 400 q40 8 80 0" fill="none" {...st} strokeWidth={2} />
      {/* backpack straps */}
      <path d="M112 216 v92 h16 v-92 z M172 216 v92 h16 v-92 z" fill="#1E4FA3" {...st} strokeWidth={2} />
      {/* orna (green scarf) */}
      <path d="M98 218 Q150 244 212 330 L192 352 Q142 284 98 256 Z" fill={C.green} {...st} />
      <path d="M188 326 q34 30 22 96 l-24 -6 q10 -50 -4 -76 z" fill={C.green} {...st} />
      {/* arms */}
      <Arm x={104} y={238} a={armL} sleeve={C.yellow} skin={C.skin1} />
      {/* neck + ears + head */}
      <rect x="136" y="196" width="28" height="30" rx="10" fill={C.skin1} {...st} />
      <circle cx="92" cy="156" r="10" fill={C.skin1} {...st} />
      <circle cx="208" cy="156" r="10" fill={C.skin1} {...st} />
      <ellipse cx="150" cy="150" rx="58" ry="64" fill={C.skin1} {...st} />
      <path d="M90 148 C86 84 120 70 150 70 C184 70 216 84 210 148 C198 112 178 98 150 98 C124 98 104 112 90 148 Z" fill={hair} {...st} />
      <path d="M130 100 q20 -8 40 4" fill="none" stroke="#555" strokeWidth={3} strokeLinecap="round" />
      <Face p={p} glasses />
      <Arm x={196} y={238} a={armR} sleeve={C.yellow} skin={C.skin1}>
        {phone && <Phone />}
      </Arm>
    </Wrap>
  );
};

/** Karim Chacha — 55, tea seller: salt-pepper beard, sky-blue fatua, check lungi, red gamcha, brown muffler */
export const Karim: React.FC<CharProps> = (p) => {
  const { legLen = 100, armL = 8, armR = -8 } = p;
  const feetY = 385 + legLen;
  return (
    <Wrap tremble={p.tremble}>
      {/* lungi (check) */}
      <defs>
        <pattern id="chk" width="22" height="22" patternUnits="userSpaceOnUse">
          <rect width="22" height="22" fill="#2F7D4F" />
          <path d="M0 11 h22 M11 0 v22" stroke="#F4F1DE" strokeWidth="3" />
          <path d="M0 0 h22 M0 0 v22" stroke="#1B4332" strokeWidth="2" />
        </pattern>
      </defs>
      <path d={`M96 372 L204 372 L218 ${feetY} L82 ${feetY} Z`} fill="url(#chk)" {...st} />
      {[118, 182].map((x) => (
        <ellipse key={x} cx={x} cy={feetY + 6} rx="26" ry="10" fill="#6B4F3A" {...st} />
      ))}
      {/* fatua */}
      <path d="M92 214 h116 a10 10 0 0 1 10 10 v140 q0 30 -30 30 h-76 q-30 0 -30 -30 v-140 a10 10 0 0 1 10 -10 z" fill={C.sky} {...st} />
      <path d="M150 226 v110" fill="none" {...st} strokeWidth={2} />
      {[250, 280, 310].map((y) => <circle key={y} cx="150" cy={y} r="3.5" fill="#fff" {...st} strokeWidth={1.5} />)}
      {/* red gamcha on shoulder */}
      <path d="M86 220 L136 212 L120 346 L80 338 Z" fill={C.red} {...st} />
      <path d="M92 250 L128 244 M90 290 L124 284" fill="none" stroke="#fff" strokeWidth={3} />
      {/* arms */}
      <Arm x={98} y={240} a={armL} sleeve={C.sky} skin={C.skin2} />
      {/* neck + muffler + head */}
      <rect x="134" y="196" width="32" height="30" rx="10" fill={C.skin2} {...st} />
      <circle cx="90" cy="156" r="11" fill={C.skin2} {...st} />
      <circle cx="210" cy="156" r="11" fill={C.skin2} {...st} />
      <ellipse cx="150" cy="148" rx="60" ry="62" fill={C.skin2} {...st} />
      {/* side hair (grey) */}
      <path d="M90 140 C86 108 98 96 108 92 C98 112 98 126 100 142 Z M210 140 C214 108 202 96 192 92 C202 112 202 126 200 142 Z" fill="#D9D9D9" {...st} strokeWidth={2} />
      {/* beard */}
      <path d="M92 168 C94 244 206 244 208 168 C196 200 172 206 150 206 C128 206 104 200 92 168 Z" fill="#DADADA" {...st} />
      <path d="M104 190 l4 22 M118 200 l3 22 M136 206 l1 22 M164 206 l-1 22 M182 200 l-3 22 M196 190 l-4 22" fill="none" stroke="#3A3A3A" strokeWidth={4} strokeLinecap="round" />
      <path d="M124 182 q26 -14 52 0 q-26 6 -52 0 z" fill="#BEBEBE" {...st} strokeWidth={2} />
      <Face p={p} browColor="#9A9A9A" browW={7} />
      {/* muffler */}
      <path d="M104 212 q46 26 92 0 l8 20 q-54 30 -108 0 z" fill="#7B3F2A" {...st} />
      <path d="M170 228 l26 6 l-8 56 l-26 -6 z" fill="#7B3F2A" {...st} />
      <path d="M176 250 l16 4 M174 266 l16 4" fill="none" stroke="#A8643F" strokeWidth={3} />
      <Arm x={202} y={240} a={armR} sleeve={C.sky} skin={C.skin2} />
    </Wrap>
  );
};

/** simple nameless extra (pedestrian) */
export const Extra: React.FC<{ shirt: string; pants: string; skin?: string; walk?: number; umbrella?: boolean; scale?: number }> = ({
  shirt,
  pants,
  skin = "#E0AC83",
  walk = 0,
  umbrella,
  scale = 1,
}) => {
  const sw = Math.sin(walk) * 18;
  return (
    <svg width={110 * scale} height={240 * scale} viewBox="0 0 110 240" style={{ overflow: "visible", display: "block" }}>
      {umbrella && (
        <g>
          <line x1="55" y1="10" x2="55" y2="90" {...st} />
          <path d="M-5 40 Q55 -30 115 40 Q85 28 55 40 Q25 28 -5 40 Z" fill="#E76F51" {...st} />
        </g>
      )}
      <g transform={`rotate(${sw} 40 130)`}><rect x="28" y="128" width="24" height="86" rx="11" fill={pants} {...st} /></g>
      <g transform={`rotate(${-sw} 70 130)`}><rect x="58" y="128" width="24" height="86" rx="11" fill={pants} {...st} /></g>
      <rect x="22" y="66" width="66" height="84" rx="22" fill={shirt} {...st} />
      <g transform={`rotate(${-sw * 0.8} 24 78)`}><rect x="10" y="70" width="18" height="62" rx="9" fill={skin} {...st} /></g>
      <g transform={`rotate(${sw * 0.8} 86 78)`}><rect x="82" y="70" width="18" height="62" rx="9" fill={skin} {...st} /></g>
      <circle cx="55" cy="44" r="25" fill={skin} {...st} />
      <path d="M31 42 C30 18 80 18 79 42 C70 30 40 30 31 42 Z" fill="#2B2B2B" {...st} strokeWidth={2} />
      <circle cx="46" cy="48" r="2.5" fill={INK} />
      <circle cx="64" cy="48" r="2.5" fill={INK} />
    </svg>
  );
};

/** lip-sync mouth selector: cycles closed / small / big while `active` */
export const mouthAt = (frame: number, active: boolean): 0 | 1 | 2 => {
  if (!active) return 0;
  const seq: (0 | 1 | 2)[] = [1, 2, 1, 2, 0, 1, 2, 2, 1, 0];
  const i = Math.floor(frame / 3 + Math.abs(noise(Math.floor(frame / 6))) * 4);
  return seq[((i % seq.length) + seq.length) % seq.length];
};

export const blinkAt = (frame: number, seed = 0): boolean => (frame + seed * 37) % 96 < 4;
