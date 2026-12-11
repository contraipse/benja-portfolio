import { useState } from 'react';
import { Link } from 'react-router-dom';
import { T, displayType } from '../data/tokens';
import { urlForTitle } from '../data/experiences';

export function ProjectCard({ project, index, variant = "square", compact = false, mosaic = false }) {
  const [hovered, setHovered] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const href = urlForTitle(project.title);
  const aspectMap = { hero: "21/9", square: "4/3", tall: "3/4" };

  // A real anchor, not a click handler: middle-click, cmd-click and crawlers all
  // need this to be a link. Falls back to a plain div if a project has no page yet.
  const Wrapper = href ? Link : 'div';
  const wrapperProps = href
    ? { to: href, "aria-label": `View ${project.title}` }
    : { "aria-label": project.title };

  return (
    <Wrapper
      data-card=""
      {...wrapperProps}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        cursor: href ? "pointer" : "default",
        display: "block",
        textDecoration: "none",
        color: "inherit",
        ...(mosaic ? { height: "100%" } : {}),
      }}
    >
      <div style={{
        position: "relative", overflow: "hidden",
        aspectRatio: mosaic ? undefined : aspectMap[variant],
        ...(mosaic ? { height: "100%" } : {}),
        background: !imgLoaded ? `linear-gradient(90deg, ${T.surface} 25%, ${T.bg} 50%, ${T.surface} 75%)` : T.surface,
        backgroundSize: !imgLoaded ? "200% 100%" : "auto",
        animation: !imgLoaded ? "shimmer 1.5s ease-in-out infinite" : "none",
      }}>
        <img
          src={project.image}
          alt={project.title}
          loading={index === 0 ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => setImgLoaded(true)}
          style={{
            position: "absolute", inset: 0,
            width: "100%", height: "100%",
            objectFit: "cover", objectPosition: project.cropHint || "center",
            transform: hovered ? "scale(1.04)" : "scale(1)",
            transition: "transform 0.5s ease",
          }}
        />
        {/* Static bottom gradient in the ink black, so white type reads on any photo. */}
        <div style={{
          position: "absolute", inset: 0,
          // Archive tiles are small and their titles often wrap to two lines,
          // so their gradient runs darker and higher.
          background: compact
            ? "linear-gradient(to top, rgba(17,17,17,0.78), rgba(17,17,17,0) 60%)"
            : "linear-gradient(to top, rgba(17,17,17,0.66), rgba(17,17,17,0) 42%)",
        }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: compact ? "12px 14px 10px" : "20px 20px 18px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
            <div>
              <span style={{
                fontFamily: T.sans, fontSize: compact ? 12 : 14, fontWeight: 500, color: "#FFFFFF",
                display: "block", marginBottom: compact ? 4 : 6,
              }}>{project.year}</span>
              <h3 style={{
                ...displayType,
                fontSize: compact ? "clamp(14px, 1.5vw, 19px)" : "clamp(22px, 2.3vw, 34px)",
                color: "#FFFFFF", lineHeight: 1.08,
              }}>
                {project.title}
              </h3>
            </div>
          </div>
        </div>
      </div>
    </Wrapper>
  );
}
