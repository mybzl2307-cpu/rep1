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

// "Real footage validates the diagram in real time" -- left half is real
// scan footage, right half keeps an animated graphic running in sync.
export const SplitScreen: React.FC<{
  videoSrc?: string; // path relative to /public; undefined = placeholder card
  speakerName: string;
  quoteText: string;
  muted?: boolean;
  right: React.ReactNode;
}> = ({ videoSrc, speakerName, quoteText, muted = true, right }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entrance = enterSpring(frame, fps);
  const opacity = interpolate(entrance, [0, 1], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ flexDirection: "row", opacity }}>
      <div
        style={{
          width: "50%",
          height: "100%",
          position: "relative",
          borderRight: `2px solid ${COLORS.white}`,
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
              padding: 40,
              gap: 16,
              textAlign: "center",
            }}
          >
            <span
              style={{
                fontFamily: FONT_BODY,
                fontWeight: 700,
                fontSize: 20,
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
                fontSize: 18,
                color: COLORS.white,
                lineHeight: 1.5,
              }}
            >
              {quoteText}
            </span>
          </div>
        )}
      </div>
      <div
        style={{
          width: "50%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {right}
      </div>
    </AbsoluteFill>
  );
};
