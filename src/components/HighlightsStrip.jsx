import { useState, useEffect } from 'react';
import { useIsMobile } from '../hooks/useIsMobile';
import { T, displayType } from '../data/tokens';

const highlights = [
  { stat: "$1B", label: "Pipeline generated, Google Cloud Space" },
  { stat: "22%", label: "NPS increase, GreenBiz VERGE" },
  { stat: "36,000+", label: "Attendees, Google Cloud Next '25" },
  { stat: "53%", label: "Social lift, PepsiCo Sensorium" },
];

// TEMPORARY for review: ?stats=<name> switches the style. Keep the chosen one
// and remove the switch before merging.
const STYLES = ["band", "black", "ruled", "dividers", "tiles", "outline"];
function useStatsStyle() {
  const [s, setS] = useState("band");
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("stats");
    if (STYLES.includes(q)) setS(q);
  }, []);
  return s;
}

export function HighlightsStrip() {
  const isMobile = useIsMobile();
  const style = useStatsStyle();
  const padX = isMobile ? `${T.mobilePadX}px` : T.padX;
  const statSize = isMobile ? "clamp(28px, 8vw, 36px)" : "clamp(34px, 3.4vw, 50px)";
  const labelStyle = { fontFamily: T.sans, fontSize: isMobile ? 14 : 15, lineHeight: 1.4, color: T.text };
  const cols = isMobile ? "1fr 1fr" : "repeat(4, 1fr)";

  const onBand = style === "band" || style === "black" || style === "dividers";
  const bandBg = style === "black" ? T.text : T.accent;
  const ink = style === "black" ? T.bg : T.text;

  // Band styles: full-width colour block.
  if (onBand) {
    return (
      <section aria-label="Results" style={{
        background: bandBg,
        padding: isMobile ? `44px ${padX} 48px` : `${T.bandPad} ${padX}`,
        position: "relative", zIndex: 1,
      }}>
        <div style={{ display: "grid", gridTemplateColumns: cols, gap: style === "dividers" ? 0 : (isMobile ? "28px 20px" : 32) }}>
          {highlights.map((h, i) => (
            <div key={h.label} style={{
              display: "flex", flexDirection: "column", gap: style === "dividers" ? 10 : 6,
              ...(style === "dividers" ? {
                padding: isMobile ? "14px 12px" : "4px 28px",
                borderLeft: (isMobile ? i % 2 : i) ? `2px solid ${T.text}` : "none",
                paddingLeft: (isMobile ? i % 2 : i) ? (isMobile ? 12 : 28) : 0,
              } : {}),
            }}>
              <span style={{
                ...displayType, lineHeight: 1,
                color: style === "black" ? T.accent : T.text,
                fontSize: style === "dividers"
                  ? (isMobile ? "clamp(32px, 9vw, 42px)" : "clamp(44px, 4.6vw, 72px)")
                  : statSize,
              }}>{h.stat}</span>
              <span style={{ ...labelStyle, color: ink }}>{h.label}</span>
            </div>
          ))}
        </div>
      </section>
    );
  }

  // ruled: on the page colour, a thick orange rule above each number.
  if (style === "ruled") {
    return (
      <section aria-label="Results" style={{ padding: `${isMobile ? 48 : 72}px ${padX}`, position: "relative", zIndex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: cols, gap: isMobile ? "32px 20px" : 32 }}>
          {highlights.map((h) => (
            <div key={h.label} style={{ borderTop: `6px solid ${T.accent}`, paddingTop: isMobile ? 16 : 22, display: "flex", flexDirection: "column", gap: 8 }}>
              <span style={{ ...displayType, fontSize: statSize, lineHeight: 1 }}>{h.stat}</span>
              <span style={labelStyle}>{h.label}</span>
            </div>
          ))}
        </div>
      </section>
    );
  }

  // tiles: four orange tiles inside the margins, like the skills tags.
  if (style === "tiles") {
    return (
      <section aria-label="Results" style={{ padding: `${isMobile ? 40 : 64}px ${padX}`, position: "relative", zIndex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: cols, gap: isMobile ? 8 : 12 }}>
          {highlights.map((h) => (
            <div key={h.label} style={{
              background: T.accent, padding: isMobile ? "18px 14px" : "28px 24px",
              minHeight: isMobile ? 120 : 170,
              display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 12,
            }}>
              <span style={{ ...displayType, fontSize: statSize, lineHeight: 1 }}>{h.stat}</span>
              <span style={labelStyle}>{h.label}</span>
            </div>
          ))}
        </div>
      </section>
    );
  }

  // outline: big outlined numbers on the page colour, centred, orange labels rule.
  return (
    <section aria-label="Results" style={{ padding: `${isMobile ? 48 : 72}px ${padX}`, position: "relative", zIndex: 1 }}>
      <div style={{ display: "grid", gridTemplateColumns: cols, gap: isMobile ? "32px 16px" : 32, textAlign: "center" }}>
        {highlights.map((h) => (
          <div key={h.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
            <span style={{
              ...displayType, lineHeight: 1,
              fontSize: isMobile ? "clamp(34px, 10vw, 46px)" : "clamp(48px, 5vw, 80px)",
              color: "transparent", WebkitTextStroke: `${isMobile ? 1.5 : 2}px ${T.text}`,
            }}>{h.stat}</span>
            <span style={{ ...labelStyle, maxWidth: 220 }}>
              <span style={{ display: "block", width: 28, height: 4, background: T.accent, margin: "0 auto 10px" }} />
              {h.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
