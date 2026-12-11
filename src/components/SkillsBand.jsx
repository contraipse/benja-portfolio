import { useState, useEffect } from 'react';
import { T, displayType } from '../data/tokens';
import { useIsMobile } from '../hooks/useIsMobile';

const skills = [
  "Creative direction",
  "Experience strategy",
  "Brand activations",
  "Experiential design",
  "Interactive technology",
  "Team leadership",
];

// TEMPORARY for the preview: layout options switchable with ?skills=<name>.
// Remove the switch and keep the chosen layout before merging to main.
const LAYOUTS = ["left", "center", "justify", "columns", "stack", "stagger"];

// Mid-page orange band. The phrases alternate solid black and black outline.
// The outline is a text stroke over transparent fill, so the words stay real
// text for screen readers and search.
export function SkillsBand() {
  const isMobile = useIsMobile();
  const [layout, setLayout] = useState("left");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("skills");
    if (LAYOUTS.includes(q)) setLayout(q);
  }, []);

  const word = (s, i) => (i % 2
    ? { color: "transparent", WebkitTextStroke: `${isMobile ? 1.25 : 1.5}px ${T.text}` }
    : { color: T.text });

  const centred = layout === "center" || layout === "stack";
  let list;
  let item = () => ({});

  if (isMobile) {
    list = { display: "flex", flexDirection: "column", gap: 2, alignItems: centred ? "center" : layout === "stagger" ? "stretch" : "flex-start" };
    if (layout === "stagger") item = (i) => ({ textAlign: i % 2 ? "right" : "left" });
  } else if (layout === "left" || layout === "center") {
    list = { display: "flex", flexWrap: "wrap", gap: "2px 0.55em", justifyContent: layout === "center" ? "center" : "flex-start" };
  } else if (layout === "justify") {
    // Two per row, pushed to the edges.
    list = { display: "grid", gridTemplateColumns: "auto auto", justifyContent: "space-between", gap: "2px 0.55em" };
    item = (i) => ({ textAlign: i % 2 ? "right" : "left" });
  } else if (layout === "columns") {
    // Solid phrases in the left column, outline in the right.
    list = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2px 0.55em" };
  } else if (layout === "stack") {
    list = { display: "flex", flexDirection: "column", alignItems: "center", gap: 2 };
  } else {
    // stagger: one per line, alternating left and right edges.
    list = { display: "flex", flexDirection: "column", gap: 2 };
    item = (i) => ({ textAlign: i % 2 ? "right" : "left" });
  }

  const oneLine = layout === "stack" || layout === "stagger";

  return (
    <section aria-label="What I do" style={{
      background: T.accent,
      padding: isMobile
        ? `44px ${T.mobilePadX}px 48px`
        : `${T.bandPad} ${T.padX}`,
      position: "relative", zIndex: 1,
    }}>
      <ul style={{
        listStyle: "none", margin: 0, padding: 0,
        ...list,
        ...displayType,
        fontSize: isMobile
          ? "clamp(26px, 7.4vw, 34px)"
          : oneLine ? "clamp(30px, 3.6vw, 52px)" : "clamp(30px, 3.3vw, 46px)",
        lineHeight: 1.1,
      }}>
        {skills.map((s, i) => (
          <li key={s} style={{ ...word(s, i), ...item(i) }}>{s}</li>
        ))}
      </ul>
    </section>
  );
}

export default SkillsBand;
