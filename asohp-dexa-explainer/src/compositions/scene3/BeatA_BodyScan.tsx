import React from "react";
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame } from "remotion";
import { COLORS } from "../../theme";
import { Caption } from "../../components/Caption";
import { DexaScanner } from "../../components/DexaScanner";

// Beat A (frames 0-399 of Scene 3): a fully illustrated DEXA scanner rig
// runs a live scan on the body diagram -- gantry arm sweeping top-to-
// bottom in sync with the diagram's own fat/muscle/bone reveal. Replaces
// the earlier real-footage split-screen beat entirely: rather than prove
// the diagram against real device footage, the scanner mechanism itself
// (visible track, moving arm, live percentage readout) carries that same
// "this is a real physical process" read through illustrated motion.
const SCAN_START = 90;
const SCAN_END = 300;

export const BeatA_BodyScan: React.FC = () => {
  const frame = useCurrentFrame();

  const scanProgress = interpolate(frame, [SCAN_START, SCAN_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.navy }}>
      <Sequence durationInFrames={90} layout="none">
        <Caption text="THAT'S WHERE A DEXA SCAN CHANGES EVERYTHING." durationInFrames={90} />
      </Sequence>
      <Sequence from={90} durationInFrames={130} layout="none">
        <Caption
          text="DEXA — DUAL-ENERGY X-RAY ABSORPTIOMETRY. THE GOLD STANDARD IN BODY COMPOSITION ANALYSIS."
          durationInFrames={130}
        />
      </Sequence>
      <Sequence from={220} durationInFrames={180} layout="none">
        <Caption text="IN A SINGLE 10-MINUTE SCAN —" durationInFrames={180} />
      </Sequence>

      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <DexaScanner scanProgress={scanProgress} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
