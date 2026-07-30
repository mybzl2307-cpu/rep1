import { SpringConfig } from "remotion";
import { ensureFontsLoaded } from "./fonts";

ensureFontsLoaded();

export const COLORS = {
  navy: "#0A1628",
  amber: "#E8590C",
  gold: "#C9A84C",
  white: "#FFFFFF",
} as const;

// Space Grotesk for the big kinetic display type, Inter for supporting
// captions/labels/lower-thirds -- both satisfy the brief, this split just
// keeps the two roles visually distinct.
export const FONT_KINETIC = "Space Grotesk";
export const FONT_BODY = "Inter";

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

// The signature Vox "snap": fast in, gentle settle, slight overshoot.
// Never use linear/ease animation for kinetic elements -- always this.
export const SNAP_SPRING_CONFIG: SpringConfig = {
  damping: 12,
  mass: 0.6,
  stiffness: 200,
  overshootClamping: false,
};
