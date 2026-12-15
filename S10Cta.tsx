import React from "react";
import { Img, staticFile } from "remotion";
import { C, FONT, INK } from "../theme";
import { keys, ramp, useT, usePop } from "../hooks";
import { QuestionIcon } from "../components/Icons";

/** circular crop of a square image: (cx,cy) = circle centre as fraction, frac = circle diameter / image width */
const Crop: React.FC<{ src: string; size: number; cx: number; cy: number; frac: number }> = ({ src, size, cx, cy, frac }) => {
  const w = size / frac;
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", overflow: "hidden", position: "relative", border: `4px solid ${INK}`, background: "#fff" }}>
      <Img src={staticFile(src)} style={{ position: "absolute", width: w, height: w, left: size / 2 - cx * w, top: size / 2 - cy * w, maxWidth: "none" }} />
    </div>
  );
};

const Tile: React.FC<{ k: number; label: string; children: React.ReactNode; w?: number; h?: number; hl?: number }> = ({ k, label, children, w = 450, h = 540, hl = 0 }) => (
  <div style={{ width: w, height: h, background: "#fff", border: `5px solid ${INK}`, borderRadius: 44, boxShadow: `0 12px 0 rgba(0,0,0,0.3), 0 0 ${60 * hl}px ${C.gold}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 28, transform: `scale(${k * (1 + 0.04 * hl)})`, opacity: Math.min(1, k * 2), fontFamily: FONT, fontWeight: 700, fontSize: 60, color: INK }}>
    {children}
    <div>{label}</div>
  </div>
);

export const S10Cta: React.FC = () => {
  const t = useT();
  const qk = usePop(113.4);
  const qy = keys(t, [[116.6, 330], [117.2, 60]]);
  const qs = keys(t, [[116.6, 1], [117.2, 0.5]]);
  const act2 = 1 - ramp(t, 124.8, 125.3);
  const kC = usePop(117.3, 125), kL = usePop(119.18, 125), kS = usePop(121.3, 125);
  const hl = (a: number, b: number) => Math.max(0, Math.sin(Math.PI * ramp(t, a, b)));
  const kF = usePop(125.8), kLogo = usePop(128.0), kSub = usePop(130.0);
  const press = ramp(t, 131.0, 131.15) * (1 - ramp(t, 131.15, 131.4));
  const qOut = 1 - ramp(t, 124.8, 125.3);
  return (
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, #3B2A6B 0%, #120C26 78%)" }}>
      {qk > 0 && qOut > 0 && (
        <div style={{ position: "absolute", left: 960, top: qy, transform: `translate(-50%,0) scale(${qk * qs})`, transformOrigin: "50% 0", opacity: qOut }}>
          <div style={{ display: "flex", alignItems: "center", gap: 36, background: "#fff", border: `5px solid ${INK}`, borderRadius: 48, padding: "30px 56px", boxShadow: "0 12px 0 rgba(0,0,0,0.3)", width: 1500 }}>
            <QuestionIcon size={150} color={C.gold} />
            <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 78, color: INK, lineHeight: 1.2 }}>
              গতকাল দুপুরে অন্ধকার নামার সময় আপনি <span style={{ color: "#DC2626" }}>কোথায় ছিলেন?</span>
            </div>
          </div>
        </div>
      )}
      <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", gap: 60, opacity: act2 }}>
        <Tile k={kC} hl={hl(117.3, 118.6)} label="কমেন্টে জানান">
          <Crop src="img/comment.jpg" size={280} cx={0.5} cy={0.405} frac={0.36} />
        </Tile>
        <Tile k={kL} hl={hl(119.18, 121.2)} label="লাইক দিন">
          <Crop src="img/like.jpg" size={280} cx={0.5} cy={0.5} frac={0.62} />
        </Tile>
        <Tile k={kS} hl={hl(121.3, 124.6)} label="শেয়ার করুন">
          <Crop src="img/share.jpg" size={280} cx={0.5} cy={0.348} frac={0.64} />
        </Tile>
      </div>
      {/* act 3: follow + subscribe */}
      <div style={{ position: "absolute", left: 90, top: 190 }}>
        <Tile k={kF} w={520} h={640} label="পেজটি ফলো করুন">
          <Img src={staticFile("img/fb.png")} style={{ width: 260, height: 260 }} />
        </Tile>
      </div>
      <div style={{ position: "absolute", left: 960, top: 510, transform: `translate(-50%,-50%) scale(${kLogo})` }}>
        <div style={{ borderRadius: "50%", boxShadow: `0 0 ${90 + 30 * Math.sin(t * 4)}px ${C.gold}` }}>
          <Crop src="img/channel_big.jpg" size={500} cx={0.5} cy={0.5} frac={0.99} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 1310, top: 190, width: 520 }}>
        <Tile k={kSub} w={520} h={640} label="চ্যানেল সাবস্ক্রাইব করুন" hl={press}>
          <Img src={staticFile("img/channel.png")} style={{ width: 170, height: 170 }} />
          <div style={{ position: "relative", transform: `scale(${1 - 0.08 * press})` }}>
            <Img src={staticFile("img/subscribe.png")} style={{ width: 400, height: 400, marginTop: -90, marginBottom: -90 }} />
          </div>
        </Tile>
      </div>
    </div>
  );
};
