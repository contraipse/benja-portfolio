import React, { useState } from 'react';
import { useIsMobile } from '../hooks/useIsMobile';
import { T, displayType } from '../data/tokens';

const BIO = [
  "Fifteen years of leading experiential creative and production, from flagship conferences for Google and Apple to volunteer-built art festivals, with teams of 50+ across five continents and budgets up to $30M.",
  "I work with brand and event marketing teams at tech and consumer companies on launches, stunts, and activations. I design experiences that turn audiences into participants and skeptics into believers, then see them through to show day: budget, vendors, schedule, and build. The technology works backstage so the people can be the show.",
  "I also serve on the Board of Directors for Take 3 Presents, a nonprofit nurturing creativity through experiential art.",
];

export function AboutSection() {
  const isMobile = useIsMobile();
  const [isWinking, setIsWinking] = useState(false);

  // Preload the wink image so the first hover doesn't flash.
  React.useEffect(() => {
    const img = new Image();
    img.src = "/img/portrait-wink.jpg";
  }, []);

  return (
    <section id="about" style={{
      padding: isMobile
        ? `64px ${T.mobilePadX}px`
        : `clamp(80px, 9vw, 128px) ${T.padX}`,
      position: "relative", zIndex: 1,
    }}>
      <div style={{
        display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1.1fr",
        gap: isMobile ? 32 : "clamp(40px, 5vw, 72px)", alignItems: "center",
      }}>
        <div style={{ overflow: "hidden", aspectRatio: "4/3.7", position: "relative", maxHeight: "70vh" }}>
          <img
            src={isWinking ? "/img/portrait-wink.jpg" : "/img/portrait.jpg"}
            alt="Portrait of Benja Juster, Creative Director and Experience Designer"
            onMouseEnter={() => setIsWinking(true)}
            onMouseLeave={() => setIsWinking(false)}
            onTouchStart={() => { setIsWinking(true); setTimeout(() => setIsWinking(false), 800); }}
            style={{
              width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 5%",
              background: T.surface, cursor: "pointer", display: "block",
            }}
          />
        </div>

        <div>
          <h2 style={{
            ...displayType,
            fontSize: isMobile ? "clamp(28px, 8vw, 38px)" : "clamp(26px, 3.5vw, 41px)",
            lineHeight: 1.08, textWrap: "balance", maxWidth: 520,
          }}>
            I translate complex ideas into human stories.
          </h2>
          {BIO.map((paragraph, i) => (
            <p key={i} style={{
              fontFamily: T.sans, fontSize: 16, color: T.textMuted,
              lineHeight: 1.7, marginTop: i === 0 ? 24 : 16, maxWidth: 520,
            }}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
