import React from "react";
import {
  interpolate,
  OffthreadVideo,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT_BODY, enterSpring } from "../theme";

// Flat-illustrated tablet bezel the real results footage sits inside --
// "screen within a screen", reinforcing that this is a real, tangible
// report rather than an abstract graphic.
export const DeviceFrame: React.FC<{
  videoSrc?: string;
  speakerName: string;
  quoteText: string;
  muted?: boolean;
  width?: number;
}> = ({ videoSrc, speakerName, quoteText, muted = true, width = 720 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entrance = enterSpring(frame, fps);
  const scale = interpolate(entrance, [0, 1], [0.7, 1]);
  const opacity = interpolate(entrance, [0, 1], [0, 1], { extrapolateRight: "clamp" });
  const height = (width * 9) / 16 + 56;

  return (
    <div
      style={{
        transform: `scale(${scale})`,
        opacity,
        width,
        height,
        backgroundColor: "#12253d",
        borderRadius: 28,
        border: `3px solid ${COLORS.white}`,
        boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "20px 20px 24px",
        gap: 14,
      }}
    >
      <div
        style={{
          width: "100%",
          flex: 1,
          borderRadius: 10,
          overflow: "hidden",
          position: "relative",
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
              padding: 24,
              gap: 10,
              textAlign: "center",
            }}
          >
            <span
              style={{
                fontFamily: FONT_BODY,
                fontWeight: 700,
                fontSize: 16,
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
                fontSize: 15,
                color: COLORS.white,
                lineHeight: 1.4,
              }}
            >
              {quoteText}
            </span>
          </div>
        )}
      </div>
      {/* home indicator, sells the "tablet" read */}
      <div style={{ width: 60, height: 5, borderRadius: 3, backgroundColor: COLORS.white, opacity: 0.5 }} />
    </div>
  );
};
