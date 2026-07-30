import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, enterSpring } from "../../theme";

// STAT 5 -- "Average isn't safe" (Scene 2)
// "A person with completely average total body fat for their age can
// still fall in the top 5% of cardiovascular disease risk, once visceral
// fat is measured separately" -- Dr Peter Attia, Outlive.
//
// A bell curve draws in with a marker at dead centre ("average"). A
// second, amber curve overlays it, and that same marker travels out to
// the far tail -- same person, different measure.

const VIEW_W = 980;
const VIEW_H = 320;
const PADDING_BOTTOM = 24;

const gaussian = (x: number, mean: number, sigma: number) =>
  Math.exp(-((x - mean) ** 2) / (2 * sigma * sigma));

const buildCurvePoints = (mean: number, sigma: number): [number, number][] => {
  const points: [number, number][] = [];
  for (let x = 0; x <= VIEW_W; x += 6) {
    const g = gaussian(x, mean, sigma);
    const y = VIEW_H - PADDING_BOTTOM - g * (VIEW_H - PADDING_BOTTOM - 20);
    points.push([x, y]);
  }
  return points;
};

const pathFromPoints = (points: [number, number][]) =>
  points.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x},${y}`).join(" ");

const polylineLength = (points: [number, number][]) => {
  let length = 0;
  for (let i = 1; i < points.length; i++) {
    const [x1, y1] = points[i - 1];
    const [x2, y2] = points[i];
    length += Math.hypot(x2 - x1, y2 - y1);
  }
  return length;
};

const curveY = (x: number, mean: number, sigma: number) =>
  VIEW_H - PADDING_BOTTOM - gaussian(x, mean, sigma) * (VIEW_H - PADDING_BOTTOM - 20);

const MEAN = VIEW_W / 2;
const SIGMA_POPULATION = 150;
const SIGMA_RISK = 115;
const AVERAGE_X = MEAN;
const TOP5_X = 830;

const populationPoints = buildCurvePoints(MEAN, SIGMA_POPULATION);
const riskPoints = buildCurvePoints(MEAN, SIGMA_RISK);
const populationPath = pathFromPoints(populationPoints);
const riskPath = pathFromPoints(riskPoints);
const populationLength = polylineLength(populationPoints);
const riskLength = polylineLength(riskPoints);

// Local beat timings, in frames, within this component's own Sequence.
const CURVE1_DRAW_END = 45;
const MARKER1_IN_END = 65;
const HOLD_END = 110;
const CURVE2_DRAW_END = 160;
const TRAVEL_END = 210;

export const BellCurveReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const curve1Draw = interpolate(frame, [0, CURVE1_DRAW_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const marker1Entrance = enterSpring(Math.max(frame - CURVE1_DRAW_END, 0), fps);

  const curve2Draw = interpolate(frame, [HOLD_END, CURVE2_DRAW_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const curve1FadeOut = interpolate(frame, [HOLD_END, CURVE2_DRAW_END], [1, 0.3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const travelProgress = interpolate(frame, [CURVE2_DRAW_END, TRAVEL_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const markerX = interpolate(travelProgress, [0, 1], [AVERAGE_X, TOP5_X]);
  const markerY = interpolate(
    travelProgress,
    [0, 1],
    [curveY(AVERAGE_X, MEAN, SIGMA_POPULATION), curveY(TOP5_X, MEAN, SIGMA_RISK)],
  );
  const markerColor = travelProgress < 0.5 ? COLORS.gold : COLORS.amber;

  const label1Opacity = interpolate(frame, [CURVE1_DRAW_END, MARKER1_IN_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }) * interpolate(frame, [HOLD_END, HOLD_END + 15], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const label2Opacity = interpolate(frame, [CURVE2_DRAW_END + 10, TRAVEL_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <svg width={VIEW_W} height={VIEW_H + 60} viewBox={`0 0 ${VIEW_W} ${VIEW_H + 60}`}>
        <line
          x1={0}
          y1={VIEW_H - PADDING_BOTTOM}
          x2={VIEW_W}
          y2={VIEW_H - PADDING_BOTTOM}
          stroke={COLORS.white}
          strokeOpacity={0.3}
          strokeWidth={2}
        />
        <path
          d={populationPath}
          fill="none"
          stroke={COLORS.white}
          strokeWidth={4}
          strokeOpacity={curve1FadeOut}
          strokeDasharray={populationLength}
          strokeDashoffset={populationLength * (1 - curve1Draw)}
        />
        <path
          d={riskPath}
          fill="none"
          stroke={COLORS.amber}
          strokeWidth={4}
          strokeDasharray={riskLength}
          strokeDashoffset={riskLength * (1 - curve2Draw)}
        />

        {marker1Entrance > 0 && (
          <g
            transform={`translate(${markerX}, ${markerY})`}
            opacity={interpolate(marker1Entrance, [0, 1], [0, 1], { extrapolateRight: "clamp" })}
          >
            <circle r={12} fill={markerColor} stroke={COLORS.navy} strokeWidth={3} />
          </g>
        )}

        <g opacity={label1Opacity}>
          <text
            x={AVERAGE_X}
            y={VIEW_H + 40}
            textAnchor="middle"
            fontFamily={FONT_BODY}
            fontWeight={700}
            fontSize={26}
            fill={COLORS.gold}
          >
            AVERAGE BODY FAT
          </text>
        </g>
        <g opacity={label2Opacity}>
          <text
            x={TOP5_X}
            y={VIEW_H + 40}
            textAnchor="middle"
            fontFamily={FONT_BODY}
            fontWeight={700}
            fontSize={26}
            fill={COLORS.amber}
          >
            TOP 5% CVD RISK
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
