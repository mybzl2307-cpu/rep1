import { continueRender, delayRender, staticFile } from "remotion";

// Self-hosted instead of @remotion/google-fonts: this container's headless
// Chrome doesn't trust the proxy CA that regular tools (curl, npm) are
// configured with, so fetching fonts.gstatic.com at render time fails.
// Bundling the woff2 files locally also means renders never depend on
// network access at all, which is the more robust choice for CI anyway.
const FONT_FILES: { family: string; weight: string; file: string }[] = [
  { family: "Inter", weight: "400", file: "Inter-400.woff2" },
  { family: "Inter", weight: "700", file: "Inter-700.woff2" },
  { family: "Inter", weight: "900", file: "Inter-900.woff2" },
  { family: "Space Grotesk", weight: "700", file: "SpaceGrotesk-700.woff2" },
];

let started = false;

export const ensureFontsLoaded = (): void => {
  if (started) return;
  started = true;

  // Long timeout: under render concurrency this container's local static
  // asset server can be slow to respond, and the default ~28s budget was
  // observed to trip mid-render on longer scenes.
  const handle = delayRender("Loading self-hosted fonts", {
    timeoutInMilliseconds: 90000,
  });

  Promise.all(
    FONT_FILES.map(({ family, weight, file }) => {
      const fontFace = new FontFace(
        family,
        `url(${staticFile(`fonts/${file}`)}) format('woff2')`,
        { weight },
      );
      return fontFace.load().then((loaded) => {
        document.fonts.add(loaded);
      });
    }),
  )
    .then(() => continueRender(handle))
    .catch((err) => {
      console.error("Failed to load self-hosted fonts", err);
      continueRender(handle);
    });
};
