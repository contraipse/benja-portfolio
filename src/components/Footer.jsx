import { T, displayType } from '../data/tokens';
import { useIsMobile } from '../hooks/useIsMobile';

const EMAIL = 'hello@benja.art';
const LINKEDIN = 'https://www.linkedin.com/in/benjajuster/';

// The footer is a black block that closes the page: white type, orange underlines.
const INK_ON_DARK = T.bg; // the page off-white, so the two read as one pair
const MUTED_ON_DARK = "#A3A3A3"; // about 6.9:1 on the ink

const underline = {
  color: INK_ON_DARK,
  textDecoration: "underline",
  textDecorationColor: T.accent,
  textDecorationThickness: 2,
  textUnderlineOffset: 6,
};

// -- FOOTER --
function Footer() {
  const isMobile = useIsMobile();
  const pad = isMobile ? `0 ${T.mobilePadX}px` : `0 ${T.padX}`;

  return (
    <footer id="contact" style={{
      paddingTop: isMobile ? 64 : "clamp(72px, 9vw, 128px)",
      paddingBottom: isMobile ? T.s.xl : 28,
      position: "relative", zIndex: 1,
      background: T.text, color: INK_ON_DARK,
    }}>
      <div style={{ padding: pad }}>
        <h2 style={{ ...displayType, color: INK_ON_DARK, fontSize: "clamp(48px, 7vw, 104px)", lineHeight: 1 }}>
          Say hello.
        </h2>

        <div style={{ marginTop: isMobile ? 28 : 40 }}>
          <a href={`mailto:${EMAIL}`} style={{
            ...displayType, ...underline,
            fontSize: isMobile ? 22 : "clamp(22px, 2.3vw, 32px)",
          }}>
            {EMAIL}
          </a>
        </div>

        <div style={{ marginTop: T.s.md }}>
          {/* minHeight keeps the touch target at 44px. */}
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" style={{
            display: "inline-flex", alignItems: "center", minHeight: 44,
            fontFamily: T.sans, fontSize: 16, fontWeight: 600,
            ...underline, textDecorationThickness: 1.5, textUnderlineOffset: 4,
          }}>
            LinkedIn
          </a>
        </div>
      </div>

      <div style={{ padding: pad, marginTop: isMobile ? T.s.xxxl : "clamp(72px, 8vw, 96px)" }}>
        <span style={{ fontFamily: T.sans, fontSize: 13, color: MUTED_ON_DARK }}>
          {'©'} {__BUILD_YEAR__} Benja Juster. Los Angeles, CA.
        </span>
      </div>
    </footer>
  );
}

export default Footer;
