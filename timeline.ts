import { keys } from "./hooks";

/** Scene boundaries in seconds (from SRT cue timing). Total = 132.284s */
export const SCENES = [
  { id: 1, from: 0, to: 7.06, name: "Hook (motion graphics)" },
  { id: 2, from: 7.06, to: 16.62, name: "Karwan Bazar tea stall" },
  { id: 3, from: 16.62, to: 25.0, name: "Headlights, Mitu raises phone" },
  { id: 4, from: 25.0, to: 36.86, name: "Mitu & Karim dialogue" },
  { id: 5, from: 36.86, to: 52.0, name: "Social media posts, stop the shutter" },
  { id: 6, from: 52.0, to: 73.08, name: "Weather office: cloud + fog" },
  { id: 7, from: 73.08, to: 91.74, name: "Causes infographic (motion graphics)" },
  { id: 8, from: 91.74, to: 102.6, name: "Rain, light returns, Karim laughs" },
  { id: 9, from: 102.6, to: 113.4, name: "Lesson cards (motion graphics)" },
  { id: 10, from: 113.4, to: 132.284063, name: "CTA (motion graphics)" },
];

/** Who is speaking on screen (absolute seconds) -> lip-sync */
export const SPEAK = {
  mitu: [
    [25.42, 30.46],
    [52.0, 55.54],
  ],
  karim: [
    [31.32, 36.06],
    [96.38, 101.68],
  ],
} as const;

export const speaking = (who: "mitu" | "karim", t: number) => SPEAK[who].some(([a, b]) => t >= a && t <= b);

/** Environment state over time (street scenes) */
export const world = (t: number) => ({
  dark: keys(t, [[7.06, 0.3], [12, 0.38], [16.6, 0.45], [19, 0.75], [24, 0.85], [36, 0.9], [72, 0.95], [91.7, 0.9], [95, 0.7], [99, 0.4], [102.6, 0.3]]),
  cloud: keys(t, [[7.06, 0.3], [16.6, 0.5], [19, 0.8], [56.5, 0.8], [60, 1], [91.7, 1], [96, 0.6], [102, 0.35]]),
  fog: keys(t, [[7.06, 0.35], [16, 0.45], [56, 0.45], [69.2, 0.45], [71.5, 0.9], [91.7, 0.9], [97, 0.2], [102.6, 0.15]]),
  rain: keys(t, [[91.7, 0], [93, 1], [99, 1], [101.5, 0]]),
});

/** Camera keyframes: [t, centerX, centerY, scale] */
export const CAM: number[][] = [
  [7.06, 960, 540, 1.0],
  [12.5, 600, 520, 1.18],
  [16.4, 600, 520, 1.18],
  [18.5, 960, 540, 1.0],
  [22.5, 1180, 470, 1.12],
  [25.3, 1270, 520, 1.3],
  [30.8, 1270, 520, 1.3],
  [31.3, 520, 520, 1.38],
  [36.4, 520, 520, 1.38],
  [37.2, 1000, 530, 1.05],
  [46.3, 1080, 520, 1.1],
  [48.5, 900, 540, 1.12],
  [51.6, 1000, 540, 1.05],
  [52.4, 1270, 520, 1.25],
  [55.9, 1270, 520, 1.25],
  [57.5, 960, 440, 1.0],
  [60, 960, 400, 1.0],
  [69.0, 960, 440, 1.0],
  [70.5, 960, 600, 1.0],
  [72.8, 960, 540, 1.0],
  [91.7, 960, 540, 1.0],
  [95.6, 960, 540, 1.0],
  [96.3, 520, 520, 1.35],
  [101.8, 520, 520, 1.35],
  [102.6, 960, 540, 1.0],
];

export const camAt = (t: number) => ({
  cx: keys(t, CAM.map((k) => [k[0], k[1]])),
  cy: keys(t, CAM.map((k) => [k[0], k[2]])),
  s: keys(t, CAM.map((k) => [k[0], k[3]])),
});

/** Narration-only spans that get a bottom caption (no bubble/card on screen then) */
export type Span = { from: number; to: number; text: string; kw: string[] };
export const SPANS: Span[] = [
  { from: 7.06, to: 15.72, text: "রোববার, 13 ডিসেম্বর সকাল থেকেই আকাশ ঘোলাটে। তাই কারওয়ান বাজারের চা দোকানদার করিম চাচা ভেবেছিলেন, এ তো শীতের সাধারণ কুয়াশা।", kw: ["ঘোলাটে", "কুয়াশা", "13"] },
  { from: 16.62, to: 24.52, text: "কিন্তু দুপুর গড়াতেই রাস্তায় গাড়ির headlight জ্বলে উঠল। আর কলেজছাত্রী মিতু বেঞ্চ ছেড়ে ফোনটা আকাশের দিকে তুলে ধরল।", kw: ["headlight", "মিতু", "আকাশের"] },
  { from: 36.86, to: 41.54, text: "কিছুক্ষণের মধ্যেই মিতুর ফোনে একের পর এক post আসতে লাগল।", kw: ["post"] },
  { from: 46.38, to: 50.98, text: "চাচা দোকানের ঝাঁপ নামাতে হাত বাড়ালেন। ঠিক তখনই মিতু তাকে থামাল।", kw: ["ঝাঁপ", "থামাল"] },
  { from: 56.48, to: 72.22, text: "আবহাওয়াবিদরা জানালেন, মাথার উপর জমেছে খুব পুরু বজ্রমেঘ। আর মোটা পর্দা টানলে যেমন ঘরে আলো ঢোকে না, তেমনি এই মেঘ সূর্যের আলো আটকে দিয়েছে। তবে আসল চমক অন্য জায়গায়। কারণ নিচে আগে থেকেই ছিল ঘন কুয়াশা।", kw: ["বজ্রমেঘ", "আলো", "চমক", "কুয়াশা", "পর্দা"] },
  { from: 91.74, to: 95.5, text: "এরপর বৃষ্টি নামল আর ধীরে ধীরে আলো ফিরতে শুরু করল।", kw: ["বৃষ্টি", "আলো"] },
];

export type Chunk = { from: number; to: number; words: { w: string; hl: boolean }[] };

export const CHUNKS: Chunk[] = SPANS.flatMap((s) => {
  const words = s.text.split(/\s+/);
  const n = Math.ceil(words.length / 5);
  const size = Math.ceil(words.length / n);
  const weight = (w: string) => w.length + 2;
  const total = words.reduce((a, w) => a + weight(w), 0);
  const dur = s.to - s.from;
  let acc = 0;
  const out: Chunk[] = [];
  for (let i = 0; i < words.length; i += size) {
    const part = words.slice(i, i + size);
    const wsum = part.reduce((a, w) => a + weight(w), 0);
    out.push({
      from: s.from + (acc / total) * dur,
      to: s.from + ((acc + wsum) / total) * dur,
      words: part.map((w) => ({ w, hl: s.kw.some((k) => w.includes(k)) })),
    });
    acc += wsum;
  }
  return out;
});
