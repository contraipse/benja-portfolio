import { useIsMobile } from '../hooks/useIsMobile';
import { T, displayType } from '../data/tokens';

const highlights = [
  { stat: "$1B", label: "Pipeline generated, Google Cloud Space" },
  { stat: "22%", label: "NPS increase, GreenBiz VERGE" },
  { stat: "36,000+", label: "Attendees, Google Cloud Next '25" },
  { stat: "53%", label: "Social lift, PepsiCo Sensorium" },
];

// Four big numbers on the orange band, split by ink dividers. On a phone it's
// two by two, and the divider sits only between the columns.
export function HighlightsStrip() {
  const isMobile = useIsMobile();

  return (
    <section aria-label="Results" style={{
      background: T.accent,
      padding: isMobile
        ? `44px ${T.mobilePadX}px 48px`
        : `${T.bandPad} ${T.padX}`,
      position: "relative", zIndex: 1,
    }}>
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4, 1fr)" }}>
        {highlights.map((h, i) => {
          const divided = isMobile ? i % 2 === 1 : i > 0;
          return (
            <div key={h.label} style={{
              display: "flex", flexDirection: "column", gap: 10,
              // Longhand only: mixing padding with paddingLeft misrenders after hydration.
              paddingTop: isMobile ? 14 : 4, paddingBottom: isMobile ? 14 : 4,
              paddingRight: isMobile ? 12 : 28,
              paddingLeft: divided ? (isMobile ? 12 : 28) : 0,
              borderLeft: divided ? `2px solid ${T.text}` : "none",
            }}>
              <span style={{
                ...displayType, lineHeight: 1,
                fontSize: isMobile ? "clamp(32px, 9vw, 42px)" : "clamp(40px, 4.2vw, 66px)",
              }}>{h.stat}</span>
              <span style={{ fontFamily: T.sans, fontSize: isMobile ? 14 : 15, lineHeight: 1.4, color: T.text }}>
                {h.label}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
