// ─── DESIGN TOKENS ─── "Paper" theme.
// Radius scale intentionally all-zero: square edges site-wide.
//
// Palette is seven tones, each with one job. Four near-duplicates were retired
// in the restyle pass: a second border gray (#EAE5DC), a fourth text gray
// (#9A948A), a one-off emphasis brown (#4C473F), and a second video-well tone
// (#EFEAE1). `borderLight` is kept as an alias of `border` so existing imports
// keep working — both now resolve to the single hairline value.
export const T = {
  // Colors
  bg: "#FAF7F2",        // page
  bgLight: "#F3EFE7",   // subtle raised panel
  surface: "#EDE8DE",   // image + video placeholder wells
  text: "#211E19",      // ink: headings, rules, emphasis
  textMuted: "#6E6A62", // body copy, nav, eyebrow labels
  textFaint: "#716C64", // marquee, stat captions, copyright. Was #8F8A80, which
                        // measured 3.2:1 on bg and 3.0:1 on bgLight, under the
                        // 4.5:1 AA minimum for small text. This clears 4.5 on both.
  border: "#DED9D0",    // every hairline and rule
  borderLight: "#DED9D0", // alias of border — was #EAE5DC
  dot: "#C9C3B8",       // marquee tick

  // Typography
  serif: "'Fraunces', Georgia, serif",
  sans: "'Space Grotesk', 'Inter', system-ui, sans-serif",

  // Uppercase tracking. One ratio for every letterspaced label on the site.
  // Was five px values across eight elements (1.5px to 5px), which at their
  // different sizes worked out to a 3x optical spread — 0.125em on the
  // highlights caption against 0.385em on the hero overline. In em so it
  // holds at any size; every new label should use this rather than a number.
  track: "0.18em",

  // The one exception, and only for the two band labels. Trusted By and
  // Featured In are the smallest type on the site and each sits alone in a
  // band above a row of logos, where a little extra air reads as deliberate
  // rather than loose. Everything else uses track.
  trackWide: "0.22em",

  // Tinted band padding. Both bands (Trusted By, and the stats + press strip)
  // pull from here so the pattern stays one thing. Asymmetric on purpose: what
  // sits at the top of a band is a small faint label or a row of headings, and
  // neither fills the space it occupies, so equal padding reads top-heavy.
  bandPadTop: "clamp(36px, 4.5vw, 52px)",
  bandPadBottom: "clamp(48px, 7vw, 80px)",

  // Border Radius Scale
  r: { sm: 0, md: 0, lg: 0, xl: 0, full: 0 },

  // Spacing Scale (8pt grid)
  s: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48, xxxl: 64 },

  // Section padding
  padX: "clamp(24px, 5vw, 64px)",
  mobilePadX: 20,
};
