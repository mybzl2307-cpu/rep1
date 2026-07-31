import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, enterSpring } from "../theme";

// Flat-illustrated tablet bezel whatever's passed as children sits inside
// -- "screen within a screen", reinforcing that this is a real, tangible
// report rather than an abstract graphic floating in space.
export const DeviceFrame: React.FC<{
  children: React.ReactNode;
  width?: number;
}> = ({ children, width = 720 }) => {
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
          minHeight: 0,
          borderRadius: 10,
          overflow: "hidden",
          position: "relative",
          backgroundColor: "#04101f",
        }}
      >
        {children}
      </div>
      {/* home indicator, sells the "tablet" read */}
      <div style={{ width: 60, height: 5, borderRadius: 3, backgroundColor: COLORS.white, opacity: 0.5 }} />
    </div>
  );
};
