import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";
import { COLORS, FONT_KINETIC, SNAP_SPRING_CONFIG } from "../theme";

// SCENE 1 -- THE HOOK -- 0:00-0:18
//
// Pure kinetic typography, no B-roll, no clips. Phrases snap in with a
// spring overshoot, hold, then get pushed up and off screen by the next
// phrase. The final word ("assumption") fills the frame in amber with a
// short glitch flicker as the pattern-interrupt beat of the scene.

const EXIT_DURATION = 14;

type Phrase = {
  text: string;
  durationInFrames: number;
  fontSize?: number;
};

const PHRASES: Phrase[] = [
  { text: "YOU THINK", durationInFrames: 45 },
  { text: "YOU'RE HEALTHY.", durationInFrames: 55 },
  { text: "YOU EXERCISE.", durationInFrames: 45 },
  { text: "YOU EAT WELL.", durationInFrames: 45 },
  { text: "YOU FEEL FINE.", durationInFrames: 50 },
  { text: "BUT WHAT IF EVERYTHING", durationInFrames: 50 },
  { text: "YOU THINK YOU KNOW", durationInFrames: 50 },
  { text: "ABOUT YOUR BODY...", durationInFrames: 55 },
  { text: "IS JUST AN", durationInFrames: 40 },
];

const ASSUMPTION_DURATION = 105;

export const SCENE1_DURATION_IN_FRAMES =
  PHRASES.reduce((sum, p) => sum + p.durationInFrames, 0) +
  ASSUMPTION_DURATION;

const KineticPhrase: React.FC<{ text: string; durationInFrames: number }> = ({
  text,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: SNAP_SPRING_CONFIG,
  });

  const framesUntilEnd = durationInFrames - frame;
  const exitProgress = interpolate(framesUntilEnd, [0, EXIT_DURATION], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const translateYIn = interpolate(entrance, [0, 1], [70, 0]);
  const translateYOut = interpolate(exitProgress, [0, 1], [0, -160]);
  const opacityOut = interpolate(exitProgress, [0, 1], [1, 0]);
  const scale = interpolate(entrance, [0, 1], [0.85, 1]);

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          fontFamily: FONT_KINETIC,
          fontWeight: 700,
          fontSize: 110,
          color: COLORS.white,
          textAlign: "center",
          padding: "0 120px",
          lineHeight: 1.1,
          letterSpacing: "-0.01em",
          transform: `translateY(${translateYIn + translateYOut}px) scale(${scale})`,
          opacity: opacityOut,
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};

// A tiny deterministic pseudo-random generator seeded by frame number, so
// the glitch jitter is reproducible across renders instead of relying on
// Math.random() (which Remotion explicitly disallows for this reason).
const noise = (seed: number) => {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

const GLITCH_DURATION = 14;

const AssumptionReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: SNAP_SPRING_CONFIG,
  });

  const scale = interpolate(entrance, [0, 1], [0.6, 1]);
  const opacity = interpolate(entrance, [0, 1], [0, 1], {
    extrapolateRight: "clamp",
  });

  const inGlitchWindow = frame < GLITCH_DURATION;
  const glitchDecay = inGlitchWindow
    ? interpolate(frame, [0, GLITCH_DURATION], [1, 0], {
        easing: Easing.out(Easing.quad),
      })
    : 0;
  const jitterX = inGlitchWindow ? (noise(frame) - 0.5) * 26 * glitchDecay : 0;
  const sliceOffset = inGlitchWindow
    ? (noise(frame * 3.1) - 0.5) * 40 * glitchDecay
    : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.navy,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          position: "relative",
          transform: `scale(${scale})`,
          opacity,
        }}
      >
        {inGlitchWindow && (
          <>
            <div
              aria-hidden
              style={{
                position: "absolute",
                inset: 0,
                fontFamily: FONT_KINETIC,
                fontWeight: 700,
                fontSize: 220,
                color: "#ff2d55",
                transform: `translateX(${jitterX - 6}px)`,
                opacity: 0.6 * glitchDecay,
                mixBlendMode: "screen",
              }}
            >
              ASSUMPTION.
            </div>
            <div
              aria-hidden
              style={{
                position: "absolute",
                inset: 0,
                fontFamily: FONT_KINETIC,
                fontWeight: 700,
                fontSize: 220,
                color: "#00e5ff",
                transform: `translateX(${jitterX + 6}px)`,
                opacity: 0.6 * glitchDecay,
                mixBlendMode: "screen",
              }}
            >
              ASSUMPTION.
            </div>
          </>
        )}
        <div
          style={{
            fontFamily: FONT_KINETIC,
            fontWeight: 700,
            fontSize: 220,
            color: COLORS.amber,
            transform: `translateX(${jitterX}px) skewX(${sliceOffset * 0.05}deg)`,
            letterSpacing: "-0.02em",
          }}
        >
          ASSUMPTION.
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Scene1Hook: React.FC = () => {
  let cursor = 0;
  const phraseSequences = PHRASES.map((phrase, i) => {
    const from = cursor;
    cursor += phrase.durationInFrames;
    return (
      <Sequence
        key={i}
        from={from}
        durationInFrames={phrase.durationInFrames}
        layout="none"
      >
        <KineticPhrase
          text={phrase.text}
          durationInFrames={phrase.durationInFrames}
        />
      </Sequence>
    );
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.navy }}>
      {phraseSequences}
      <Sequence from={cursor} durationInFrames={ASSUMPTION_DURATION} layout="none">
        <AssumptionReveal />
      </Sequence>
    </AbsoluteFill>
  );
};
