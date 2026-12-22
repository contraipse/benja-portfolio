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
      // poster preload (320KB), which only the homepage renders. Fonts stay —
      // those are used everywhere.
      .replace(/<link rel="preload" as="image" href="\/img\/hero-poster\.jpg"[^>]*>\s*/, '')
      .replace('</head>', `${head.tags}\n</head>`);
  }

  const outDir = route === '/' ? dist : path.join(dist, route);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), page);
  written++;
}

// Sitemap, so the new pages get discovered rather than waiting to be stumbled on.
// No <lastmod>: stamping every URL with the build date on every deploy tells Google
// all pages changed every time, and it learns to ignore the field. No <priority>:
// Google ignores it.
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url><loc>https://benja.art${r === '/' ? '/' : r}</loc></url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);

// llms.txt (llmstxt.org): a plain-text map of the site for AI tools, built from
// the same project data as the pages so it never drifts. The summary reuses the
// homepage meta description, so the wording here is already approved copy.
const metaDesc = (template.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
const llms = `# Benja Juster

> ${metaDesc}

Benja Juster is an experiential creative director and producer based in Los Angeles. Juster designs and produces conferences, launches, and brand activations that turn audiences into participants, and leads creative production for HubSpot's global events. Past work runs from a $30M briefing center for Google Cloud to art festivals run by volunteers. Juster also serves on the board of Take 3 Presents, a nonprofit behind some of those festivals. Every project below has its own case study page with the brief, the approach, the outcome, and full credits.

## Projects

${liveExperiences.map((e) => `- [${e.title}](https://benja.art${e.url}): ${e.metaDesc}`).join('\n')}

## Contact

- Email: hello@benja.art
- [LinkedIn](https://www.linkedin.com/in/benjajuster/)
- [About and contact](https://benja.art/#about)
`;
fs.writeFileSync(path.join(dist, 'llms.txt'), llms);

// Note for whoever touches vercel.json: there is deliberately no SPA rewrite.
// Every route above is written to a real file here, so a catch-all to /index.html
// could only ever catch URLs that do not exist, and would answer them with the
// homepage under a 200 — a soft 404. Without it, Vercel serves public/404.html
// with a real 404 status. If a route is ever added that is NOT prerendered, it
// needs either an entry in `routes` or the rewrite back.

// The server bundle exists only to be imported above. Left in place it would be
// fetchable at /server/entry-server.js, since Vercel serves everything in dist.
fs.rmSync(path.join(dist, 'server'), { recursive: true, force: true });

console.log(`prerendered ${written} routes, sitemap has ${routes.length} urls, llms.txt written`);
