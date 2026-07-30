import React from "react";
import { interpolate } from "remotion";
import { COLORS } from "../theme";

// Reusable simplified front-facing body silhouette (Vox diagrammatic
// style -- flat outline, not photographic). Built from Scene 3 as the
// "gold standard" scan visual; Scene 4 reuses it in miniature as a
// recurring corner badge, hence the plain scanProgress/size API rather
// than anything Scene-3-specific.
//
// Geometry (300x640 viewBox): head circle, torso capsule, two arm
// capsules, two leg capsules.
const VIEW_W = 300;
const VIEW_H = 640;
const BODY_TOP = 15; // top of head
const TORSO_TOP = 125; // top of torso/arms band
const TORSO_BOTTOM = 345; // bottom of torso, top of legs
const BODY_BOTTOM = 615; // bottom of legs

export type BodyDiagramProps = {
  // 0-1: sweeps a scan line top-to-bottom and progressively reveals the
  // fat/muscle/bone colour coding. Defaults to 1 (fully revealed, static)
  // so the component drops in anywhere as a finished motif.
  scanProgress?: number;
  size?: number; // rendered width in px; height follows the 300:640 ratio
};

export const BodyDiagram: React.FC<BodyDiagramProps> = ({
  scanProgress = 1,
  size = 300,
}) => {
  const scanY = interpolate(scanProgress, [0, 1], [BODY_TOP, BODY_BOTTOM]);
  const fatOpacity = interpolate(scanY, [TORSO_TOP, TORSO_BOTTOM], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const muscleOpacity = interpolate(scanY, [TORSO_TOP, BODY_BOTTOM], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const boneEmphasis = interpolate(scanProgress, [0.92, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scanLineOpacity = interpolate(scanProgress, [0, 0.03, 0.97, 1], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const boneStroke = COLORS.white;
  const boneStrokeWidth = 3 + boneEmphasis * 1.5;
  const boneOpacity = 0.55 + boneEmphasis * 0.45;

  return (
    <svg
      width={size}
      height={(size * VIEW_H) / VIEW_W}
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
    >
      {/* muscle: arms + legs */}
      <g fill={COLORS.gold} opacity={muscleOpacity * 0.85}>
        <rect x={45} y={150} width={42} height={190} rx={21} />
        <rect x={213} y={150} width={42} height={190} rx={21} />
        <rect x={100} y={345} width={48} height={270} rx={24} />
        <rect x={152} y={345} width={48} height={270} rx={24} />
      </g>

      {/* fat: abdominal / torso core */}
      <ellipse
        cx={150}
        cy={260}
        rx={48}
        ry={95}
        fill={COLORS.amber}
        opacity={fatOpacity * 0.8}
      />

      {/* bone: base skeletal outline, emphasized once the scan completes */}
      <g fill="none" stroke={boneStroke} strokeWidth={boneStrokeWidth} opacity={boneOpacity}>
        <circle cx={150} cy={60} r={45} />
        <rect x={95} y={125} width={110} height={220} rx={40} />
        <rect x={45} y={150} width={42} height={190} rx={21} />
        <rect x={213} y={150} width={42} height={190} rx={21} />
        <rect x={100} y={345} width={48} height={270} rx={24} />
        <rect x={152} y={345} width={48} height={270} rx={24} />
      </g>

      {/* scanning line sweep */}
      {scanLineOpacity > 0 && (
        <line
          x1={20}
          x2={VIEW_W - 20}
          y1={scanY}
          y2={scanY}
          stroke={COLORS.amber}
          strokeWidth={4}
          opacity={scanLineOpacity}
        />
      )}
    </svg>
  );
};
