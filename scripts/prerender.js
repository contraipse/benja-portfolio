// Renders every route to static HTML after the normal Vite build.
//
// Why this exists: benja.art is a client-rendered SPA, so a crawler that does not
// execute JavaScript received only "Please enable JavaScript to view this
// portfolio". Google usually renders JS. Most AI crawlers do not. Since the whole
// point of the project pages is being quotable by those crawlers, the HTML has to
// contain the words.
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');

const { render } = await import(path.join(dist, 'server', 'entry-server.js'));
const { liveExperiences } = await import(path.join(dist, 'server', 'entry-server.js'))
  .then(() => import(path.join(root, 'src', 'data', 'experiences.js')));

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf-8');

const routes = ['/', ...liveExperiences.map((e) => e.url)];
let written = 0;

for (const route of routes) {
  const { html, head } = render(route);

  // The root div is not empty in the template: it holds the "Please enable
  // JavaScript" noscript fallback. Replace its whole contents, which also
  // retires that message, since the page now has real HTML in it.
  const rootRe = /<div id="root">[\s\S]*?<\/div>/;
  if (!rootRe.test(template)) {
    throw new Error('prerender: could not find the #root container in dist/index.html');
  }
  let page = template.replace(rootRe, `<div id="root">${html}</div>\n`);

  if (head) {
    // Swap the homepage's head for this page's. Left as-is on "/".
    page = page
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${head.title}</title>`)
      .replace(/<meta name="description"[^>]*>/, '')
      .replace(/<link rel="canonical"[^>]*>/, '')
      .replace(/<meta property="og:[^>]*>/g, '')
      .replace(/<meta name="twitter:[^>]*>/g, '')
      // The template is index.html, so every page inherited the homepage's hero
      // preloads: a 320KB poster and a 13MB video that only the homepage renders.
      // Fonts stay — those are used everywhere.
      .replace(/<link rel="preload" as="image" href="\/img\/hero-poster\.jpg"[^>]*>\s*/, '')
      .replace(/<link rel="preload" as="video" href="\/img\/hero-reel\.mp4"[^>]*>\s*/, '')
      .replace('</head>', `${head.tags}\n</head>`);
  }

  const outDir = route === '/' ? dist : path.join(dist, route);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), page);
  written++;
}

// Sitemap, so the new pages get discovered rather than waiting to be stumbled on.
const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url>
    <loc>https://benja.art${r === '/' ? '/' : r}</loc>
    <lastmod>${today}</lastmod>
    <priority>${r === '/' ? '1.0' : '0.8'}</priority>
  </url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);

// Note for whoever touches vercel.json: there is deliberately no SPA rewrite.
// Every route above is written to a real file here, so a catch-all to /index.html
// could only ever catch URLs that do not exist, and would answer them with the
// homepage under a 200 — a soft 404. Without it, Vercel serves public/404.html
// with a real 404 status. If a route is ever added that is NOT prerendered, it
// needs either an entry in `routes` or the rewrite back.

// The server bundle exists only to be imported above. Left in place it would be
// fetchable at /server/entry-server.js, since Vercel serves everything in dist.
fs.rmSync(path.join(dist, 'server'), { recursive: true, force: true });

console.log(`prerendered ${written} routes, sitemap has ${routes.length} urls`);
