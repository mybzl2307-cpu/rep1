import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, FONT_KINETIC, enterSpring } from "../../theme";

// STAT 2 -- Muscle Loss (Scene 2)
// "Adults lose 3-8% of muscle mass per decade after age 30, accelerating
// sharply after age 60" -- Cleveland Clinic / Harvard Health / Mayo Clinic.
//
// Retained-mass fractions below are a representative visual curve built
// from that range (a steady ~4-6%/decade loss, steepening to ~12% after
// 60) -- not a literal per-decade figure from the source, since the
// source only gives a range plus a post-60 acceleration.
const DECADES = ["30s", "40s", "50s", "60s", "70s"];
const RETAINED_FRACTION = [1, 0.96, 0.912, 0.857, 0.754];

const BAR_WIDTH = 130;
const BAR_GAP = 56;
const MAX_BAR_HEIGHT = 460;
const STAGGER = 22;

const lerpColor = (a: string, b: string, t: number) => {
  const parse = (hex: string) => [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16),
  ];
  const [ar, ag, ab] = parse(a);
  const [br, bg, bb] = parse(b);
  const r = Math.round(ar + (br - ar) * t);
  const g = Math.round(ag + (bg - ag) * t);
  const bl = Math.round(ab + (bb - ab) * t);
  return `rgb(${r}, ${g}, ${bl})`;
};

const Bar: React.FC<{ index: number; fraction: number }> = ({ index, fraction }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const delay = index * STAGGER;
  const entrance = enterSpring(Math.max(frame - delay, 0), fps);
  const active = frame - delay > 0;
  const height = interpolate(active ? entrance : 0, [0, 1], [0, MAX_BAR_HEIGHT * fraction]);
  const color = lerpColor(COLORS.gold, COLORS.amber, index / (DECADES.length - 1));

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: BAR_WIDTH }}>
      <div style={{ height: MAX_BAR_HEIGHT, display: "flex", alignItems: "flex-end" }}>
        <div
          style={{
            width: BAR_WIDTH,
            height,
            backgroundColor: color,
            borderRadius: "6px 6px 0 0",
          }}
        />
      </div>
      <div
        style={{
          marginTop: 18,
          fontFamily: FONT_BODY,
          fontWeight: 700,
          fontSize: 30,
          color: COLORS.white,
          opacity: active ? 1 : 0.25,
        }}
      >
        {DECADES[index]}
      </div>
    </div>
  );
};

export const MuscleLossBarChart: React.FC = () => {
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 36 }}>
        <div
          style={{
            fontFamily: FONT_KINETIC,
            fontWeight: 700,
            fontSize: 34,
            color: COLORS.white,
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            opacity: 0.85,
          }}
        >
          Muscle mass, by decade
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            gap: BAR_GAP,
            borderBottom: `2px solid ${COLORS.white}`,
            paddingBottom: 2,
          }}
        >
          {DECADES.map((_, i) => (
            <Bar key={i} index={i} fraction={RETAINED_FRACTION[i]} />
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
