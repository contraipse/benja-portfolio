import { useState } from 'react';
import { useIsomorphicLayoutEffect } from './useIsomorphicLayoutEffect';

export function useIsMobile(breakpoint = 768) {
  // Always start desktop-shaped, in the browser too. Prerendering runs in Node
  // where there is no window, so the static HTML is desktop; measuring the real
  // width on the first client render would then disagree with that HTML and fail
  // hydration on every phone. The layout effect below corrects it before paint.
  const [isMobile, setIsMobile] = useState(false);
  useIsomorphicLayoutEffect(() => {
    const mq = window.matchMedia(`(max-width: ${breakpoint}px)`);
    setIsMobile(mq.matches);
    const handler = (e) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [breakpoint]);
  return isMobile;
}
