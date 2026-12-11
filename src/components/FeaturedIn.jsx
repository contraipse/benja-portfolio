import { useIsMobile } from '../hooks/useIsMobile';
import { T, displayType } from '../data/tokens';
import { press } from '../data/press';

// Press logos in two even rows of four (four rows of two on a phone). Outlets
// without a logo file are named underneath in plain text.
export function FeaturedIn() {
  const isMobile = useIsMobile();
  const withLogo = press.filter((p) => p.logo);
  const named = press.filter((p) => !p.logo);

  return (
    <section style={{
      padding: isMobile
        ? `56px ${T.mobilePadX}px 64px`
        : `clamp(64px, 6vw, 80px) ${T.padX} clamp(72px, 8vw, 112px)`,
      position: "relative", zIndex: 1,
    }}>
      <h2 style={{ ...displayType, fontSize: isMobile ? 26 : "clamp(24px, 2.4vw, 34px)", lineHeight: 1 }}>
        Featured in
      </h2>
      <div style={{
        marginTop: isMobile ? 28 : 36,
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4, 1fr)",
        alignItems: "center", justifyItems: "start",
        gap: isMobile ? "28px 20px" : "40px",
      }}>
        {withLogo.map((p) => (
          // The logo files come in slightly different near-blacks. The img
          // sets the size and carries the alt text but is invisible; a mask of
          // the same file on top fills it with the exact ink.
          <span key={p.name} style={{ position: "relative", display: "block", maxWidth: "100%" }}>
            <img
              src={p.logo}
              alt={p.name}
              style={{
                height: (p.logoHeight || 18) * (isMobile ? 1.1 : 1.35),
                width: "auto", maxWidth: "100%", objectFit: "contain",
                display: "block", opacity: 0,
              }}
            />
            <span aria-hidden="true" style={{
              position: "absolute", inset: 0, background: T.text,
              WebkitMaskImage: `url(${p.logo})`, maskImage: `url(${p.logo})`,
              WebkitMaskSize: "contain", maskSize: "contain",
              WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat",
              WebkitMaskPosition: "left center", maskPosition: "left center",
            }} />
          </span>
        ))}
      </div>
      {named.length > 0 && (
        <p style={{ marginTop: 28, fontFamily: T.sans, fontSize: 15, color: T.textMuted, lineHeight: 1.6 }}>
          Also in {named.map((p) => p.name).join(", ")}.
        </p>
      )}
    </section>
  );
}
