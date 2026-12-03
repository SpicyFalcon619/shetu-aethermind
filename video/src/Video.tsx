import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { CAPTIONS, SCENES } from "./script";
import { C, DURATION, SANS } from "./theme";
import { Backdrop, SceneFade, prog, s } from "./ui";
import { DropOut, Opening, Problems, Solution } from "./scenes/Story";
import { Cover, During, Interview, Return } from "./scenes/Demo";
import { Approach, Closing, Compare, Kept, Pilot, Sdg } from "./scenes/Close";

const MAP: Record<string, React.FC> = { Opening, DropOut, Problems, Solution, Interview, Cover, During, Approach, Sdg, Return, Kept, Compare, Pilot, Closing };

const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const sec = f / 30;
  const c = CAPTIONS.find(([a, b]) => sec >= a - 0.1 && sec < b + 0.25);
  if (!c) return null;
  const local = f - s(c[0] - 0.1);
  const o = Math.min(prog(local, 0, 5), 1 - prog(f, s(c[1] + 0.25) - 4, 4));
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 44, pointerEvents: "none" }}>
      <div style={{ maxWidth: 1560, padding: "14px 30px 16px", borderRadius: 14, background: "rgba(34,32,35,0.92)", color: "#FFFFFF", fontFamily: SANS, fontSize: 34, fontWeight: 600, lineHeight: 1.3, textAlign: "center", letterSpacing: -0.2, opacity: o, transform: `translateY(${(1 - prog(local, 0, 8)) * 8}px)` }}>
        {c[2]}
      </div>
    </AbsoluteFill>
  );
};

export const ShetuAethermind: React.FC<{ captions: boolean; audio: string }> = ({ captions, audio }) => (
  <AbsoluteFill style={{ background: C.paper }}>
    <Backdrop />
    {SCENES.map((sc, i) => {
      const from = s(sc.start);
      const end = i < SCENES.length - 1 ? s(SCENES[i + 1].start) + 10 : s(DURATION);
      const Scene = MAP[sc.id];
      return (
        <Sequence key={sc.id} from={from} durationInFrames={end - from} name={sc.id}>
          <SceneFade dur={end - from} fadeIn={i === 0 ? 1 : 12} fadeOut={i === SCENES.length - 1 ? 26 : 10}>
            <Scene />
          </SceneFade>
        </Sequence>
      );
    })}
    {captions && <Captions />}
    {audio && <Audio src={staticFile(audio)} />}
  </AbsoluteFill>
);
