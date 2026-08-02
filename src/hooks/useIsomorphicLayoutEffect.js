import { useEffect, useLayoutEffect } from 'react';

// useLayoutEffect runs before the browser paints, which is what these hooks need:
// they correct a deliberately server-shaped first render, and doing that in a
// plain useEffect would let the wrong layout paint for a frame. React warns if
// useLayoutEffect is called during server rendering, so fall back there.
export const useIsomorphicLayoutEffect =
  typeof window === 'undefined' ? useEffect : useLayoutEffect;
