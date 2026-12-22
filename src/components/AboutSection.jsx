import React, { useState } from 'react';
import { useIsMobile } from '../hooks/useIsMobile';
import { T, displayType } from '../data/tokens';

const BIO = [
  "I design and produce conferences, launches, and brand activations that turn audiences into participants. Over fifteen years I've made them for Google, Apple, Nike, and Riot Games, and today I lead creative production for HubSpot's global events.",
  "I came up through the Bay Area's DIY immersive art scene, where the budget was mostly duct tape and the audience was part of the show. That still shapes how I work. People compare a conference to the last concert, science museum, or house party they went to, so that's the bar I design for.",
  "I'm a creative director and a producer, so I stay with an idea from the first sketch through the budget, the vendors, the build, and show day. That has meant a $30M briefing center for Google Cloud, and it has meant art festivals run by volunteers. I still serve on the board of one of the nonprofits behind them, Take 3 Presents.",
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
