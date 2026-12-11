import { useIsMobile } from '../hooks/useIsMobile';
import { T, displayType } from '../data/tokens';

const highlights = [
  { stat: "$1B", label: "Pipeline generated, Google Cloud Space" },
  { stat: "22%", label: "NPS increase, GreenBiz VERGE" },
  { stat: "36,000+", label: "Attendees, Google Cloud Next '25" },
  { stat: "53%", label: "Social lift, PepsiCo Sensorium" },
];

// Four numbers, left aligned, on the orange band.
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
      <div style={{
        display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4, 1fr)",
        gap: isMobile ? "28px 20px" : 32,
      }}>
        {highlights.map((h) => (
          <div key={h.label} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <span style={{
              ...displayType,
              fontSize: isMobile ? "clamp(28px, 8vw, 36px)" : "clamp(34px, 3.4vw, 50px)",
              lineHeight: 1,
            }}>{h.stat}</span>
            <span style={{ fontFamily: T.sans, fontSize: isMobile ? 14 : 15, lineHeight: 1.4, color: T.text }}>
              {h.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
