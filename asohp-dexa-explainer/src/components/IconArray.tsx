import React from "react";
import { User } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_KINETIC, enterSpring } from "../theme";

export type IconArrayGroup = {
  total: number;
  highlighted: number; // how many icons (from the left) render amber
  numerator: number; // counts up from 0 -- e.g. the "1" in "1 in 2 women"
  denominatorLabel: string; // e.g. "2 WOMEN"
  delayFrames?: number; // stagger this group's entrance within the array
};

const CountUpFraction: React.FC<{
  numerator: number;
  denominatorLabel: string;
  startFrame: number;
}> = ({ numerator, denominatorLabel, startFrame }) => {
  const frame = useCurrentFrame();
  const value = Math.round(
    interpolate(frame - startFrame, [0, 20], [0, numerator], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  return (
    <span style={{ fontFamily: FONT_KINETIC, fontWeight: 700, fontSize: 56, color: COLORS.white }}>
      {value} in {denominatorLabel}
    </span>
  );
};

const IconArrayRow: React.FC<{ group: IconArrayGroup; iconSize: number }> = ({
  group,
  iconSize,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const delay = group.delayFrames ?? 0;
  const localFrame = frame - delay;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
      <div style={{ display: "flex", gap: 14 }}>
        {Array.from({ length: group.total }).map((_, i) => {
          const iconDelay = i * 4;
          const iconEntrance = enterSpring(Math.max(localFrame - iconDelay, 0), fps);
          const scale = interpolate(iconEntrance, [0, 1], [0.4, 1]);
          const opacity = interpolate(iconEntrance, [0, 1], [0, 1], {
            extrapolateRight: "clamp",
          });
          const isHighlighted = i < group.highlighted;
          return (
            <div
              key={i}
              style={{
                transform: `scale(${localFrame - iconDelay > 0 ? scale : 0.4})`,
                opacity: localFrame - iconDelay > 0 ? opacity : 0,
              }}
            >
              <User
                size={iconSize}
                color={isHighlighted ? COLORS.amber : COLORS.white}
                strokeWidth={2}
                opacity={isHighlighted ? 1 : 0.35}
              />
            </div>
          );
        })}
      </div>
      <CountUpFraction
        numerator={group.numerator}
        denominatorLabel={group.denominatorLabel}
        startFrame={delay + group.total * 4 + 6}
      />
    </div>
  );
};

export const IconArray: React.FC<{ groups: IconArrayGroup[]; iconSize?: number }> = ({
  groups,
  iconSize = 72,
}) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 56, alignItems: "center" }}>
      {groups.map((group, gi) => (
        <IconArrayRow key={gi} group={group} iconSize={iconSize} />
      ))}
    </div>
  );
};
