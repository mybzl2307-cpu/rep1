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

// The crack is drawn as a set of rays fired outward from the origin, each
// bent slightly at its midpoint (perpendicular offset) so it reads as a
// jagged fracture rather than a straight line -- modelled on a shattered-
// glass impact point, mixed near-horizontal and steep rays for an
// asymmetric "starburst" silhouette.
type CrackRay = { angle: number; length: number; jitter: number; strokeWidth: number };

const CRACK_RAYS: CrackRay[] = [
  { angle: -8, length: 260, jitter: 14, strokeWidth: 2.2 },
  { angle: 6, length: 300, jitter: 18, strokeWidth: 2.6 },
  { angle: -28, length: 150, jitter: 10, strokeWidth: 1.6 },
  { angle: 24, length: 170, jitter: 12, strokeWidth: 1.8 },
  { angle: -55, length: 110, jitter: 8, strokeWidth: 1.2 },
  { angle: 50, length: 120, jitter: 9, strokeWidth: 1.3 },
  { angle: 172, length: 240, jitter: 16, strokeWidth: 2.2 },
  { angle: -172, length: 260, jitter: 14, strokeWidth: 2.4 },
  { angle: 200, length: 130, jitter: 10, strokeWidth: 1.4 },
  { angle: -145, length: 90, jitter: 6, strokeWidth: 1 },
];

const rayPath = (ray: CrackRay, index: number) => {
  const rad = (ray.angle * Math.PI) / 180;
  const dirX = Math.cos(rad);
  const dirY = Math.sin(rad);
  const perpX = -dirY;
  const perpY = dirX;
  const jitterSign = index % 2 === 0 ? 1 : -1;

  const midX = dirX * ray.length * 0.55 + perpX * ray.jitter * jitterSign;
  const midY = dirY * ray.length * 0.55 + perpY * ray.jitter * jitterSign;
  const endX = dirX * ray.length;
  const endY = dirY * ray.length;

  return `M0,0 Q${midX.toFixed(1)},${midY.toFixed(1)} ${endX.toFixed(1)},${endY.toFixed(1)}`;
};

// Replaces the old code-only RGB-split placeholder: a glass-fracture
// starburst that snaps in over "ASSUMPTION.", flickers briefly (the
// "glitch"), then settles to a persistent crack for the rest of the hold.
const CrackGlitchOverlay: React.FC<{ frame: number }> = ({ frame }) => {
  const growth = interpolate(frame, [0, 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const inGlitchWindow = frame < GLITCH_DURATION;
  const flicker = inGlitchWindow
    ? 0.5 + 0.5 * Math.abs(Math.sin(frame * 2.3 + noise(frame) * 6))
    : 1;
  const settledOpacity = interpolate(
    frame,
    [GLITCH_DURATION, GLITCH_DURATION + 10],
    [1, 0.6],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const opacity = growth * flicker * settledOpacity;

  const jitterX = inGlitchWindow ? (noise(frame * 1.7) - 0.5) * 10 : 0;
  const jitterY = inGlitchWindow ? (noise(frame * 2.9) - 0.5) * 6 : 0;

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        mixBlendMode: "screen",
        opacity,
        pointerEvents: "none",
      }}
    >
      <svg
        width={640}
        height={640}
        viewBox="-320 -320 640 640"
        style={{ transform: `translate(${jitterX}px, ${jitterY}px)`, overflow: "visible" }}
      >
        <defs>
          <filter id="crack-glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="crack-dust" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={COLORS.white} stopOpacity={0.55} />
            <stop offset="100%" stopColor={COLORS.white} stopOpacity={0} />
          </radialGradient>
        </defs>
        <circle cx={0} cy={0} r={28 * growth} fill="url(#crack-dust)" />
        <g
          filter="url(#crack-glow)"
          style={{ transform: `scale(${growth})`, transformOrigin: "0px 0px" }}
        >
          {CRACK_RAYS.map((ray, i) => (
            <path
              key={i}
              d={rayPath(ray, i)}
              fill="none"
              stroke={i % 3 === 0 ? COLORS.white : COLORS.gold}
              strokeWidth={ray.strokeWidth}
              strokeLinecap="round"
              opacity={0.85}
            />
          ))}
        </g>
        {CRACK_RAYS.filter((_, i) => i % 2 === 0).map((ray, i) => {
          const rad = (ray.angle * Math.PI) / 180;
          const t = 0.3 + (i % 3) * 0.12;
          return (
            <circle
              key={`spark-${i}`}
              cx={Math.cos(rad) * ray.length * t}
              cy={Math.sin(rad) * ray.length * t}
              r={1.6}
              fill={COLORS.white}
              opacity={0.9 * growth}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

// Fine SVG-noise grain, present for the entire scene so the flat navy
// colour-block doesn't read as a sterile digital rectangle for 18 straight
// seconds. Reseeded every couple of frames so it flickers like real film
// grain rather than sitting there as a static texture (deterministic --
// derived from the frame number, not Math.random(), per Remotion's rules).
const FilmGrainOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const seed = Math.floor(frame / 2) % 97;

  return (
    <AbsoluteFill style={{ mixBlendMode: "screen", opacity: 0.11, pointerEvents: "none" }}>
      <svg width="100%" height="100%">
        <filter id="scene1-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency={0.85}
            numOctaves={2}
            seed={seed}
            stitchTiles="stitch"
            result="noise"
          />
          <feColorMatrix
            in="noise"
            type="matrix"
            values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.6 0"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#scene1-grain)" />
      </svg>
    </AbsoluteFill>
  );
};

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
      <CrackGlitchOverlay frame={frame} />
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
      <FilmGrainOverlay />
    </AbsoluteFill>
  );
};
