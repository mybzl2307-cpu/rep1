import React from "react";
import {
  AbsoluteFill,
  interpolate,
  OffthreadVideo,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT_BODY, enterSpring } from "../theme";

// The Vox "proof box": real footage inserted as a bordered rectangle over a
// still-animating graphic, rather than cutting to full-screen. Slides in
// from the right, holds, slides back out.

const SLIDE_FRAMES = 18;

export type ProofBoxProps = {
  // Path relative to /public (e.g. "clips/patrick_visceral_danger.mp4").
  // Leave undefined until the real trimmed clip is dropped in -- renders a
  // labeled placeholder card instead so timing/motion can still be reviewed.
  videoSrc?: string;
  speakerName: string;
  quoteText: string;
  durationInFrames: number;
  lowerThirdLabel?: string;
  lowerThirdColor?: string;
  muted?: boolean;
};

export const ProofBox: React.FC<ProofBoxProps> = ({
  videoSrc,
  speakerName,
  quoteText,
  durationInFrames,
  lowerThirdLabel,
  lowerThirdColor = COLORS.gold,
  muted = false,
}) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  const entrance = enterSpring(frame, fps);
  const framesUntilEnd = durationInFrames - frame;
  const exitProgress = interpolate(
    framesUntilEnd,
    [0, SLIDE_FRAMES],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const boxWidth = width * 0.36;
  const travel = boxWidth + 100;
  const translateXIn = interpolate(entrance, [0, 1], [travel, 0]);
  const translateXOut = interpolate(exitProgress, [0, 1], [0, travel]);

  return (
    <AbsoluteFill
      style={{ justifyContent: "flex-end", alignItems: "flex-end", padding: 64 }}
    >
      <div
        style={{
          transform: `translateX(${translateXIn + translateXOut}px)`,
          width: boxWidth,
          border: `3px solid ${COLORS.white}`,
          borderRadius: 8,
          overflow: "hidden",
          backgroundColor: "#000814",
          boxShadow: "0 24px 64px rgba(0,0,0,0.55)",
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            aspectRatio: "16 / 9",
            backgroundColor: "#04101f",
          }}
        >
          {videoSrc ? (
            <OffthreadVideo
              src={staticFile(videoSrc)}
              muted={muted}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : (
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                padding: 28,
                gap: 14,
                textAlign: "center",
              }}
            >
              <span
                style={{
                  fontFamily: FONT_BODY,
                  fontWeight: 700,
                  fontSize: 18,
                  color: COLORS.gold,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                }}
              >
                Clip pending — {speakerName}
              </span>
              <span
                style={{
                  fontFamily: FONT_BODY,
                  fontWeight: 400,
                  fontSize: 17,
                  color: COLORS.white,
                  lineHeight: 1.45,
                }}
              >
                &ldquo;{quoteText}&rdquo;
              </span>
            </div>
          )}
        </div>
        {lowerThirdLabel && (
          <div style={{ padding: "10px 18px", backgroundColor: lowerThirdColor }}>
            <span
              style={{
                fontFamily: FONT_BODY,
                fontWeight: 700,
                fontSize: 16,
                color: COLORS.navy,
                letterSpacing: "0.04em",
              }}
            >
              {lowerThirdLabel.toUpperCase()}
            </span>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
