import React from "react";
import { INK } from "../theme";

type P = { size?: number; style?: React.CSSProperties };
const S = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

const Svg: React.FC<P & { children: React.ReactNode }> = ({ size = 120, style, children }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible", ...style }}>
    {children}
  </svg>
);

export const SunIcon: React.FC<P & { rays?: number }> = ({ size, style, rays = 1 }) => (
  <Svg size={size} style={style}>
    {Array.from({ length: 10 }).map((_, i) => (
      <line key={i} x1="50" y1="6" x2="50" y2={6 + 12 * rays} transform={`rotate(${i * 36} 50 50)`} {...S} stroke="#F59E0B" strokeWidth={5} />
    ))}
    <circle cx="50" cy="50" r="24" fill="#FFD23F" {...S} />
  </Svg>
);

export const MoonIcon: React.FC<P> = ({ size, style }) => (
  <Svg size={size} style={style}>
    <path d="M62 12 A38 38 0 1 0 88 62 A30 30 0 0 1 62 12 Z" fill="#FFF3B0" {...S} />
  </Svg>
);

export const CloudIcon: React.FC<P & { color?: string; bolt?: boolean; rain?: boolean }> = ({
  size,
  style,
  color = "#E5E7EB",
  bolt,
  rain,
}) => (
  <Svg size={size} style={style}>
    <path d="M26 66 A16 16 0 0 1 28 34 A22 22 0 0 1 70 30 A18 18 0 0 1 76 66 Z" fill={color} {...S} />
    {bolt && <path d="M54 58 L42 78 L52 78 L46 94 L66 70 L55 70 L62 58 Z" fill="#FFD23F" {...S} strokeWidth={2.5} />}
    {rain &&
      [30, 48, 66].map((x) => <line key={x} x1={x} y1="74" x2={x - 6} y2="92" stroke="#3B82F6" strokeWidth={5} strokeLinecap="round" />)}
  </Svg>
);

export const FogIcon: React.FC<P> = ({ size, style }) => (
  <Svg size={size} style={style}>
    {[28, 46, 64, 82].map((y, i) => (
      <path key={y} d={`M${12 + (i % 2) * 8} ${y} q10 -9 20 0 t20 0 t20 0 t12 0`} fill="none" {...S} stroke="#94A3B8" strokeWidth={6} />
    ))}
  </Svg>
);

export const ClockIcon: React.FC<P & { hour?: number; minute?: number }> = ({ size, style, hour = 0, minute = 0 }) => (
  <Svg size={size} style={style}>
    <circle cx="50" cy="50" r="42" fill="#fff" {...S} />
    {Array.from({ length: 12 }).map((_, i) => (
      <line key={i} x1="50" y1="12" x2="50" y2="18" transform={`rotate(${i * 30} 50 50)`} {...S} strokeWidth={2.5} />
    ))}
    <line x1="50" y1="50" x2="50" y2="26" transform={`rotate(${minute} 50 50)`} {...S} strokeWidth={3.5} />
    <line x1="50" y1="50" x2="50" y2="33" transform={`rotate(${hour} 50 50)`} {...S} strokeWidth={5} />
    <circle cx="50" cy="50" r="4" fill={INK} />
  </Svg>
);

export const QuestionIcon: React.FC<P & { color?: string }> = ({ size, style, color = "#FFD23F" }) => (
  <Svg size={size} style={style}>
    <circle cx="50" cy="50" r="42" fill={color} {...S} />
    <path d="M36 38 A14 14 0 1 1 52 52 Q50 58 50 62" fill="none" {...S} strokeWidth={7} />
    <circle cx="50" cy="76" r="5" fill={INK} />
  </Svg>
);

export const ExclaimIcon: React.FC<P & { color?: string }> = ({ size, style, color = "#FF6B35" }) => (
  <Svg size={size} style={style}>
    <circle cx="50" cy="50" r="42" fill={color} {...S} />
    <line x1="50" y1="26" x2="50" y2="58" {...S} strokeWidth={9} />
    <circle cx="50" cy="75" r="5.5" fill={INK} />
  </Svg>
);

export const WarnIcon: React.FC<P> = ({ size, style }) => (
  <Svg size={size} style={style}>
    <path d="M50 10 L94 88 L6 88 Z" fill="#FFD23F" {...S} />
    <line x1="50" y1="38" x2="50" y2="62" {...S} strokeWidth={7} />
    <circle cx="50" cy="75" r="4.5" fill={INK} />
  </Svg>
);

export const CheckIcon: React.FC<P> = ({ size, style }) => (
  <Svg size={size} style={style}>
    <circle cx="50" cy="50" r="42" fill="#22C55E" {...S} />
    <path d="M30 52 L45 67 L72 36" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const CrossIcon: React.FC<P> = ({ size, style }) => (
  <Svg size={size} style={style}>
    <circle cx="50" cy="50" r="42" fill="#EF4444" {...S} />
    <path d="M33 33 L67 67 M67 33 L33 67" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" />
  </Svg>
);

export const CalendarIcon: React.FC<P> = ({ size, style }) => (
  <Svg size={size} style={style}>
    <rect x="12" y="20" width="76" height="68" rx="10" fill="#fff" {...S} />
    <path d="M12 30 a10 10 0 0 1 10 -10 h56 a10 10 0 0 1 10 10 v14 h-76z" fill="#EF4444" {...S} />
    <line x1="32" y1="10" x2="32" y2="28" {...S} strokeWidth={6} />
    <line x1="68" y1="10" x2="68" y2="28" {...S} strokeWidth={6} />
    {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={r * 3 + c} x={24 + c * 20} y={52 + r * 11} width="10" height="7" rx="2" fill="#94A3B8" />))}
  </Svg>
);

export const PinIcon: React.FC<P> = ({ size, style }) => (
  <Svg size={size} style={style}>
    <path d="M50 92 C20 58 22 10 50 10 C78 10 80 58 50 92 Z" fill="#EF4444" {...S} />
    <circle cx="50" cy="38" r="12" fill="#fff" {...S} />
  </Svg>
);

export const LowPressureIcon: React.FC<P> = ({ size, style }) => (
  <Svg size={size} style={style}>
    <circle cx="50" cy="50" r="42" fill="#DBEAFE" {...S} />
    <path d="M50 50 m0 -10 a10 10 0 1 1 -10 10 a20 20 0 1 1 20 20 a30 30 0 1 1 -30 -30" fill="none" stroke="#3B82F6" strokeWidth={5} strokeLinecap="round" />
    <text x="50" y="58" textAnchor="middle" fontSize="26" fontWeight="700" fill={INK} fontFamily="sans-serif">L</text>
  </Svg>
);

export const DustIcon: React.FC<P> = ({ size, style }) => (
  <Svg size={size} style={style}>
    <rect x="14" y="44" width="72" height="44" rx="4" fill="#9CA3AF" {...S} />
    <rect x="22" y="18" width="12" height="28" fill="#6B7280" {...S} />
    <rect x="44" y="28" width="12" height="18" fill="#6B7280" {...S} />
    {[[28, 12, 6], [38, 6, 8], [20, 8, 5], [52, 20, 5], [60, 12, 7]].map(([x, y, r], i) => (
      <circle key={i} cx={x} cy={y} r={r} fill="#A8A29E" opacity={0.85} />
    ))}
    {[0, 1, 2].map((i) => <rect key={i} x={22 + i * 22} y="60" width="12" height="12" rx="2" fill="#FDE68A" {...S} strokeWidth={2} />)}
  </Svg>
);

export const WeatherOfficeIcon: React.FC<P> = ({ size, style }) => (
  <Svg size={size} style={style}>
    <rect x="12" y="38" width="76" height="52" rx="6" fill="#E0F2FE" {...S} />
    <path d="M8 40 L50 12 L92 40 Z" fill="#3B82F6" {...S} />
    <circle cx="50" cy="62" r="14" fill="#FDE68A" {...S} />
    <path d="M40 66 q10 -14 20 0" fill="none" {...S} strokeWidth={3} />
    <line x1="50" y1="12" x2="50" y2="2" {...S} />
  </Svg>
);

export const CurtainIcon: React.FC<P & { close?: number }> = ({ size = 220, style, close = 0 }) => {
  const w = 38 * close + 8;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible", ...style }}>
      <rect x="12" y="14" width="76" height="72" rx="4" fill="#BFE3FF" {...S} />
      <circle cx="50" cy="42" r="13" fill="#FFD23F" {...S} />
      {Array.from({ length: 8 }).map((_, i) => (
        <line key={i} x1="50" y1="42" x2="50" y2="22" transform={`rotate(${i * 45} 50 42)`} stroke="#F59E0B" strokeWidth={3} strokeLinecap="round" opacity={0.9 - close * 0.7} />
      ))}
      <line x1="8" y1="12" x2="92" y2="12" {...S} strokeWidth={4} />
      <path d={`M12 14 h${w} v74 h-${w} z`} fill="#7C3AED" {...S} />
      <path d={`M88 14 h-${w} v74 h${w} z`} fill="#7C3AED" {...S} />
      <line x1={12 + w * 0.5} y1="16" x2={12 + w * 0.5} y2="86" stroke="#5B21B6" strokeWidth={2.5} />
      <line x1={88 - w * 0.5} y1="16" x2={88 - w * 0.5} y2="86" stroke="#5B21B6" strokeWidth={2.5} />
    </svg>
  );
};

export const ArrowRight: React.FC<P & { color?: string }> = ({ size = 90, style, color = "#fff" }) => (
  <svg width={size} height={size * 0.6} viewBox="0 0 100 60" style={style}>
    <path d="M6 24 h54 v-16 l34 22 l-34 22 v-16 h-54 z" fill={color} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
  </svg>
);

export const PlusIcon: React.FC<P> = ({ size = 70, style }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={style}>
    <path d="M38 8 h24 v30 h30 v24 h-30 v30 h-24 v-30 h-30 v-24 h30 z" fill="#fff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  </svg>
);

export const EqualsIcon: React.FC<P> = ({ size = 70, style }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={style}>
    <rect x="8" y="22" width="84" height="20" rx="8" fill="#fff" stroke={INK} strokeWidth={4} />
    <rect x="8" y="58" width="84" height="20" rx="8" fill="#fff" stroke={INK} strokeWidth={4} />
  </svg>
);

export const Cursor: React.FC<P> = ({ size = 90, style }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={style}>
    <path d="M30 8 L30 78 L46 62 L58 90 L70 84 L58 58 L80 58 Z" fill="#fff" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  </svg>
);

export const Skyline: React.FC<{ fill: string; lit?: number }> = ({ fill, lit = 0 }) => {
  const b: [number, number, number][] = [
    [0, 190, 120], [130, 120, 100], [240, 260, 110], [360, 160, 130], [500, 300, 90], [600, 180, 120],
    [730, 230, 100], [840, 140, 130], [980, 280, 110], [1100, 170, 120], [1230, 240, 100], [1340, 130, 140],
    [1490, 260, 100], [1600, 180, 120], [1730, 220, 110], [1850, 150, 100],
  ];
  return (
    <svg width="1920" height="300" viewBox="0 0 1920 300" style={{ display: "block" }}>
      {b.map(([x, h, w], i) => (
        <g key={i}>
          <rect x={x} y={300 - h} width={w} height={h} fill={fill} />
          {lit > 0 &&
            Array.from({ length: Math.floor(h / 40) }).map((_, r) =>
              [0, 1].map((c) => (
                <rect key={r * 2 + c} x={x + 18 + c * 40} y={300 - h + 16 + r * 36} width="14" height="16" fill="#FFE08A" opacity={lit * ((r + c + i) % 3 === 0 ? 0.2 : 0.8)} />
              ))
            )}
        </g>
      ))}
    </svg>
  );
};
