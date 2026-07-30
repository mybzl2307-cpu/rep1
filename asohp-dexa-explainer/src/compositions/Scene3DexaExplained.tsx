import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { COLORS } from "../theme";
import { BeatA_BodyScan } from "./scene3/BeatA_BodyScan";
import { BeatB_FatMuscle } from "./scene3/BeatB_FatMuscle";
import { BeatC_BoneResults } from "./scene3/BeatC_BoneResults";

// SCENE 3 -- WHAT IS A DEXA SCAN? -- 1:00-1:40 (40s)
//
// The visual centrepiece: the BodyDiagram component (src/components) is
// built to be reusable so Scene 4's expert montage can reference it
// again in miniature, per the production doc's own pacing note.
const BEAT_A = 400; // body scan + split-screen demo clip
const BEAT_B = 430; // fat + muscle pillar cards
const BEAT_C = 370; // bone pillar card + results device frame
export const SCENE3_DURATION_IN_FRAMES = BEAT_A + BEAT_B + BEAT_C; // 1200 = 40s

export const Scene3DexaExplained: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.navy }}>
      <Sequence  durationInFrames={BEAT_A} layout="none">
        <BeatA_BodyScan />
      </Sequence>
      <Sequence from={BEAT_A} durationInFrames={BEAT_B} layout="none">
        <BeatB_FatMuscle />
      </Sequence>
      <Sequence from={BEAT_A + BEAT_B} durationInFrames={BEAT_C} layout="none">
        <BeatC_BoneResults />
      </Sequence>
    </AbsoluteFill>
  );
};
