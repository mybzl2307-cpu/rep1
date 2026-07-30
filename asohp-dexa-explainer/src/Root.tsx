import React from "react";
import { Composition } from "remotion";
import { Scene1Hook, SCENE1_DURATION_IN_FRAMES } from "./compositions/Scene1Hook";
import { Scene2Problem, SCENE2_DURATION_IN_FRAMES } from "./compositions/Scene2Problem";
import { Scene3DexaExplained, SCENE3_DURATION_IN_FRAMES } from "./compositions/Scene3DexaExplained";
import { FPS, HEIGHT, WIDTH } from "./theme";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Scene1-Hook"
        component={Scene1Hook}
        durationInFrames={SCENE1_DURATION_IN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="Scene2-Problem"
        component={Scene2Problem}
        durationInFrames={SCENE2_DURATION_IN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="Scene3-DexaExplained"
        component={Scene3DexaExplained}
        durationInFrames={SCENE3_DURATION_IN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
    </>
  );
};
