import { T } from '../data/tokens';
import { useInView } from '../hooks/useInView';
import { useIsMobile } from '../hooks/useIsMobile';

const EMAIL = 'hello@benja.art';
const LINKEDIN = 'https://www.linkedin.com/in/benjajuster/';

// -- FOOTER --
function Footer() {
  const [footerRef, visible] = useInView({ threshold: 0.05 });
  const isMobile = useIsMobile();


  return (
    <footer ref={footerRef} style={{
      paddingTop: isMobile ? 60 : "clamp(80px, 10vw, 140px)",
      paddingBottom: isMobile ? T.s.xl : "clamp(32px, 4vw, 48px)",
      position: "relative", zIndex: 1,
    }}>
      <div style={{ padding: isMobile ? `0 ${T.mobilePadX}px` : `0 ${T.padX}` }}>
        {/* Ink rule + headline on one row. The rule used to sit above the
            headline at 80x2; it now matches the site-wide treatment — 40x1px to
            the LEFT of the word with a 12px gap — same as the hero overline,
            Selected Work and About. Width still animates in from 0. */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: visible ? 40 : 0, height: 1, background: T.text, flexShrink: 0,
            transition: "width 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s",
          }} />

          <h2 style={{
            fontFamily: T.serif, fontSize: "clamp(44px, 7vw, 100px)", fontWeight: 300,
            color: T.text, margin: 0, lineHeight: 1,
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s",
          }}>
            Say{" "}
            <span style={{ display: "inline-block" }}>
              {["h","e","l","l","o","."].map((ch, i) => (
                <span key={i} style={{
                  color: T.text,
                  fontStyle: "italic", display: "inline-block",
                  animation: visible ? `lifeWave 2.5s ease-in-out ${i * 0.18}s infinite` : "none",
                }}>{ch}</span>
              ))}
            </span>
          </h2>
        </div>

        {/* Contact details */}
        <div style={{
          opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)",
          transition: "all 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.5s", marginTop: T.s.xxl,
        }}>

          {/* Email + copy */}
          <div style={{
            display: "flex", alignItems: "center", flexWrap: "wrap",
            gap: isMobile ? T.s.sm : T.s.md,
          }}>
            <a href={`mailto:${EMAIL}`} style={{
              fontFamily: T.serif, fontSize: isMobile ? 22 : 32, fontWeight: 400,
              color: T.text, textDecoration: "none",
              borderBottom: `1px solid ${T.border}`, paddingBottom: 2,
              transition: "border-color 0.3s",
            }}
              onMouseEnter={(e) => e.currentTarget.style.borderBottomColor = T.text}
              onMouseLeave={(e) => e.currentTarget.style.borderBottomColor = T.border}
            >
              {EMAIL}
            </a>

          </div>

          {/* LinkedIn */}
          <div style={{ marginTop: T.s.lg }}>
            {/* At 14px this link measured 22px tall on a phone, under the 24px
                minimum for a touch target. The height goes on the anchor; the
                underline stays on an inner span so it still hugs the text. */}
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" style={{
              display: "inline-flex", alignItems: "center",
              minHeight: 44,
              fontFamily: T.sans, fontSize: 14, fontWeight: 600,
              color: T.text, textDecoration: "none",
            }}
              onMouseEnter={(e) => { e.currentTarget.firstChild.style.borderBottomColor = T.text; }}
              onMouseLeave={(e) => { e.currentTarget.firstChild.style.borderBottomColor = T.border; }}
            >
              <span style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                borderBottom: `1px solid ${T.border}`, paddingBottom: 3,
                transition: "border-color 0.3s",
              }}>
                LinkedIn
                <span aria-hidden="true" style={{ fontSize: 12 }}>↗</span>
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Footer bar */}
      <div style={{
        display: "flex", justifyContent: isMobile ? "center" : "space-between", alignItems: "center",
        flexDirection: isMobile ? "column" : "row",
        marginTop: isMobile ? T.s.xxxl : "clamp(80px, 10vw, 140px)",
        padding: isMobile ? `${T.s.lg}px ${T.mobilePadX}px 0` : `${T.s.lg}px ${T.padX} 0`,
        borderTop: `1px solid ${T.border}`, flexWrap: "wrap", gap: isMobile ? T.s.sm + 4 : T.s.md,
        position: "relative", zIndex: 1,
      }}>
        <span style={{ fontFamily: T.sans, fontSize: 12, color: T.textFaint }}>
          {'©'} {__BUILD_YEAR__} Benja Juster. Los Angeles, CA.
        </span>
      </div>
    </footer>
  );
}

export default Footer;
