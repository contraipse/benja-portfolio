// Password gate for the dungeon: the page and every photo under /img/dungeon/.
//
// Vercel runs this on its servers before a matching file is served, so nothing
// behind the gate reaches a browser without the password. It replaces a check
// that ran in the browser, which anyone could read in this public repo and which
// never covered the photos at all.
//
// The password lives in the DUNGEON_PASSWORD environment variable in Vercel,
// never in the code. If it is unset, the dungeon stays locked for everyone.
// Changing it signs everyone out, because the cookie is derived from it.
import { next } from '@vercel/functions';

export const config = {
  runtime: 'nodejs',
  matcher: ['/dungeon', '/dungeon.html', '/dungeon/:path*', '/img/dungeon/:path*'],
};

const COOKIE = 'dungeon_auth';
const MAX_AGE = 60 * 60 * 24 * 30; // stay signed in for 30 days
const enc = new TextEncoder();

async function hmac(key, msg) {
  const k = await crypto.subtle.importKey('raw', enc.encode(key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', k, enc.encode(msg)));
  return btoa(String.fromCharCode(...sig)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

// Compare without bailing at the first differing character.
function same(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

const token = (password) => hmac(password, 'benja-dungeon-v1');

function readCookie(request, name) {
  const header = request.headers.get('cookie') || '';
  for (const part of header.split(';')) {
    const [k, ...v] = part.trim().split('=');
    if (k === name) return v.join('=');
  }
  return null;
}

const cookie = (value, maxAge) =>
  `${COOKIE}=${value}; Path=/; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Lax`;

function loginPage({ error = false, status = 401 } = {}) {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex, nofollow">
<title>The Dungeon — Benja Juster</title>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300&family=Space+Grotesk:wght@400;500&display=swap" rel="stylesheet">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { min-height: 100vh; display: flex; align-items: center; justify-content: center;
    background: #FAF7F2; color: #211E19; font-family: 'Space Grotesk', system-ui, sans-serif; padding: 24px; }
  main { width: 100%; max-width: 420px; }
  h1 { font-family: 'Fraunces', Georgia, serif; font-weight: 300; font-size: clamp(36px, 8vw, 54px); line-height: 1.1; margin-bottom: 16px; }
  p { color: #6E6A62; font-size: 15px; line-height: 1.6; margin-bottom: 28px; }
  form { display: flex; gap: 8px; }
  label { position: absolute; left: -9999px; }
  input { flex: 1; min-width: 0; font: inherit; font-size: 16px; padding: 12px 14px; color: #211E19;
    background: #FAF7F2; border: 1px solid #DED9D0; border-radius: 0; }
  input:focus-visible, button:focus-visible, a:focus-visible { outline: 2px solid rgba(33,30,25,0.6); outline-offset: 2px; }
  button { font: inherit; font-size: 14px; font-weight: 500; padding: 12px 20px; cursor: pointer;
    color: #FAF7F2; background: #211E19; border: 1px solid #211E19; border-radius: 0; }
  .error { color: #8A2B1E; font-size: 14px; margin: 14px 0 0; }
  .back { display: inline-block; margin-top: 36px; color: #6E6A62; font-size: 13px; }
</style>
</head>
<body>
<main>
  <h1>The Dungeon</h1>
  <p>An archive of early work. Enter the password to go in.</p>
  <form method="POST" action="/dungeon/login">
    <label for="pw">Password</label>
    <input id="pw" name="password" type="password" autocomplete="current-password" required autofocus>
    <button type="submit">Enter</button>
  </form>
  ${error ? '<p class="error" role="alert">That password didn’t work.</p>' : ''}
  <a class="back" href="/">← Back to benja.art</a>
</main>
</body>
</html>`;
  return new Response(html, {
    status,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

export default async function middleware(request) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, '') || '/';
  const password = process.env.DUNGEON_PASSWORD;

  if (!password) {
    return new Response('The dungeon is locked.', { status: 503, headers: { 'Cache-Control': 'no-store' } });
  }

  if (path === '/dungeon/logout') {
    return new Response(null, {
      status: 303,
      headers: { Location: '/dungeon', 'Set-Cookie': cookie('', 0), 'Cache-Control': 'no-store' },
    });
  }

  if (path === '/dungeon/login') {
    if (request.method !== 'POST') {
      return new Response(null, { status: 303, headers: { Location: '/dungeon' } });
    }
    let attempt = '';
    try {
      const form = await request.formData();
      attempt = String(form.get('password') || '');
    } catch {
      // A malformed body is just a wrong password.
    }
    // Compare digests rather than the strings, so length and content both stay hidden.
    if (same(await token(attempt.trim()), await token(password))) {
      return new Response(null, {
        status: 303,
        headers: { Location: '/dungeon', 'Set-Cookie': cookie(await token(password), MAX_AGE), 'Cache-Control': 'no-store' },
      });
    }
    // A short pause makes guessing slow without bothering a person.
    await new Promise((r) => setTimeout(r, 600));
    return loginPage({ error: true });
  }

  const given = readCookie(request, COOKIE);
  const authed = given && same(given, await token(password));

  if (!authed) {
    if (path.startsWith('/img/dungeon/')) {
      return new Response('Not found', { status: 404, headers: { 'Cache-Control': 'no-store' } });
    }
    return loginPage();
  }

  // Signed in: serve the file, but tell browsers and any shared cache in between
  // that it is for this visitor only.
  return next({ headers: { 'Cache-Control': 'private, max-age=3600' } });
}
