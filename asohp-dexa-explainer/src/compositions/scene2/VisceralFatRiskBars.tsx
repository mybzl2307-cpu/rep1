import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, FONT_KINETIC, enterSpring } from "../../theme";

// STAT 3 -- Visceral Fat & Mortality Risk (Scene 2)
// "Adults in the highest visceral fat risk category face up to a 4.9x
// higher risk of all-cause mortality compared to the lowest risk
// category" -- JAHA, METS-VF measure.
//
// Four quartile bars rise left to right, colour shifting gold -> amber as
// height increases. The final bar gets an emphasis pulse plus the
// "4.9X HIGHER RISK" stamp.
const QUARTILES = ["Q1", "Q2", "Q3", "Q4"];
const HEIGHT_FRACTION = [0.22, 0.42, 0.68, 1];

const BAR_WIDTH = 150;
const BAR_GAP = 64;
const MAX_BAR_HEIGHT = 480;
const STAGGER = 20;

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

const RiskBar: React.FC<{ index: number; fraction: number; isFinal: boolean }> = ({
  index,
  fraction,
  isFinal,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const delay = index * STAGGER;
  const localFrame = frame - delay;
  const entrance = enterSpring(Math.max(localFrame, 0), fps);
  const active = localFrame > 0;
  const height = interpolate(active ? entrance : 0, [0, 1], [0, MAX_BAR_HEIGHT * fraction]);
  const color = lerpColor(COLORS.gold, COLORS.amber, index / (QUARTILES.length - 1));

  // A gentle emphasis pulse on the final (highest-risk) bar once it has
  // settled, rather than a one-shot animation -- keeps it feeling "alive".
  const pulseStart = delay + 30;
  const pulse =
    isFinal && frame > pulseStart
      ? 1 + Math.sin((frame - pulseStart) / 6) * 0.03
      : 1;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: BAR_WIDTH }}>
      <div style={{ height: MAX_BAR_HEIGHT, display: "flex", alignItems: "flex-end" }}>
        <div
          style={{
            width: BAR_WIDTH,
            height,
            backgroundColor: color,
            borderRadius: "6px 6px 0 0",
            transform: `scale(${pulse})`,
            transformOrigin: "bottom center",
          }}
        />
      </div>
      <div
        style={{
          marginTop: 18,
          fontFamily: FONT_BODY,
          fontWeight: 700,
          fontSize: 28,
          color: COLORS.white,
          opacity: active ? 1 : 0.25,
        }}
      >
        {QUARTILES[index]}
      </div>
    </div>
  );
};

export const VisceralFatRiskBars: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const finalBarDelay = (QUARTILES.length - 1) * STAGGER;
  const stampEntrance = enterSpring(Math.max(frame - finalBarDelay - 20, 0), fps);
  const stampOpacity = interpolate(stampEntrance, [0, 1], [0, 1], { extrapolateRight: "clamp" });
  const stampScale = interpolate(stampEntrance, [0, 1], [0.6, 1]);

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 44 }}>
        <div
          style={{
            fontFamily: FONT_KINETIC,
            fontWeight: 700,
            fontSize: 32,
            color: COLORS.white,
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            opacity: 0.85,
          }}
        >
          Visceral fat risk quartile
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: BAR_GAP }}>
          {QUARTILES.map((_, i) => (
            <RiskBar key={i} index={i} fraction={HEIGHT_FRACTION[i]} isFinal={i === QUARTILES.length - 1} />
          ))}
        </div>
        <div
          style={{
            fontFamily: FONT_KINETIC,
            fontWeight: 700,
            fontSize: 64,
            color: COLORS.amber,
            opacity: stampOpacity,
            transform: `scale(${stampScale})`,
          }}
        >
          4.9X HIGHER RISK
        </div>
      </div>
    </AbsoluteFill>
  );
};
