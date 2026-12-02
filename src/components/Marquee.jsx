import React from 'react';
import { T } from '../data/tokens';

const disciplines = ["Creative Direction", "Flagship Events", "Experiential Design", "Brand Activations", "Fabrication Management", "Creative Technology"];

export function Marquee() {
  const doubled = [...disciplines, ...disciplines, ...disciplines, ...disciplines];
  return (
    /* The marquee is the top of the tinted band, not a strip of its own. It
       used to carry a rule above and below, with 96px of empty page between its
       lower rule and the Trusted By band's upper one — three hairlines in
       quick succession, two of them fencing nothing. Sharing the band's ground
       leaves one line at the top of the block and one at the bottom, and gives
       the disciplines a reason to sit here: they read as a heading over the
       clients underneath. */
    <div style={{
      overflow: "hidden",
      padding: `${T.bandPadTop} 0 0`,
      background: T.bgLight,
      borderTop: `1px solid ${T.border}`,
      margin: 0, position: "relative", zIndex: 1,
    }}>
      <div style={{ display: "flex", gap: 56, animation: "marquee 40s linear infinite", width: "max-content" }}>
        {doubled.map((item, i) => (
          // Four copies make the loop seamless; a screen reader only needs one.
          <div key={i} aria-hidden={i >= disciplines.length ? "true" : undefined} style={{ display: "flex", alignItems: "center", gap: 56 }}>
            <span style={{
              fontFamily: T.sans, fontSize: "clamp(12px, 1vw, 14px)", fontWeight: 500,
              color: T.textFaint, whiteSpace: "nowrap", textTransform: "uppercase", letterSpacing: T.track,
            }}>{item}</span>
            <div style={{ width: 4, height: 4, borderRadius: "50%", background: T.dot, flexShrink: 0 }} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Marquee;
