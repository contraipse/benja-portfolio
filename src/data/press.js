// Press mentions for the "Featured in" strip.
//
// Each entry renders as a real logo if `logo` points at a file in /public/img/press/,
// and falls back to a styled wordmark if it does not. That means dropping a file in
// and adding one line here is the whole job of upgrading an entry to a real logo.
//
// Publisher logos are not freely redistributable, so none are bundled. To add one,
// use an asset the outlet publishes itself (a press or brand page) or one supplied
// by the outlet, save it to /public/img/press/<name>.svg, and set `logo` below.
//
// `logoHeight` is the display height in px for a real logo, and it is deliberately
// per-logo rather than uniform: a tall compact mark and a long thin wordmark set to
// the same height look nothing alike. scripts/normalize-logos.py computes it from
// ink coverage. See the Trusted By strip, where Apple sits at 42 and GoPro at 17.
//
// `weight` and `family` only shape the fallback wordmark. They approximate each
// masthead's character so the row reads as a set of publications rather than a
// list of words: broadsheets in serif, magazines and digital in sans.

export const press = [
  { name: "Vice",               family: "sans",  weight: 800, tracking: "-0.5px", logo: "/img/press/vice.png", logoHeight: 22 },
  { name: "Billboard",          family: "serif", weight: 700, tracking: "-0.3px", logo: "/img/press/billboard.png", logoHeight: 17 },
  // Order matters: on mobile these fall into a two-column grid, so consecutive
  // pairs share a row. BizBash replaced East Bay Times in Dec 2026 after the
  // UNBOUND coverage; its wordmark is the one bizbash.com serves, set in ink.
  // Event Marketer replaced Reddit for Business in Dec 2026 after Plasticity Lab
  // was a finalist in its 2026 Experience Design Awards; the wordmark is the one
  // eventmarketer.com serves, run through scripts/normalize-logos.py.
  { name: "LA Times",           family: "serif", weight: 600, tracking: "0.5px",  logo: "/img/press/la-times.png", logoHeight: 18 },
  { name: "BizBash",            family: "sans",  weight: 800, tracking: "0px",    logo: "/img/press/bizbash.svg", logoHeight: 19 },
  { name: "Pollstar",           family: "sans",  weight: 700, tracking: "0px",    logo: "/img/press/pollstar.png", logoHeight: 18 },
  { name: "SF Magazine",        family: "serif", weight: 500, tracking: "1px",    logo: "/img/press/sf-magazine.png", logoHeight: 20 },
  { name: "Sightline",          family: "sans",  weight: 600, tracking: "1px",    logo: "/img/press/sightline.png", logoHeight: 16 },
  { name: "Event Marketer",     family: "sans",  weight: 800, tracking: "0px",    logo: "/img/press/event-marketer.png", logoHeight: 16 },
];
