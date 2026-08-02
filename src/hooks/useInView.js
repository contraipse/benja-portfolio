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
export function useInView(opts = {}) {
  const [visible, setVisible] = useState(true);
  const ref = useRef(null);

  useIsomorphicLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;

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
    return () => obs.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opts.threshold]);

  return [ref, visible];
}
