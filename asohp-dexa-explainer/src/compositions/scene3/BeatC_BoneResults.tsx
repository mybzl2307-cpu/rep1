import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { Bone, Percent, Dumbbell } from "lucide-react";
import { COLORS } from "../../theme";
import { Caption } from "../../components/Caption";
import { DataPillarCard } from "../../components/DataPillarCard";
import { DeviceFrame } from "../../components/DeviceFrame";
import { DexaReportUI } from "../../components/DexaReportUI";

// Beat C (frames 830-1199 of Scene 3): BONE completes the three-pillar
// set (FAT/MUSCLE carry over already-settled), then the procedural
// DEXA report screen drops in inside the illustrated tablet frame.
export const BeatC_BoneResults: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.navy }}>
      <Sequence durationInFrames={150} layout="none">
        <Caption text="YOUR BONE DENSITY — AN EARLY WARNING SYSTEM FOR OSTEOPOROSIS." durationInFrames={150} />
      </Sequence>

      <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: 210 }}>
        <DataPillarCard icon={Percent} label="FAT" color={COLORS.amber} direction="left" instant />
      </AbsoluteFill>
      <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: 210 }}>
        <DataPillarCard
          icon={Dumbbell}
          label="MUSCLE"
          sublabel="ALMI"
          color={COLORS.gold}
          direction="center"
          instant
        />
      </AbsoluteFill>
      <Sequence from={20} durationInFrames={350} layout="none">
        <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: 210 }}>
          <DataPillarCard icon={Bone} label="BONE" color={COLORS.white} direction="right" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={170} durationInFrames={200} layout="none">
        <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 50 }}>
          <DeviceFrame width={760}>
            <DexaReportUI />
          </DeviceFrame>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
