import React from "react";
import { Composition } from "remotion";
import { ShetuAethermind } from "./Video";
import { DURATION, FPS, H, W } from "./theme";

export const Root: React.FC = () => (
  <>
    <Composition id="ShetuAethermind" component={ShetuAethermind} durationInFrames={DURATION * FPS} fps={FPS} width={W} height={H} defaultProps={{ captions: true, audio: "mix.wav" }} />
    <Composition id="ShetuAethermindVoiceOnly" component={ShetuAethermind} durationInFrames={DURATION * FPS} fps={FPS} width={W} height={H} defaultProps={{ captions: true, audio: "voice.wav" }} />
  </>
);
