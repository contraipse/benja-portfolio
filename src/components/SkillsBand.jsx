import { T, displayType } from '../data/tokens';
import { useIsMobile } from '../hooks/useIsMobile';

export const skills = [
  "Global event strategy",
  "Strategic partnerships",
  "Creative direction",
  "Experiential design",
  "Interactive technology",
  "End-to-end production",
];

const srOnly = {
  position: "absolute", width: 1, height: 1, padding: 0, margin: -1,
  overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap", border: 0,
};

// A full-bleed black band with the skills sliding past. The track holds the
// list twice and moves by half its width, so the loop has no seam. Screen
// readers get a plain list instead. Animation lives in global.css (.ticker).
export function SkillsBand() {
  const isMobile = useIsMobile();
  const run = (copy) => skills.map((s) => (
    <span key={`${copy}-${s}`} style={{ display: "inline-flex", alignItems: "center" }}>
      {s}
      <span style={{ color: T.accent, margin: isMobile ? "0 18px" : "0 clamp(20px, 2vw, 32px)" }}>✱</span>
    </span>
  ));
  return (
    <section aria-label="What I do" style={{
      background: T.text, color: T.bg, overflow: "hidden",
      padding: isMobile ? "18px 0" : "clamp(22px, 2.2vw, 30px) 0",
      position: "relative", zIndex: 1,
    }}>
      <ul style={srOnly}>{skills.map((s) => <li key={s}>{s}</li>)}</ul>
      <div className="ticker" aria-hidden="true" style={{
        ...displayType, color: T.bg, whiteSpace: "nowrap",
        fontSize: isMobile ? 24 : "clamp(28px, 2.8vw, 44px)", lineHeight: 1.1,
      }}>
        {/* The loop time is fixed, so a longer list moves faster. These durations
            are scaled to the list length to keep the old pace. Phone type is
            smaller, so its track is shorter and needs a shorter loop. */}
        <div className="ticker-track" style={{ animationDuration: isMobile ? "18s" : "38s" }}>{run("a")}{run("b")}</div>
      </div>
    </section>
  );
}
