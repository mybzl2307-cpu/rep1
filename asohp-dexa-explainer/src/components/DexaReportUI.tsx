import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, FONT_KINETIC, enterSpring } from "../theme";
import { BodyDiagram } from "./BodyDiagram";

// Premium procedural DEXA report screen -- built from the *composition* of
// the uploaded reference mockup (body thumbnail + T/Z-score readouts + two
// trend graphs + scan-metadata footer), not from the image file itself.
// The sample clinical values below are illustrative report chrome (what a
// real report's UI looks like), not a claim sourced from the production
// doc's stat bank.

const GRAPH_W = 260;
const GRAPH_H = 52;

const graphPoints = (values: number[]) => {
  const step = GRAPH_W / (values.length - 1);
  const max = Math.max(...values);
  const min = Math.min(...values);
  return values.map((v, i): [number, number] => {
    const x = i * step;
    const y = GRAPH_H - ((v - min) / (max - min || 1)) * (GRAPH_H - 10) - 5;
    return [x, y];
  });
};

const pointsToPath = (points: [number, number][]) =>
  points.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

const pointsLength = (points: [number, number][]) => {
  let length = 0;
  for (let i = 1; i < points.length; i++) {
    length += Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
  }
  return length;
};

const MiniLineGraph: React.FC<{ title: string; values: number[]; color: string; delay: number }> = ({
  title,
  values,
  color,
  delay,
}) => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame, [delay, delay + 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const points = graphPoints(values);
  const d = pointsToPath(points);
  const len = pointsLength(points);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <span
        style={{
          fontFamily: FONT_BODY,
          fontWeight: 700,
          fontSize: 13,
          color: COLORS.white,
          opacity: 0.7,
          textTransform: "uppercase",
          letterSpacing: "0.06em",
        }}
      >
        {title}
      </span>
      <svg width={GRAPH_W} height={GRAPH_H}>
        <line x1={0} y1={GRAPH_H - 5} x2={GRAPH_W} y2={GRAPH_H - 5} stroke={COLORS.white} strokeOpacity={0.15} strokeWidth={1} />
        <path
          d={d}
          fill="none"
          stroke={color}
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeDasharray={len}
          strokeDashoffset={len * (1 - draw)}
        />
      </svg>
    </div>
  );
};

const StatRow: React.FC<{ label: string; value: string; delay: number }> = ({ label, value, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entrance = enterSpring(Math.max(frame - delay, 0), fps);
  const opacity = interpolate(entrance, [0, 1], [0, 1], { extrapolateRight: "clamp" });
  const translateX = interpolate(entrance, [0, 1], [-16, 0]);

  return (
    <div style={{ display: "flex", justifyContent: "space-between", gap: 10, opacity, transform: `translateX(${translateX}px)` }}>
      <span style={{ fontFamily: FONT_BODY, fontWeight: 400, fontSize: 12, color: COLORS.white, opacity: 0.65, whiteSpace: "nowrap" }}>
        {label}
      </span>
      <span style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 13, color: COLORS.gold, whiteSpace: "nowrap" }}>{value}</span>
    </div>
  );
};

export const DexaReportUI: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const headerEntrance = enterSpring(frame, fps);
  const headerOpacity = interpolate(headerEntrance, [0, 1], [0, 1], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "16px 22px",
        gap: 10,
        background: `linear-gradient(160deg, #0d1f36, ${COLORS.navy})`,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", opacity: headerOpacity }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: COLORS.gold }} />
          <span style={{ fontFamily: FONT_KINETIC, fontWeight: 700, fontSize: 17, color: COLORS.white, letterSpacing: "0.04em" }}>
            SCAN COMPLETE
          </span>
        </div>
        <span style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 11, color: COLORS.gold, letterSpacing: "0.08em" }}>
          DEXA RESULTS
        </span>
      </div>

      <div style={{ display: "flex", flex: 1, minHeight: 0, gap: 24 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, width: 170, flexShrink: 0 }}>
          <BodyDiagram scanProgress={1} size={80} />
          <div style={{ display: "flex", flexDirection: "column", gap: 6, width: "100%" }}>
            <StatRow label="T-SCORE (L1–L4)" value="-0.8" delay={20} />
            <StatRow label="BMD" value="1.25 G/CM²" delay={30} />
            <StatRow label="Z-SCORE" value="+0.3" delay={40} />
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
          <MiniLineGraph title="BMD over time" values={[1, 0.97, 0.95, 0.93, 0.9]} color={COLORS.white} delay={30} />
          <MiniLineGraph title="Age-related trends" values={[1, 0.9, 0.78, 0.62, 0.5]} color={COLORS.amber} delay={50} />
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", opacity: 0.55, flexShrink: 0 }}>
        <span style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 11, color: COLORS.white, letterSpacing: "0.05em" }}>
          SCAN DURATION: 10 MIN
        </span>
        <span style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 11, color: COLORS.white, letterSpacing: "0.05em" }}>
          DEVICE STATUS: OPTIMIZED
        </span>
      </div>
    </div>
  );
};
