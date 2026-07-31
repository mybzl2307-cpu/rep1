import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, FONT_KINETIC, enterSpring } from "../theme";
import { BodyDiagram } from "./BodyDiagram";

// Fully illustrated DEXA scanner rig + live scan sequence -- replaces the
// split-screen real-footage beat entirely. Rather than juxtapose real
// device footage against the diagram, this shows the *mechanism* itself
// (a gantry arm sliding down a track over the patient, synced to the same
// scanProgress driving BodyDiagram's own reveal) so the process reads as
// physically real even without anything photographic -- which is also
// more on-brand for Vox's own "diagrammatic illustration over
// photographic realism" rule than real footage would have been.

const BODY_SIZE = 300;
const RAIL_INSET = 100;
const BODY_TOP = 70;

const CornerBracket: React.FC<{ corner: "tl" | "tr" | "bl" | "br" }> = ({ corner }) => {
  const size = 22;
  const border = `2px solid ${COLORS.white}`;
  const base: React.CSSProperties = { position: "absolute", width: size, height: size, opacity: 0.4 };
  const byCorner: Record<string, React.CSSProperties> = {
    tl: { top: -8, left: -8, borderTop: border, borderLeft: border },
    tr: { top: -8, right: -8, borderTop: border, borderRight: border },
    bl: { bottom: -8, left: -8, borderBottom: border, borderLeft: border },
    br: { bottom: -8, right: -8, borderBottom: border, borderRight: border },
  };
  return <div style={{ ...base, ...byCorner[corner] }} />;
};

export const DexaScanner: React.FC<{ scanProgress: number }> = ({ scanProgress }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const rigEntrance = enterSpring(frame, fps);
  const rigOpacity = interpolate(rigEntrance, [0, 1], [0, 1], { extrapolateRight: "clamp" });
  const rigScale = interpolate(rigEntrance, [0, 1], [0.92, 1]);

  const bodyHeight = (BODY_SIZE * 640) / 300; // matches BodyDiagram's own 300:640 aspect
  const containerWidth = BODY_SIZE + RAIL_INSET * 2;
  const containerHeight = BODY_TOP + bodyHeight + 70;

  const armTop = interpolate(scanProgress, [0, 1], [BODY_TOP - 14, BODY_TOP + bodyHeight + 14]);
  const scanning = scanProgress > 0.01 && scanProgress < 0.995;
  const complete = scanProgress >= 0.995;
  const percent = Math.round(
    interpolate(scanProgress, [0, 1], [0, 100], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const armPulse = 0.6 + Math.sin(frame / 3) * 0.4;

  return (
    <div
      style={{
        position: "relative",
        width: containerWidth,
        height: containerHeight,
        opacity: rigOpacity,
        transform: `scale(${rigScale})`,
      }}
    >
      <CornerBracket corner="tl" />
      <CornerBracket corner="tr" />
      <CornerBracket corner="bl" />
      <CornerBracket corner="br" />

      <div style={{ position: "absolute", left: 6, top: 20, bottom: 20, width: 2, backgroundColor: COLORS.white, opacity: 0.18 }} />
      <div style={{ position: "absolute", right: 6, top: 20, bottom: 20, width: 2, backgroundColor: COLORS.white, opacity: 0.18 }} />

      <div style={{ position: "absolute", top: -34, left: 4, display: "flex", alignItems: "center", gap: 8 }}>
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            backgroundColor: COLORS.amber,
            opacity: scanning ? armPulse : complete ? 1 : 0.3,
          }}
        />
        <span style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 15, color: COLORS.amber, letterSpacing: "0.08em" }}>
          {complete ? "SCAN COMPLETE" : scanning ? "SCANNING" : "STANDBY"}
        </span>
      </div>
      <div style={{ position: "absolute", top: -34, right: 4, fontFamily: FONT_KINETIC, fontWeight: 700, fontSize: 18, color: COLORS.white }}>
        {percent}%
      </div>

      <div style={{ position: "absolute", left: "50%", top: BODY_TOP, transform: "translateX(-50%)" }}>
        <BodyDiagram scanProgress={scanProgress} size={BODY_SIZE} />
      </div>

      {!complete && scanProgress > 0 && (
        <div
          style={{
            position: "absolute",
            left: RAIL_INSET - 30,
            right: RAIL_INSET - 30,
            top: armTop,
            height: 3,
            borderRadius: 2,
            backgroundColor: COLORS.amber,
            boxShadow: `0 0 24px 6px rgba(232,89,12,${0.3 + armPulse * 0.25})`,
          }}
        />
      )}

      <div
        style={{
          position: "absolute",
          left: RAIL_INSET - 20,
          right: RAIL_INSET - 20,
          top: BODY_TOP + bodyHeight + 24,
          height: 8,
          borderRadius: 4,
          background: `linear-gradient(90deg, transparent, ${COLORS.gold}, transparent)`,
          opacity: 0.5,
        }}
      />
    </div>
  );
};
