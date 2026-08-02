#!/usr/bin/env python3
"""Static preview server for dist/, with caching turned off.

python -m http.server sends Last-Modified but no Cache-Control, so browsers apply
heuristic freshness and happily serve a stale index.html after a rebuild. That
looks like a site bug (stale layout, old scroll behaviour) when it is only the
browser holding an old page. Vercel sets proper headers, so this is a local-only
problem, but it makes reviewing a moving target.

Usage:  python3 scripts/preview-server.py [port]
"""
import functools, http.server, os, socketserver, sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 4173
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "dist")

class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

    def translate_path(self, path):
        # cleanUrls in vercel.json: /experiences/foo resolves to that directory's
        # index.html. Python's handler will not do that for an extensionless path.
        local = super().translate_path(path)
        if not os.path.exists(local):
            as_index = os.path.join(local, "index.html")
            if os.path.exists(as_index):
                return as_index
        return local

    def send_error(self, code, message=None, explain=None):
        # There is no SPA rewrite in production, so an unknown URL is a real 404
        # served from 404.html. Reproduce that here rather than showing Python's
        # default error page, which is what made the local 404 look broken.
        page = os.path.join(os.path.abspath(ROOT), "404.html")
        if code == 404 and os.path.exists(page):
            body = open(page, "rb").read()
            self.send_response(404)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            if self.command != "HEAD":
                self.wfile.write(body)
            return
        super().send_error(code, message, explain)

    def log_message(self, *args):
        pass  # quiet


if __name__ == "__main__":
    handler = functools.partial(NoCacheHandler, directory=os.path.abspath(ROOT))
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("", PORT), handler) as httpd:
        print("serving dist/ at http://localhost:%d (no cache)" % PORT)
        httpd.serve_forever()
