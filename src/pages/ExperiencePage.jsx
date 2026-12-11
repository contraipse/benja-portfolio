import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { T, displayType } from '../data/tokens';
import { liveExperiences } from '../data/experiences';
import { tallImages } from '../data/tallImages';
import { useIsMobile } from '../hooks/useIsMobile';
import { useDocumentHead } from '../hooks/useDocumentHead';

// Small derivatives written by scripts/make-thumbs.py, which flattens everything
// to .jpg. Re-run that script after adding gallery images.
const thumbFor = (src) =>
  `/img/thumbs/${src.split('/').pop().replace(/\.[^.]+$/, '')}.jpg`;

// Turns the first occurrence of each link's text into an outbound link, so copy
// can cite a source (a press piece, say) without moving out of plain strings.
function withLinks(text, links) {
  if (!links || !links.length) return text;
  let parts = [text];
  links.forEach(({ text: label, href }, li) => {
    parts = parts.flatMap((part) => {
      if (typeof part !== "string") return [part];
      const i = part.indexOf(label);
      if (i === -1) return [part];
      return [
        part.slice(0, i),
        <a key={`l${li}`} href={href} target="_blank" rel="noopener noreferrer"
          style={{ color: T.text, textDecoration: "underline", textUnderlineOffset: 3 }}>{label}</a>,
        part.slice(i + label.length),
      ];
    });
  });
  return parts;
}

// A single project, at its own URL. This replaces the click-to-open overlay so
// every project is a real page a crawler and a link can reach.
export default function ExperiencePage({ experience }) {
  const isMobile = useIsMobile();
  const [idx, setIdx] = useState(0);
  const stripRef = useRef(null);
  // Whether the thumbnails actually overflow, measured rather than guessed from a
  // count. Eight wide thumbnails overflow a phone and not a desktop, so a fixed
  // threshold shows arrows that scroll nothing.
  const [overflows, setOverflows] = useState(false);

  const p = experience;
  useDocumentHead(p.metaTitle, p.metaDesc);
  const media = p.gallery && p.gallery.length ? p.gallery : (p.image ? [p.image] : []);
  const videoSrc = p.video
    ? `https://www.youtube.com/embed/${p.video}?rel=0&modestbranding=1`
    : p.vimeo
      ? `https://player.vimeo.com/video/${p.vimeo}`
      : null;

  // Credits are authored as one string ("Agency: X. Client: Y. Photos: Z.") because
  // that is how they came out of the archive. Split them so they can be set as a
  // proper labelled list rather than a run-on line.
  const creditPairs = (p.credits || "")
    .split(/\.\s+(?=[A-Z][A-Za-z ]{1,24}:)/)
    .map((part) => part.trim().replace(/\.$/, ""))
    .filter(Boolean)
    .map((part) => {
      const i = part.indexOf(":");
      return i === -1 ? null : [part.slice(0, i).trim(), part.slice(i + 1).trim()];
    })
    .filter(Boolean);

  const pos = liveExperiences.findIndex((e) => e.slug === p.slug);
  const prev = liveExperiences[(pos - 1 + liveExperiences.length) % liveExperiences.length];
  const next = liveExperiences[(pos + 1) % liveExperiences.length];

  useEffect(() => {
    const el = stripRef.current;
    if (!el) return;
    const measure = () => setOverflows(el.scrollWidth > el.clientWidth + 4);
    measure();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    if (ro) ro.observe(el);
    window.addEventListener('resize', measure);
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [media.length]);

  const next_image = () => setIdx((idx + 1) % media.length);

  const scrollStrip = (dir) => {
    if (stripRef.current) stripRef.current.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  const StripArrow = ({ dir }) => (
    <button
      onClick={() => scrollStrip(dir)}
      aria-label={dir === -1 ? "Scroll thumbnails left" : "Scroll thumbnails right"}
      style={{
        position: "absolute", top: "50%", [dir === -1 ? "left" : "right"]: -6,
        transform: "translateY(-50%)", zIndex: 2,
        width: 28, height: 28, lineHeight: 1, padding: 0,
        background: T.bg, border: `1px solid ${T.border}`,
        display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
      }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = T.text; }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = T.border; }}
    >
      <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d={dir === -1 ? "M10 3L5 8L10 13" : "M6 3L11 8L6 13"}
          stroke={T.text} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );

  const label = (s) => (
    <span style={{
      fontFamily: T.sans, fontSize: 14, fontWeight: 400,
      color: T.textMuted, display: "block", marginBottom: 2,
    }}>{s}</span>
  );

  const Section = ({ heading, children }) => (
    <section style={{ marginTop: T.s.xl }}>
      <h2 style={{
        ...displayType, fontSize: isMobile ? 20 : 22, lineHeight: 1.2, margin: "0 0 10px",
      }}>{heading}</h2>
      <p style={{
        fontFamily: T.sans, fontSize: isMobile ? 15 : 17, color: T.textMuted,
        lineHeight: 1.75, maxWidth: 660, margin: 0,
      }}>{children}</p>
    </section>
  );

  return (
    <article style={{
      maxWidth: 940, margin: "0 auto",
      padding: isMobile ? `88px ${T.mobilePadX}px 60px` : `120px ${T.padX} 80px`,
    }}>
      <Link to="/" style={{
        fontFamily: T.sans, fontSize: 15, fontWeight: 500,
        color: T.text, textDecoration: "none", minHeight: 44,
        display: "inline-flex", alignItems: "center", gap: 8, marginBottom: T.s.xl,
      }}>
        <span aria-hidden="true">←</span> All work
      </Link>

      <h1 style={{
        ...displayType, fontSize: "clamp(34px, 5.4vw, 64px)",
        margin: "0 0 24px", lineHeight: 1.04,
      }}>{p.title}</h1>

      <div style={{ display: "flex", gap: 32, flexWrap: "wrap", marginBottom: T.s.xl }}>
        <div>{label("Client")}<span style={{ fontFamily: T.sans, fontSize: 16, fontWeight: 500, color: T.text }}>{p.client}</span></div>
        <div>{label("Role")}<span style={{ fontFamily: T.sans, fontSize: 16, fontWeight: 500, color: T.text }}>{p.role}</span></div>
        {p.year && <div>{label("Year")}<span style={{ fontFamily: T.sans, fontSize: 16, fontWeight: 500, color: T.text }}>{p.year}</span></div>}
      </div>

      {media.length > 0 && (
        <div
          onClick={media.length > 1 ? next_image : undefined}
          style={{
            // A fixed aspect box, so switching between a portrait and a landscape
            // shot does not resize the window and shove the thumbnails down the page.
            position: "relative",
            width: "100%",
            aspectRatio: isMobile ? "4 / 3" : "16 / 10",
            overflow: "hidden",
            // A whole portrait shot sits on the page color, so the bars read as
            // margin rather than a grey box.
            background: tallImages.has(media[idx]) ? T.bg : T.surface,
            marginBottom: T.s.md,
            cursor: media.length > 1 ? "pointer" : "default",
          }}
        >
          <img
            src={media[idx]}
            alt={`${p.title}, image ${idx + 1} of ${media.length}`}
            decoding="async"
            fetchpriority="high"
            style={{
              position: "absolute", inset: 0,
              width: "100%", height: "100%",
              // Portrait and square shots are shown whole on the surface well;
              // cropping them to the box cut off heads. See make-thumbs.py.
              objectFit: tallImages.has(media[idx]) ? "contain" : "cover",
              objectPosition: tallImages.has(media[idx]) ? "center" : (p.cropHint || "center"),
              display: "block",
            }}
          />
        </div>
      )}

      {media.length > 1 && (
        <div style={{ position: "relative", marginBottom: T.s.xl }}>
          {overflows && <StripArrow dir={-1} />}
          <div ref={stripRef} style={{
            display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4,
            scrollbarWidth: "none", msOverflowStyle: "none",
            WebkitOverflowScrolling: "touch",
            maskImage: overflows
              ? "linear-gradient(to right, transparent 0, black 34px, black calc(100% - 34px), transparent 100%)"
              : "none",
            WebkitMaskImage: overflows
              ? "linear-gradient(to right, transparent 0, black 34px, black calc(100% - 34px), transparent 100%)"
              : "none",
          }}>
            {media.map((img, i) => (
              <button
                key={img + i}
                onClick={() => setIdx(i)}
                aria-label={`View image ${i + 1}`}
                aria-current={i === idx}
                style={{
                  width: 72, height: 48, flexShrink: 0, padding: 0, cursor: "pointer",
                  border: i === idx ? `2px solid ${T.text}` : "2px solid transparent",
                  opacity: i === idx ? 1 : 0.55, transition: "all 0.3s ease",
                  background: T.surface, overflow: "hidden",
                }}
              >
                {/* An <img> rather than a background, so a missing derivative can fall
                    back to the original. These used to load the full-size photo for a
                    72x48 stamp — about 2 MB per page. */}
                <img
                  src={thumbFor(img)}
                  alt=""
                  aria-hidden="true"
                  decoding="async"
                  fetchpriority="low"
                  onError={(e) => {
                    if (e.currentTarget.src !== img) e.currentTarget.src = img;
                  }}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </button>
            ))}
          </div>
          {overflows && <StripArrow dir={1} />}
        </div>
      )}

      {videoSrc && (
        <div style={{ width: "100%", aspectRatio: "16/9", marginBottom: T.s.xl, background: T.surface }}>
          <iframe
            src={videoSrc}
            title={`${p.title}, video`}
            style={{ width: "100%", height: "100%", border: "none" }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      )}

      <Section heading="Brief">{p.brief}</Section>
      <Section heading="Approach">{p.approach}</Section>
      {p.outcome && <Section heading="Outcome">{withLinks(p.outcome, p.outcomeLinks)}</Section>}

      {p.stats && p.stats.length > 0 && (
        // Same look as the homepage results band: big numbers split by ink
        // dividers. Columns size to their numbers so "$67,411+" never collides;
        // a phone stacks them with the divider turned on its side.
        <div style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : `repeat(${p.stats.length}, max-content)`,
          padding: isMobile ? "8px 20px" : "36px 40px",
          background: T.accent,
          marginTop: T.s.xxl,
        }}>
          {p.stats.map((st, i) => (
            <div key={st.label} style={{
              display: "flex", flexDirection: "column", gap: isMobile ? 6 : 10,
              paddingTop: isMobile ? 18 : 4, paddingBottom: isMobile ? 18 : 4,
              paddingRight: isMobile || i === p.stats.length - 1 ? 0 : 36,
              paddingLeft: !isMobile && i > 0 ? 36 : 0,
              borderLeft: !isMobile && i > 0 ? `2px solid ${T.text}` : "none",
              borderTop: isMobile && i > 0 ? `2px solid ${T.text}` : "none",
            }}>
              <span style={{
                ...displayType, lineHeight: 1, whiteSpace: "nowrap",
                fontSize: isMobile ? 34 : "clamp(34px, 3.3vw, 50px)",
              }}>{st.stat}</span>
              <span style={{ fontFamily: T.sans, fontSize: isMobile ? 14 : 15, lineHeight: 1.4, color: T.text }}>
                {st.label}
              </span>
            </div>
          ))}
        </div>
      )}


      {creditPairs.length > 0 && (
        <section style={{ marginTop: T.s.xxl }}>
          <h2 style={{
            ...displayType, fontSize: isMobile ? 20 : 22, lineHeight: 1.2, margin: "0 0 16px",
          }}>Credits</h2>
          <dl style={{
            display: "grid", margin: 0, maxWidth: 660,
            gridTemplateColumns: isMobile ? "1fr" : "max-content 1fr",
            columnGap: T.s.md, rowGap: 9,
          }}>
            {creditPairs.map(([role, who]) => (
              <div key={role + who} style={{ display: "contents" }}>
                <dt style={{
                  fontFamily: T.sans, fontSize: 14, fontWeight: 600, color: T.text,
                }}>{role}</dt>
                <dd style={{
                  fontFamily: T.sans, fontSize: 14, color: T.textMuted,
                  margin: 0, marginBottom: isMobile ? 8 : 0,
                }}>{who}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {/* Previous outlined, next in orange: the way forward is the loud one. */}
      <nav aria-label="More projects" style={{
        display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
        gap: isMobile ? 10 : 16, marginTop: T.s.xxl,
      }}>
        {[["Previous project", prev, false], ["Next project", next, true]].map(([label, proj, isNext]) => (
          <Link key={label} to={proj.url} data-projnav style={{
            display: "flex", flexDirection: "column", gap: 10,
            alignItems: isNext && !isMobile ? "flex-end" : "flex-start",
            textAlign: isNext && !isMobile ? "right" : "left",
            padding: isMobile ? "20px" : "28px 32px",
            background: isNext ? T.accent : "transparent",
            boxShadow: isNext ? "none" : `inset 0 0 0 2px ${T.text}`,
            color: T.text, textDecoration: "none",
          }}>
            <span style={{ fontFamily: T.sans, fontSize: 13, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>
              {isNext ? `${label} →` : `← ${label}`}
            </span>
            <span data-projnav-title style={{ ...displayType, fontSize: isMobile ? 22 : "clamp(22px, 2vw, 30px)", lineHeight: 1.1 }}>
              {proj.title}
            </span>
          </Link>
        ))}
      </nav>
    </article>
  );
}
