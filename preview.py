"""Serve the static export only, on this computer."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from functools import partial
from pathlib import Path
import sys

class PreviewServer(ThreadingHTTPServer):
    request_queue_size = 128

class Site(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, ".js": "text/javascript", ".css":"text/css"}

root = Path(__file__).resolve().parent / "out"
if not (root / "index.html").exists():
    raise SystemExit("Run npm run build first")
PreviewServer(("127.0.0.1", int(sys.argv[1]) if len(sys.argv)>1 else 3100), partial(Site, directory=str(root))).serve_forever()
