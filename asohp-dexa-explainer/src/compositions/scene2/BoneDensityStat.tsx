import React from "react";
import { AbsoluteFill } from "remotion";
import { IconArray } from "../../components/IconArray";

// STAT 1 -- Bone Density Risk (Scene 2)
// "1 in 2 women and 1 in 4 men over age 50 will break a bone due to
// osteoporosis" -- National Osteoporosis Foundation / BHOF.
export const BoneDensityStat: React.FC = () => {
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <IconArray
        groups={[
          {
            total: 2,
            highlighted: 1,
            numerator: 1,
            denominatorLabel: "2 WOMEN",
            delayFrames: 0,
          },
          {
            total: 4,
            highlighted: 1,
            numerator: 1,
            denominatorLabel: "4 MEN",
            delayFrames: 20,
          },
        ]}
      />
    </AbsoluteFill>
  );
};
