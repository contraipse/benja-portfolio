import { useState, useEffect } from 'react';
import { T, displayType } from '../data/tokens';
import { useIsMobile } from '../hooks/useIsMobile';

export const skills = [
  "Creative direction",
  "Experience strategy",
  "Brand activations",
  "Experiential design",
  "Interactive technology",
  "Team leadership",
];

// TEMPORARY for the preview: layout options switchable with ?skills=<name>.
// Keep the chosen one and remove the switch before merging to main.
const LAYOUTS = ["band", "box", "tags", "grid", "about", "slashes"];

export function useSkillsLayout() {
  const [layout, setLayout] = useState("band");
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("skills");
    if (LAYOUTS.includes(q)) setLayout(q);
  }, []);
  return layout;
}

const outline = (isMobile) => ({
  color: "transparent",
  WebkitTextStroke: `${isMobile ? 1.25 : 1.5}px ${T.text}`,
});

// The phrases alternate solid black and black outline. The outline is a text
// stroke over transparent fill, so the words stay real text for screen readers.
export function SkillsBand() {
  const isMobile = useIsMobile();
  const layout = useSkillsLayout();
  const pad = isMobile ? `0 ${T.mobilePadX}px` : `0 ${T.padX}`;

  if (layout === "about") return null; // rendered inside AboutSection instead

  const stack = (fontSize) => (
    <ul style={{
      listStyle: "none", margin: 0, padding: 0,
      display: "flex", flexDirection: "column", alignItems: "center", gap: 2,
      textAlign: "center", ...displayType, fontSize, lineHeight: 1.1,
    }}>
      {skills.map((s, i) => (
        <li key={s} style={i % 2 ? outline(isMobile) : { color: T.text }}>{s}</li>
      ))}
    </ul>
  );

  // Full-width orange band (what's live).
  if (layout === "band") {
    return (
      <section aria-label="What I do" style={{
        background: T.accent,
        padding: isMobile ? `44px ${T.mobilePadX}px 48px` : `${T.bandPad} ${T.padX}`,
        position: "relative", zIndex: 1,
      }}>
        {stack(isMobile ? "clamp(26px, 7.4vw, 34px)" : "clamp(30px, 3.6vw, 52px)")}
      </section>
    );
  }

  // Orange box inside the page margins.
  if (layout === "box") {
    return (
      <section aria-label="What I do" style={{ padding: pad, position: "relative", zIndex: 1 }}>
        <div style={{
          background: T.accent,
          padding: isMobile ? "40px 20px" : "clamp(40px, 4.5vw, 64px) clamp(24px, 4vw, 56px)",
        }}>
          {stack(isMobile ? "clamp(24px, 6.8vw, 32px)" : "clamp(28px, 3vw, 44px)")}
        </div>
      </section>
    );
  }

  // Square tags on white: orange tags alternate with black-outlined ones.
  if (layout === "tags") {
    return (
      <section aria-label="What I do" style={{ padding: pad, position: "relative", zIndex: 1 }}>
        <ul style={{
          listStyle: "none", margin: "0 auto", padding: 0, maxWidth: 1100,
          display: "flex", flexWrap: "wrap", justifyContent: "center",
          gap: isMobile ? 8 : 12,
          ...displayType, margin: "0 auto", fontSize: isMobile ? 18 : "clamp(20px, 2vw, 30px)", lineHeight: 1.1,
        }}>
          {skills.map((s, i) => (
            <li key={s} style={{
              padding: isMobile ? "12px 16px" : "16px 24px",
              background: i % 2 ? "transparent" : T.accent,
              boxShadow: i % 2 ? `inset 0 0 0 2px ${T.text}` : "none",
            }}>{s}</li>
          ))}
        </ul>
      </section>
    );
  }

  // Six orange tiles, three across.
  if (layout === "grid") {
    return (
      <section aria-label="What I do" style={{ padding: pad, position: "relative", zIndex: 1 }}>
        <ul style={{
          listStyle: "none", margin: 0, padding: 0,
          display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(3, 1fr)",
          gap: isMobile ? 8 : "clamp(10px, 1.2vw, 16px)",
          ...displayType, fontSize: isMobile ? 18 : "clamp(20px, 2.1vw, 32px)", lineHeight: 1.08,
        }}>
          {skills.map((s, i) => (
            <li key={s} style={{
              background: T.accent,
              minHeight: isMobile ? 110 : "clamp(130px, 12vw, 180px)",
              padding: isMobile ? 16 : "clamp(18px, 2vw, 28px)",
              display: "flex", alignItems: "flex-end",
              ...(i % 2 ? outline(isMobile) : {}),
            }}>{s}</li>
          ))}
        </ul>
      </section>
    );
  }

  // slashes: one run of type on white, orange slashes between phrases.
  return (
    <section aria-label="What I do" style={{ padding: pad, position: "relative", zIndex: 1 }}>
      <p style={{
        ...displayType, margin: "0 auto", maxWidth: 1200, textAlign: "center",
        fontSize: isMobile ? "clamp(24px, 6.8vw, 30px)" : "clamp(28px, 3.2vw, 46px)",
        lineHeight: 1.2, textWrap: "balance",
      }}>
        {skills.map((s, i) => (
          <span key={s}>
            <span style={{ whiteSpace: "nowrap", ...(i % 2 ? outline(isMobile) : {}) }}>{s}</span>
            {i < skills.length - 1 && (
              <>
                {" "}<span aria-hidden="true" style={{ color: T.accent }}>/</span>{" "}
              </>
            )}
          </span>
        ))}
      </p>
    </section>
  );
}

// Compact list for the "about" layout: sits under the About paragraph.
export function AboutSkills() {
  const isMobile = useIsMobile();
  return (
    <ul aria-label="What I do" style={{
      listStyle: "none", padding: 0,
      display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
      gap: "10px 24px", maxWidth: 560,
      ...displayType, margin: "32px 0 0", fontSize: isMobile ? 18 : 20, lineHeight: 1.2,
    }}>
      {skills.map((s) => (
        <li key={s} style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span aria-hidden="true" style={{ width: 12, height: 12, background: T.accent, flexShrink: 0 }} />
          {s}
        </li>
      ))}
    </ul>
  );
}

export default SkillsBand;
