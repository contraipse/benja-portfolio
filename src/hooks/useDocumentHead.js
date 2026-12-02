import { useEffect } from 'react';

// The prerendered HTML carries the right title and description for every page, so
// crawlers and shared links are correct. But a client-side route change swaps the
// body without touching <head>, so the browser tab keeps whatever page you landed
// on first. This syncs them on navigation.
export function useDocumentHead(title, description) {
  useEffect(() => {
    if (title) document.title = title;
    if (description) {
      let tag = document.querySelector('meta[name="description"]');
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', 'description');
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', description);
    }
    let link = document.querySelector('link[rel="canonical"]');
    // Strip a trailing slash so /experiences/foo/ does not declare itself the
    // canonical copy of /experiences/foo. Matches what the prerender writes.
    const path = window.location.pathname.replace(/\/+$/, '') || '/';
    if (link) link.setAttribute('href', 'https://benja.art' + path);
  }, [title, description]);
}
