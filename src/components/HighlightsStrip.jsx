import React from 'react';
import { useInView } from '../hooks/useInView';
import { useIsMobile } from '../hooks/useIsMobile';
import { T } from '../data/tokens';
import { press } from '../data/press';

export function HighlightsStrip() {
  const isMobile = useIsMobile();
  const [ref, visible] = useInView({ threshold: 0.2 });

  const highlights = [
    { stat: "$1B", label: "Pipeline Generated", detail: "Google Cloud Space" },
    { stat: "22%", label: "NPS Increase", detail: "GreenBiz VERGE" },
    { stat: "36,000+", label: "Attendees", detail: "Google Cloud Next '25" },
    { stat: "53%", label: "Social Lift", detail: "PepsiCo Sensorium" },
  ];

  return (
    <section ref={ref} style={{
      /* Second tinted band, matching Trusted By. The stats and the press row
         used to be fenced by an inset pair of hairlines inside a transparent
         section; the band now carries those edges full-bleed, so the inner
         wrapper had nothing left to do and is gone. */
      background: T.bgLight,
      borderTop: `1px solid ${T.border}`,
      borderBottom: `1px solid ${T.border}`,
      padding: isMobile
        ? "44px 24px 60px"
        : `${T.bandPadTop} 60px ${T.bandPadBottom}`,
      position: "relative", overflow: "hidden",
    }}>
      {/* Highlights grid */}
      <div style={{
        maxWidth: 1200, margin: "0 auto",
        display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4, 1fr)",
        gap: isMobile ? 24 : 40,
      }}>
        {highlights.map((h, i) => (
          <div key={h.label} style={{
            textAlign: "center",
            opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)",
            transition: `all 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${0.1 + i * 0.1}s`,
          }}>
            <div style={{ fontFamily: T.serif, fontSize: "clamp(32px, 3vw, 44px)", fontWeight: 600, color: T.text, lineHeight: 1 }}>{h.stat}</div>
            <div style={{ fontFamily: T.sans, fontSize: 13, fontWeight: 600, color: T.text, letterSpacing: "0.5px", marginTop: 8 }}>{h.label}</div>
            <div style={{ fontFamily: T.sans, fontSize: 11, color: T.textFaint, marginTop: 4 }}>{h.detail}</div>
          </div>
        ))}
      </div>

      {/* Press. Two tiers on purpose: outlets whose logo we actually hold sit in
          the logo row, everything else is named underneath. Mixing real logos and
          typographic stand-ins in one row reads as unfinished, and the stand-ins
          end up competing with the mastheads rather than supporting them. */}
      <div style={{
        maxWidth: 1100, margin: "48px auto 0", textAlign: "center",
        opacity: visible ? 1 : 0, transition: "opacity 0.8s ease 0.6s",
      }}>
        <span style={{ fontFamily: T.sans, fontSize: 11, fontWeight: 600, letterSpacing: T.trackWide, textTransform: "uppercase", color: T.textFaint }}>Featured In</span>

        {/* Wrapping these by width left a ragged 4/3/1 on a phone, with one logo
            stranded on its own row. There are eight, so a fixed two-column grid
            divides evenly and every logo gets the same optical room. Desktop has
            space for a single centred row and keeps the flex wrap. */}
        <div style={{
          marginTop: 24,
          alignItems: "center",
          ...(isMobile
            ? {
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                justifyItems: "center",
                columnGap: 24,
                rowGap: 26,
              }
            : {
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                columnGap: 44,
                rowGap: 26,
              }),
        }}>
          {press.filter((p) => p.logo).map((p) => (
            <img
              key={p.name}
              src={p.logo}
              alt={p.name}
              style={{
                // 0.92 rather than full size: the widest masthead is 147px at 1.0,
                // and a half-width cell is only 147px on a 360px phone. maxWidth
                // plus contain is the backstop for anything narrower still.
                height: (p.logoHeight || 18) * (isMobile ? 0.92 : 1),
                width: "auto", maxWidth: "100%", objectFit: "contain",
                display: "block", opacity: 0.62,
              }}
            />
          ))}
        </div>

        {press.some((p) => !p.logo) && (
          <p style={{
            marginTop: isMobile ? 20 : 26, marginBottom: 0,
            fontFamily: T.sans, fontSize: isMobile ? 11 : 12,
            letterSpacing: T.track, textTransform: "uppercase",
            color: T.textFaint, lineHeight: 1.9,
          }}>
            {press.filter((p) => !p.logo).map((p) => p.name).join("  ·  ")}
          </p>
        )}
      </div>
    </section>
  );
}
