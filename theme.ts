import { loadFont } from "@remotion/google-fonts/HindSiliguri";

export const { fontFamily: FONT } = loadFont("normal", {
  weights: ["400", "600", "700"],
  subsets: ["bengali", "latin"],
});

export const FPS = 30;
export const W = 1920;
export const H = 1080;
export const DURATION_SEC = 132.284063;
export const TOTAL_FRAMES = Math.ceil(DURATION_SEC * FPS);

export const INK = "#222222";
export const SW = 2.5;
export const C = {
  yellow: "#F7C948",
  green: "#2E9E5B",
  blue: "#2F6FD6",
  sky: "#7EC8E3",
  red: "#D62828",
  skin1: "#F2C29B",
  skin2: "#D4966A",
  cream: "#FFF6E0",
  gold: "#FFD23F",
  navy: "#0B1628",
};
