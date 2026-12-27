#!/usr/bin/env python3
"""Local demo server — written 2026-12-26. No Netlify. Deploy-ready anywhere Python runs.
Usage: python3 scripts/server.py [port]  (default 8765)"""
import json, os, sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import meko_adapter as meko
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "demo")

class H(SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=ROOT, **k)
    def _json(self, obj):
        b = json.dumps(obj).encode()
        self.send_response(200); self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(b))); self.end_headers(); self.wfile.write(b)
    def do_GET(self):
        if self.path == "/api/status":
            return self._json({"meko_live": meko.live(),
                "mode": "MEKO_LIVE" if meko.live() else "LOCAL_FALLBACK_NOT_MEKO"})
        return super().do_GET()
    def do_POST(self):
        n = int(self.headers.get("Content-Length", 0))
        data = json.loads(self.rfile.read(n) or b"{}")
        if self.path == "/api/meko/memory_add":
            text = f"[{data.get('subject')}] {data.get('value')} (source: {data.get('source') or 'none'})"
            return self._json(meko.memory_add(text, {"claim": data}))
        if self.path == "/api/meko/context_search":
            return self._json(meko.context_search(data.get("query", "")))
        self.send_response(404); self.end_headers()
    def log_message(self, *a): pass

if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
    print(f"Wiser demo http://127.0.0.1:{port} meko_live={meko.live()}")
    ThreadingHTTPServer(("127.0.0.1", port), H).serve_forever()
