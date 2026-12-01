import localFont from "next/font/local";

// All fonts are self-hosted from npm packages (OFL licensed) — no network at build or runtime.
export const dmSans = localFont({
  src: [
    { path: "../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2", weight: "100 1000", style: "normal" },
    { path: "../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-italic.woff2", weight: "100 1000", style: "italic" },
  ],
  variable: "--font-dm-sans",
  display: "swap",
});

export const inter = localFont({
  src: [
    { path: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2", weight: "100 900", style: "normal" },
    { path: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-inter",
  display: "swap",
});

/** Handwritten wordmark face. */
export const script = localFont({
  src: [{ path: "../node_modules/@fontsource/borel/files/borel-latin-400-normal.woff2", weight: "400", style: "normal" }],
  variable: "--font-script",
  display: "swap",
});
