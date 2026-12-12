import { T, displayType } from '../data/tokens';
import { useIsMobile } from '../hooks/useIsMobile';

export default function Hero() {
  const isMobile = useIsMobile();

  return (
    <section style={{
      position: "relative",
      zIndex: 1,
      padding: isMobile
        ? `100px ${T.mobilePadX}px 48px`
        : `calc(72px + clamp(48px, 6vw, 88px)) ${T.padX} clamp(56px, 7vw, 96px)`,
    }}>
      {/* Split: statement left, 16:9 reel right */}
      <div style={{
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr" : "2fr 3fr",
        gap: isMobile ? 28 : "clamp(32px, 4vw, 56px)",
        alignItems: "center",
      }}>
        {/* min-width: 0 so the text can't inflate the left fr track. */}
        <div style={{ minWidth: 0 }}>
          <h1 style={{
            ...displayType,
            fontSize: isMobile ? "clamp(34px, 9.5vw, 48px)" : "clamp(38px, 4.5vw, 72px)",
            lineHeight: 1.02,
          }}>
            I create experiences that turn moments into movements.
          </h1>

          <p style={{
            fontFamily: T.sans,
            fontSize: isMobile ? 16 : "clamp(16px, 1.35vw, 19px)",
            lineHeight: 1.5,
            color: T.textMuted,
            margin: 0,
            paddingTop: 24,
            textWrap: "pretty",
          }}>
            From flagship conferences to<br />underground immersive festivals.
          </p>
        </div>

        {/* Showreel — 16:9 on desktop, 16:10 on mobile */}
        <figure style={{ margin: 0 }}>
          <div style={{
            position: "relative",
            overflow: "hidden",
            aspectRatio: isMobile ? "16/10" : "16/9",
            background: T.surface,
          }}>
            <video
              autoPlay loop muted playsInline preload="auto"
              aria-label="Showreel of experiential work"
              poster="/img/hero-poster.jpg"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            >
              <source src="/img/hero-reel.mp4" type="video/mp4" />
            </video>
          </div>
          <figcaption style={{ display: "flex", justifyContent: "flex-end", marginTop: 10 }}>
            <span style={{
              fontFamily: T.sans, fontSize: 12, fontWeight: 600, letterSpacing: "0.08em",
              textTransform: "uppercase", lineHeight: 1,
              padding: "6px 9px", background: T.accent, color: T.text,
            }}>Highlights</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
