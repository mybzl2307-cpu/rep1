import React from "react";
import { LucideIcon } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, FONT_KINETIC, enterSpring } from "../theme";

// One of the three "data pillar" cards the body diagram splits into --
// FAT / MUSCLE / BONE -- each popping in with a spring as its voiceover
// line lands. Renders as a plain centered block; the caller wraps it in
// its own full-frame centering container (e.g. AbsoluteFill) and this
// component's translateX slides it out to its resting position from
// there.
export const DataPillarCard: React.FC<{
  icon: LucideIcon;
  label: string;
  sublabel?: string;
  color: string;
  direction: "left" | "center" | "right";
  // Skip the entrance animation and render already settled -- used when
  // a card carries over from an earlier beat/Sequence and shouldn't
  // replay its pop-in.
  instant?: boolean;
}> = ({ icon: Icon, label, sublabel, color, direction, instant = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entrance = instant ? 1 : enterSpring(frame, fps);

  // Cards start coincident with the (centred) body diagram and slide out
  // to their resting slot as they settle -- 0 at entrance, travelX at rest.
  const travelX = direction === "left" ? -420 : direction === "right" ? 420 : 0;
  const translateX = interpolate(entrance, [0, 1], [0, travelX]);
  const scale = interpolate(entrance, [0, 1], [0.5, 1]);
  const opacity = interpolate(entrance, [0, 1], [0, 1], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        transform: `translateX(${translateX}px) scale(${scale})`,
        opacity,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
        width: 300,
      }}
    >
      <div
        style={{
          width: 120,
          height: 120,
          borderRadius: "50%",
          border: `3px solid ${color}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Icon size={56} color={color} strokeWidth={2} />
      </div>
      <div
        style={{
          fontFamily: FONT_KINETIC,
          fontWeight: 700,
          fontSize: 40,
          color: COLORS.white,
          letterSpacing: "0.03em",
        }}
      >
        {label}
      </div>
      {sublabel && (
        <div
          style={{
            fontFamily: FONT_BODY,
            fontWeight: 700,
            fontSize: 20,
            color,
            textTransform: "uppercase",
            letterSpacing: "0.06em",
          }}
        >
          {sublabel}
        </div>
      )}
    </div>
  );
};
