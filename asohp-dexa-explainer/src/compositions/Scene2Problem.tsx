import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { COLORS } from "../theme";
import { Caption } from "../components/Caption";
import { ProofBox } from "../components/ProofBox";
import { BoneDensityStat } from "./scene2/BoneDensityStat";
import { MuscleLossBarChart } from "./scene2/MuscleLossBarChart";
import { BellCurveReveal } from "./scene2/BellCurveReveal";
import { VisceralFatRiskBars } from "./scene2/VisceralFatRiskBars";

// SCENE 2 -- THE PROBLEM -- 0:18-1:00 (42s)
//
// The densest scene in the video: three data visualizations plus two
// expert clips. Built as three roughly-equal beats (one per stat moment),
// each its own <Sequence> so it can be retimed independently, per the
// production doc's own pacing note. Caption/proof-box timings below are a
// first-pass estimate from the script's cadence -- exact cut points get
// refined once real VO audio + forced alignment exist (same caveat as
// Scene 1).

const BEAT = 420; // 14s per beat @ 30fps
export const SCENE2_DURATION_IN_FRAMES = BEAT * 3; // 1260 frames = 42s

export const Scene2Problem: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.navy }}>
      {/* BEAT 1 (0-419): invisible threats -> bone density stat */}
      <Sequence  durationInFrames={BEAT} layout="none">
        <Sequence  durationInFrames={100} layout="none">
          <Caption text="THE MOST SERIOUS HEALTH THREATS ARE INVISIBLE." durationInFrames={100} />
        </Sequence>
        <Sequence from={100} durationInFrames={110} layout="none">
          <Caption text="VISCERAL FAT. MUSCLE LOSS. DECLINING BONE DENSITY." durationInFrames={110} />
        </Sequence>
        <Sequence from={220} durationInFrames={110} layout="none">
          <Caption text="THESE THINGS DON'T ANNOUNCE THEMSELVES." durationInFrames={110} />
        </Sequence>
        <Sequence from={60} durationInFrames={150} layout="none">
          <ProofBox
            speakerName="Dr Rhonda Patrick"
            quoteText="Visceral fat cannot be detected by looking at someone."
            durationInFrames={150}
          />
        </Sequence>
        <Sequence from={180} durationInFrames={BEAT - 180} layout="none">
          <BoneDensityStat />
        </Sequence>
      </Sequence>

      {/* BEAT 2 (420-839): muscle loss over decades */}
      <Sequence from={BEAT} durationInFrames={BEAT} layout="none">
        <Sequence  durationInFrames={110} layout="none">
          <Caption text="THEY DEVELOP SILENTLY. OVER YEARS." durationInFrames={110} />
        </Sequence>
        <Sequence from={130} durationInFrames={100} layout="none">
          <Caption text="AND HERE'S THE PART NOBODY TELLS YOU —" durationInFrames={100} />
        </Sequence>
        <Sequence from={40} durationInFrames={BEAT - 40} layout="none">
          <MuscleLossBarChart />
        </Sequence>
        <Sequence from={230} durationInFrames={BEAT - 230} layout="none">
          <ProofBox
            speakerName="Peter Attia"
            quoteText="Visceral fat is one of the strongest predictors of cardiovascular risk we have."
            durationInFrames={BEAT - 230}
            lowerThirdLabel="Dr Peter Attia — Author, Outlive"
            lowerThirdColor={COLORS.amber}
          />
        </Sequence>
      </Sequence>

      {/* BEAT 3 (840-1259): average isn't safe -> 4.9x risk */}
      <Sequence from={BEAT * 2} durationInFrames={BEAT} layout="none">
        <Sequence  durationInFrames={110} layout="none">
          <Caption text="BY THE TIME MOST PEOPLE FIND OUT... IT'S ALREADY BEEN HAPPENING FOR A LONG TIME." durationInFrames={110} />
        </Sequence>
        <Sequence from={20} durationInFrames={210} layout="none">
          <BellCurveReveal />
        </Sequence>
        <Sequence from={230} durationInFrames={BEAT - 230} layout="none">
          <VisceralFatRiskBars />
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};
