import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, enterSpring } from "../theme";

const EXIT_FRAMES = 12;

// Smaller supporting-caption typography for scenes where the data
// visualization is the star, not the type -- per the visual system spec,
// bold Inter reinforcing spoken lines rather than filling the frame.
export const Caption: React.FC<{
  text: string;
  durationInFrames: number;
  color?: string;
}> = ({ text, durationInFrames, color = COLORS.white }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = enterSpring(frame, fps);
  const framesUntilEnd = durationInFrames - frame;
  const exitOpacity = interpolate(framesUntilEnd, [0, EXIT_FRAMES], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(entrance, [0, 1], [24, 0]);
  const entranceOpacity = interpolate(entrance, [0, 1], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: 90 }}>
      <div
        style={{
          fontFamily: FONT_BODY,
          fontWeight: 700,
          fontSize: 46,
          color,
          textAlign: "center",
          maxWidth: 1500,
          lineHeight: 1.3,
          letterSpacing: "0.005em",
          transform: `translateY(${translateY}px)`,
          opacity: entranceOpacity * exitOpacity,
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};
