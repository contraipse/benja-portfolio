import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// A client-side router keeps the scroll position when the URL changes, so clicking
// a project from halfway down the homepage would land you halfway down the project
// page. The browser does this for real page loads; a router has to do it itself.
//
// Two things it must NOT do, both of which it did before:
//   - Fight an anchor. The nav links to /#work with a plain <a>, so arriving from a
//     project page is a real page load with a hash. Scrolling to top on mount threw
//     away the browser's jump to that section.
//   - Fight the Back button. On POP the browser restores the previous position,
//     which is the entire point of going back to a long list of work.
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (hash) return;
    if (navigationType === 'POP') return;
    window.scrollTo(0, 0);
  }, [pathname, hash, navigationType]);

  return null;
}
