import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { Percent, Dumbbell } from "lucide-react";
import { COLORS } from "../../theme";
import { Caption } from "../../components/Caption";
import { DataPillarCard } from "../../components/DataPillarCard";

// Beat B (frames 400-829 of Scene 3): the body diagram has split into
// three data-pillar cards. FAT and MUSCLE reveal here as their VO lines
// land; BONE's slot stays empty until Beat C.
export const BeatB_FatMuscle: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.navy }}>
      <Sequence  durationInFrames={110} layout="none">
        <Caption text="— YOU GET THREE THINGS MOST PEOPLE WILL NEVER KNOW ABOUT THEIR OWN BODY." durationInFrames={110} />
      </Sequence>
      <Sequence from={120} durationInFrames={140} layout="none">
        <Caption text="YOUR EXACT BODY FAT % — INCLUDING VISCERAL FAT." durationInFrames={140} />
      </Sequence>
      <Sequence from={270} durationInFrames={160} layout="none">
        <Caption text="YOUR MUSCLE MASS, BROKEN DOWN LIMB BY LIMB." durationInFrames={160} />
      </Sequence>

      <Sequence from={100} durationInFrames={330} layout="none">
        <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: 210 }}>
          <DataPillarCard icon={Percent} label="FAT" color={COLORS.amber} direction="left" />
        </AbsoluteFill>
      </Sequence>
      <Sequence from={260} durationInFrames={170} layout="none">
        <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: 210 }}>
          <DataPillarCard
            icon={Dumbbell}
            label="MUSCLE"
            sublabel="ALMI"
            color={COLORS.gold}
            direction="center"
          />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
