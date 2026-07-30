import React from "react";
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, enterSpring } from "../../theme";
import { Caption } from "../../components/Caption";
import { BodyDiagram } from "../../components/BodyDiagram";
import { SplitScreen } from "../../components/SplitScreen";

// Beat A (frames 0-399 of Scene 3): the body diagram fades in and a scan
// line sweeps top-to-bottom, revealing fat/muscle/bone colour-coding.
// Partway through, the frame cuts to a split-screen with the BodyView
// demo clip on the left while the diagram keeps animating on the right.
const SCAN_START = 90;
const SCAN_END = 300;
const SPLIT_START = 240;

export const BeatA_BodyScan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scanProgress = interpolate(frame, [SCAN_START, SCAN_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const diagramEntrance = enterSpring(Math.max(frame - 40, 0), fps);
  const diagramOpacity = interpolate(diagramEntrance, [0, 1], [0, 1], {
    extrapolateRight: "clamp",
  });
  const showSplit = frame >= SPLIT_START;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.navy }}>
      <Sequence  durationInFrames={90} layout="none">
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

      {showSplit ? (
        <SplitScreen
          speakerName="BodyView"
          quoteText="DEXA scan machine + patient (muted)"
          muted
          right={<BodyDiagram scanProgress={scanProgress} size={260} />}
        />
      ) : (
        <AbsoluteFill
          style={{ justifyContent: "center", alignItems: "center", opacity: diagramOpacity }}
        >
          <BodyDiagram scanProgress={scanProgress} size={300} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
