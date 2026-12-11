import React, { useState } from 'react';
import { useIsMobile } from '../hooks/useIsMobile';
import { T, displayType } from '../data/tokens';
import { useSkillsLayout, AboutSkills } from './SkillsBand';

export function AboutSection() {
  const isMobile = useIsMobile();
  const [isWinking, setIsWinking] = useState(false);
  const skillsLayout = useSkillsLayout();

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
            fontSize: isMobile ? "clamp(28px, 8vw, 38px)" : "clamp(32px, 3.9vw, 58px)",
            lineHeight: 1.08, textWrap: "balance",
          }}>
            I translate complex ideas into human stories.
          </h2>
          <p style={{
            fontFamily: T.sans, fontSize: 16, color: T.textMuted,
            lineHeight: 1.7, marginTop: 24, maxWidth: 520,
          }}>
            Fifteen years of leading experiential creative, from flagship conferences for Google and Apple to volunteer-built art festivals. I design experiences that turn audiences into participants, and skeptics into believers. I build immersive environments where the technology works backstage so the people can be the show. Getting there has meant teams of 50+, five continents, and budgets over $30M. I also serve on the Board of Directors for Take 3 Presents, a nonprofit nurturing creativity through experiential art.
          </p>
          {skillsLayout === "about" && <AboutSkills />}
        </div>
      </div>
    </section>
  );
}
