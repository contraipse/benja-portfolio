import { useState, useEffect, useRef } from 'react';
import { T } from '../data/tokens';
import { useIsMobile } from '../hooks/useIsMobile';

export default function Hero() {
  const isMobile = useIsMobile();
  const [loaded, setLoaded] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const sectionRef = useRef(null);
  const inViewRef = useRef(true);
  const rafRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 200);
    return () => clearTimeout(t);
  }, []);

  // Track mouse position for the kinetic "movements." word —
  // rAF-throttled, and only while the hero is in view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { inViewRef.current = entry.isIntersecting; },
      { threshold: 0 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);

    const onMove = (e) => {
      if (!inViewRef.current || rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        setMousePos({
          x: e.clientX / window.innerWidth,
          y: e.clientY / window.innerHeight,
        });
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("mousemove", onMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // The entrance runs as a CSS animation, not state. It used to start from
  // `loaded` (false until JS ran, plus 200ms), which put opacity:0 on the
  // headline in the prerendered HTML: a blank hero without JavaScript, and the
  // largest paint held back until the bundle loaded. A keyframe starts on first
  // paint from the static HTML, and server and client render the same style.
  const reveal = (delay) => ({
    animation: `heroReveal 0.9s cubic-bezier(0.16,1,0.3,1) ${delay}s both`,
  });

  const kineticWord = (
    <span style={{ fontStyle: "italic", whiteSpace: "nowrap" }}>
      {isMobile ? (
        <span style={{ display: "inline-flex" }}>
          {"movements".split("").map((ch, i) => (
            <span key={i} style={{
              display: "inline-block",
              color: T.text,
              animation: loaded ? `mobileLetterWave 3s ease-in-out ${i * 0.15}s infinite` : "none",
              transformOrigin: "center bottom",
            }}>{ch}</span>
          ))}
        </span>
      ) : (
        "movements".split("").map((ch, i) => {
          const letterCenter = (i / 8);
          const dx = mousePos.x - letterCenter;
          const dy = mousePos.y - 0.5;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const influence = Math.max(0, 1 - dist * 1.8);
          const yOff = influence * dy * -40;
          const xOff = influence * dx * -20;
          const rotate = influence * dx * 12;

          return (
            <span key={i} style={{
              display: "inline-block",
              color: T.text,
              transform: loaded
                ? `translate(${xOff}px, ${yOff}px) rotate(${rotate}deg)`
                : "none",
              transition: "transform 0.15s cubic-bezier(0.16, 1, 0.3, 1)",
              transformOrigin: "center bottom",
            }}>{ch}</span>
          );
        })
      )}
    </span>
  );

  return (
    <section ref={sectionRef} style={{
      position: "relative",
      zIndex: 1,
      padding: isMobile
        ? `108px ${T.mobilePadX}px 48px`
        : `clamp(140px, 18vh, 200px) ${T.padX} clamp(48px, 7vw, 96px)`,
    }}>

      {/* Split: statement left, 16:9 reel right */}
      <div style={{
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
        gap: isMobile ? 28 : "clamp(32px, 4vw, 64px)",
        alignItems: "center",
      }}>
        {/* min-width: 0 so the nowrap subtitle's min-content can't inflate the
            left fr track — without it the "even" split renders ~59/41. */}
        <div style={{ minWidth: 0 }}>
          {/* Overline — no rule; the label carries itself. */}
          <div style={{ ...reveal(0.1), marginBottom: isMobile ? 20 : 24 }}>
            <span style={{
              fontFamily: T.sans,
              fontSize: isMobile ? 11 : 13,
              fontWeight: 500,
              letterSpacing: T.track,
              textTransform: "uppercase",
              color: T.textMuted,
            }}>
              Experiential Creative Leader
            </span>
          </div>

          {/* Display statement — stepped down to hold 3 lines in the narrower column */}
          <h1 style={{
            ...reveal(0.22),
            fontFamily: T.serif,
            fontSize: isMobile ? "clamp(38px, 11vw, 58px)" : "clamp(44px, 4.6vw, 88px)",
            fontWeight: isMobile ? 400 : 600,
            lineHeight: isMobile ? 1.08 : 1.04,
            letterSpacing: "-0.02em",
            color: T.text,
            margin: 0,
          }}>
            I create experiences that turn moments into {kineticWord}.
          </h1>

          {/* Range. The sentence sits on one line wherever the column can hold it
              (roughly 1100px viewport and up) and wraps below that. Nowrap on the
              paragraph itself was worse than it looked: at the 15px floor the line
              is a fixed 457px, so on narrow desktops it overran the column and the
              section's overflow clipped the tail. The nowrap now lives on the two
              emphasised phrases, which is the only break we actually care about. */}
          <p style={{
            ...reveal(0.34),
            fontFamily: T.sans,
            fontSize: isMobile ? 15 : "clamp(15px, 1.35vw, 19px)",
            lineHeight: 1.5,
            color: T.textFaint,
            margin: 0,
            paddingTop: 24,
            textWrap: "pretty",
          }}>
            From <span style={{ color: T.text, fontWeight: 500, whiteSpace: "nowrap" }}>flagship conferences</span>
            {" "}to <span style={{ color: T.text, fontWeight: 500, whiteSpace: "nowrap" }}>underground immersive festivals</span>.
          </p>
        </div>

        {/* Showreel — square corners, 16:9 held on desktop and 16:10 on mobile */}
        <figure style={{ ...reveal(0.5), margin: 0 }}>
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
        </figure>
      </div>

    </section>
  );
}
