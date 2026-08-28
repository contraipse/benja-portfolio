import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { T } from '../data/tokens';
import { useIsMobile } from '../hooks/useIsMobile';
import { liveExperiences } from '../data/experiences';

// Unknown URLs used to <Navigate> to the homepage. That is a soft 404: the visitor
// silently loses the address they typed, and a crawler records a real page at a
// bogus URL. Say what happened instead, and tell robots not to index it.
//
// This has a twin at public/404.html, which Vercel serves for paths that never
// reach React (a bad /experiences/... slug hits the filesystem first). The two are
// kept deliberately identical in wording and styling — change one, change both.
export default function NotFound() {
  const isMobile = useIsMobile();
  const suggestions = liveExperiences.slice(0, 4);

  useEffect(() => {
    document.title = 'Page not found — Benja Juster';
    const tag = document.createElement('meta');
    tag.name = 'robots';
    tag.content = 'noindex';
    document.head.appendChild(tag);
    return () => tag.remove();
  }, []);

  return (
    <main style={{
      // Deeper top padding than a project page. The content here is four lines
      // long, and at the standard 120px it hangs off the top of an empty screen.
      maxWidth: 940, margin: '0 auto',
      padding: isMobile ? `120px ${T.mobilePadX}px 80px` : `180px ${T.padX} 120px`,
    }}>
      <p style={{
        fontFamily: T.sans, fontSize: 11, fontWeight: 600, letterSpacing: T.track,
        textTransform: 'uppercase', color: T.textFaint, margin: '0 0 16px',
      }}>404</p>

      <h1 style={{
        fontFamily: T.serif, fontSize: 'clamp(32px, 5vw, 54px)', fontWeight: 300,
        color: T.text, margin: '0 0 20px', lineHeight: 1.1,
      }}>That page isn’t here.</h1>

      <p style={{
        fontFamily: T.sans, fontSize: isMobile ? 15 : 17, color: T.textMuted,
        lineHeight: 1.75, maxWidth: 560, margin: '0 0 40px',
      }}>
        It may have moved when the site was rebuilt. The work is all still up —
        start from the{' '}
        <Link to="/" style={{
          color: T.text, textDecoration: 'underline', textUnderlineOffset: 3,
        }}>homepage</Link>, or pick one of these.
      </p>

      <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 12 }}>
        {suggestions.map((e) => (
          <li key={e.slug}>
            <Link
              to={e.url}
              style={{
                fontFamily: T.sans, fontSize: 15, color: T.textMuted,
                textDecoration: 'none', display: 'inline-flex', alignItems: 'center',
                gap: 8, minHeight: 32, transition: 'color 0.3s ease',
              }}
              onMouseEnter={(ev) => { ev.currentTarget.style.color = T.text; }}
              onMouseLeave={(ev) => { ev.currentTarget.style.color = T.textMuted; }}
            >
              {e.title} <span aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
