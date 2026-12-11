// ─── DESIGN TOKENS ─── Off-white, black and one orange.
//
// The orange is taken from the turtleneck in the About portrait. Text on it is
// always the ink: #1A1A1A on #FF6A13 measures about 6.1:1, white about 2.9:1.
// Radius stays all-zero: square edges site-wide.
export const T = {
  // Colors
  bg: "#F7F7F5",        // page: a soft off-white, pure white read too bright
  surface: "#EAEAE8",   // image and video placeholder wells
  text: "#1A1A1A",      // ink, a soft off-black used for every black on the site: headings, body emphasis, text on orange
  textMuted: "#555555", // body copy and secondary text, 7:1 on the page
  border: "#E2E2E2",    // the few rules that remain (thumbnails, project nav)
  accent: "#FF6A13",    // orange bands and the View all button

  // Typography. Zalando Sans SemiExpanded at 800 for headings, Zalando Sans for
  // everything else. Both are loaded from Google Fonts in index.html.
  display: "'Zalando Sans SemiExpanded', 'Zalando Sans', system-ui, sans-serif",
  sans: "'Zalando Sans', system-ui, -apple-system, 'Segoe UI', sans-serif",
  displayTrack: "-0.03em",

  // Orange band padding, shared so the bands read as one pattern.
  bandPad: "clamp(48px, 5vw, 64px)",

  // Border Radius Scale
  r: { sm: 0, md: 0, lg: 0, xl: 0, full: 0 },

  // Spacing Scale (8pt grid)
  s: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48, xxxl: 64 },

  // Section padding
  padX: "clamp(24px, 4.5vw, 64px)",
  mobilePadX: 20,
};

// Shared heading style: the display face at 800 with tight tracking.
// The ink as rgba, for gradients that fade it to transparent.
export const ink = (alpha) => {
  const n = parseInt(T.text.slice(1), 16);
  return `rgba(${n >> 16}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
};

export const displayType = {
  fontFamily: T.display,
  fontWeight: 800,
  letterSpacing: T.displayTrack,
  color: T.text,
  margin: 0,
};
