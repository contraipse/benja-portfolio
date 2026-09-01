import { useState, useRef } from 'react';
import { useIsomorphicLayoutEffect } from './useIsomorphicLayoutEffect';

// Reveal-on-scroll, written so it does not break hydration.
//
// The old version seeded state with `typeof window === 'undefined'`: true on the
// server, false in the browser. But hydration compares the server HTML against the
// FIRST client render, and those two disagreed on every revealed element — React
// threw #418, gave up, and re-rendered the whole page from scratch. The rule is
// that the first client render must match the server, whatever the environment.
//
// So both start visible, which is also the correct no-JS state. A layout effect
// then hides anything still below the fold and lets the observer bring it back.
// Nothing flashes, because the only elements that get hidden are off screen.
// Arriving at a section by anchor is the one case where the reveal is wrong.
// The visitor asked to be here and is already looking at it, so a fade-in reads
// as a blank screen for the length of the transition delay — worst on the
// footer, where every element is gated and Contact in the nav lands you there.
// The hook returns a third value, `instant`, for components to drop their
// transition when the section was reached that way rather than scrolled to.
export function useInView(opts = {}) {
  const [visible, setVisible] = useState(true);
  const [instant, setInstant] = useState(false);
  const ref = useRef(null);

  useIsomorphicLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;

    const isHashTarget = () => !!node.id && window.location.hash === `#${node.id}`;

    // Page loaded straight at this section: never hide it in the first place.
    if (isHashTarget()) {
      setInstant(true);
      return;
    }

    if (node.getBoundingClientRect().top < window.innerHeight) return;

    setVisible(false);
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: opts.threshold || 0.15 }
    );
    obs.observe(node);

    // Same-page nav click. The observer would fire here too, but a beat later
    // and with the transition still running, so this gets there first.
    const onHashChange = () => {
      if (!isHashTarget()) return;
      setInstant(true);
      setVisible(true);
      obs.disconnect();
    };
    window.addEventListener('hashchange', onHashChange);

    return () => {
      obs.disconnect();
      window.removeEventListener('hashchange', onHashChange);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opts.threshold]);

  return [ref, visible, instant];
}
