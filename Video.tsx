import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SceneCtx, ramp } from "./hooks";
import { SCENES } from "./timeline";
import { Captions } from "./components/UI";
import { S01Intro } from "./scenes/S01Intro";
import { StreetStory } from "./scenes/StreetStory";
import { S07Causes } from "./scenes/S07Causes";
import { S09Lesson } from "./scenes/S09Lesson";
import { S10Cta } from "./scenes/S10Cta";
import { useCurrentFrame } from "remotion";

const COMPONENT: Record<number, React.FC> = {
  1: S01Intro, 2: StreetStory, 3: StreetStory, 4: StreetStory, 5: StreetStory, 6: StreetStory,
  7: S07Causes, 8: StreetStory, 9: S09Lesson, 10: S10Cta,
};
// street scenes continue the previous street scene without a fade
const CONTINUOUS = new Set([3, 4, 5, 6]);

const Fade: React.FC<{ frames: number; children: React.ReactNode }> = ({ frames, children }) => {
  const f = useCurrentFrame();
  const o = frames === 0 ? 1 : Math.min(1, f / frames);
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

export const Video: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("voice.mp3")} />
    {SCENES.map((s) => {
      const from = Math.round(s.from * 30);
      const end = Math.round(s.to * 30);
      const Comp = COMPONENT[s.id];
      return (
        <Sequence key={s.id} from={from} durationInFrames={end - from} name={`S${s.id} ${s.name}`}>
          <SceneCtx.Provider value={from}>
            <Fade frames={CONTINUOUS.has(s.id) || s.id === 1 ? 0 : 8}>
              <Comp />
              <Captions />
            </Fade>
          </SceneCtx.Provider>
        </Sequence>
      );
    })}
  </AbsoluteFill>
);
void ramp;
