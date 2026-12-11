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

// Mid-page orange band: one phrase per line, centred, alternating solid black
// and black outline. The outline is a text stroke over transparent fill, so the
// words stay real text for screen readers and search.
export function SkillsBand() {
  const isMobile = useIsMobile();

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
        display: "flex", flexDirection: "column", alignItems: "center", gap: 2,
        textAlign: "center",
        ...displayType,
        fontSize: isMobile ? "clamp(26px, 7.4vw, 34px)" : "clamp(30px, 3.6vw, 52px)",
        lineHeight: 1.1,
      }}>
        {skills.map((s, i) => (
          <li key={s} style={i % 2
            ? { color: "transparent", WebkitTextStroke: `${isMobile ? 1.25 : 1.5}px ${T.text}` }
            : { color: T.text }}>
            {s}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default SkillsBand;
