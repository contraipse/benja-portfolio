import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';
import { findExperience } from './data/experiences';

const SITE = 'https://benja.art';
const esc = (s) => String(s || '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Head tags per route. The client never sees these; they exist so that a crawler
// which does not run JavaScript still gets a title, a description and structured
// data. That was the whole reason for prerendering.
function headFor(url) {
  const e = findExperience(url);
  if (!e) return null;

  const image = e.image ? `${SITE}/${e.image.replace(/^\//, '')}` : `${SITE}/img/hero-next.jpg`;
  const canonical = `${SITE}${e.url}`;

  // The image the carousel actually opens on, which is the page's largest paint.
  // Not the same as e.image on 13 of the projects, so mirror ExperiencePage's
  // expression rather than assuming. Preloading it means the browser starts the
  // fetch from the <head>, instead of waiting to discover it in the body and
  // queueing it behind the thumbnail strip.
  const firstMedia = (e.gallery && e.gallery.length) ? e.gallery[0] : e.image;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: e.title,
    headline: e.metaTitle,
    description: e.metaDesc,
    url: canonical,
    image,
    creator: { '@type': 'Person', name: 'Benja Juster', url: SITE, jobTitle: e.role },
    ...(e.year ? { dateCreated: e.year } : {}),
    ...(e.client ? { sourceOrganization: { '@type': 'Organization', name: e.client } } : {}),
    about: e.brief,
  };

  return {
    title: e.metaTitle,
    tags: [
      ...(firstMedia
        ? [`<link rel="preload" as="image" href="${esc(firstMedia)}" fetchpriority="high" />`]
        : []),
      `<meta name="description" content="${esc(e.metaDesc)}" />`,
      `<link rel="canonical" href="${canonical}" />`,
      `<meta property="og:type" content="article" />`,
      `<meta property="og:url" content="${canonical}" />`,
      `<meta property="og:title" content="${esc(e.metaTitle)}" />`,
      `<meta property="og:description" content="${esc(e.metaDesc)}" />`,
      `<meta property="og:image" content="${image}" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:title" content="${esc(e.metaTitle)}" />`,
      `<meta name="twitter:description" content="${esc(e.metaDesc)}" />`,
      `<meta name="twitter:image" content="${image}" />`,
      `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
    ].join('\n'),
  };
}

export function render(url) {
  const html = renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </React.StrictMode>
  );
  return { html, head: headFor(url) };
}
