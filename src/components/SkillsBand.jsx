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

// Square tags on white in an equal-width grid, so every row lines up.
// Every row repeats the same pattern: the middle column (desktop) or the
// right column (phone) is a black inset outline, the rest are orange.
export function SkillsBand() {
  const isMobile = useIsMobile();
  return (
    <section aria-label="What I do" style={{
      padding: isMobile ? `0 ${T.mobilePadX}px` : `0 ${T.padX}`,
      position: "relative", zIndex: 1,
    }}>
      <ul style={{
        listStyle: "none", padding: 0, maxWidth: 1100,
        display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(3, 1fr)",
        gap: isMobile ? 8 : 12,
        ...displayType, margin: "0 auto",
        fontSize: isMobile ? 15 : "clamp(18px, 1.7vw, 26px)", lineHeight: 1.15,
      }}>
        {skills.map((s, i) => {
          const outlined = isMobile ? i % 2 === 1 : i % 3 === 1;
          return (
          <li key={s} style={{
            display: "flex", alignItems: "center", justifyContent: "center",
            textAlign: "center",
            padding: isMobile ? "10px" : "18px 20px",
            minHeight: isMobile ? 64 : undefined,
            background: outlined ? "transparent" : T.accent,
            boxShadow: outlined ? `inset 0 0 0 2px ${T.text}` : "none",
          }}>{s}</li>
          );
        })}
      </ul>
    </section>
  );
}
