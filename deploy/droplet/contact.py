"""Contact form for suterahijau.com on the droplet. Same contract as api/contact.ts.
POST /api/contact {name,email,message,reason?} -> Resend. Stdlib only."""
import json, os, threading, urllib.request, urllib.error
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

KEY = os.environ["RESEND_API_KEY"]
FROM = os.environ.get("CONTACT_FROM", "Sutera Hijau Website <noreply@orcasym.com>")
TO = os.environ.get("CONTACT_TO", "admin@suterahijau.com")
REASONS = ["Partner", "Research", "Investor", "Other"]
MAX_BODY = 16 * 1024
SLOTS = threading.BoundedSemaphore(8)  # at most 8 requests in flight


class H(BaseHTTPRequestHandler):
    timeout = 10  # socket timeout: a slow or silent client is dropped

    def _send(self, code, obj):
        body = json.dumps(obj).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path == "/healthz":
            return self._send(200, {"ok": True})
        self._send(405, {"error": "Method not allowed"})

    def do_POST(self):
        if not SLOTS.acquire(blocking=False):
            return self._send(503, {"error": "Busy, try again"})
        try:
            self._post()
        finally:
            SLOTS.release()

    def _post(self):
        if self.path.split("?")[0] != "/api/contact":
            return self._send(404, {"error": "Not found"})
        try:
            n = int(self.headers.get("Content-Length") or 0)
            if n < 0 or n > MAX_BODY:
                return self._send(413, {"error": "Message too long"})
            data = json.loads(self.rfile.read(n) or b"{}")
            if not isinstance(data, dict):
                data = {}
        except Exception:
            data = {}
        name, email, message = (str(data.get(k) or "").strip() for k in ("name", "email", "message"))
        if not name or not email or not message:
            return self._send(400, {"error": "All fields are required"})
        topic = data.get("reason") or "Other"
        if topic not in REASONS:
            return self._send(400, {"error": "Unknown reason"})
        if "\n" in name or "\r" in name or "\n" in email or "\r" in email or "@" not in email:
            return self._send(400, {"error": "All fields are required"})
        payload = {
            "from": FROM, "to": [TO], "reply_to": email,
            "subject": f"[Website] {topic}: enquiry from {name}"[:200],
            "text": f"Name: {name}\nEmail: {email}\nReason: {topic}\n\nMessage:\n{message}",
        }
        req = urllib.request.Request(
            "https://api.resend.com/emails", data=json.dumps(payload).encode(),
            headers={"Authorization": f"Bearer {KEY}", "Content-Type": "application/json",
                     "User-Agent": "suterahijau-contact/1"})
        try:
            with urllib.request.urlopen(req, timeout=15) as r:
                r.read()
        except urllib.error.HTTPError as e:
            print("resend refused", e.code, e.read()[:300], flush=True)
            return self._send(502, {"error": "Failed to send message"})
        except Exception as e:
            print("resend error", repr(e), flush=True)
            return self._send(500, {"error": "Failed to send message"})
        self._send(200, {"ok": True})

    def log_message(self, *a):
        pass


ThreadingHTTPServer(("0.0.0.0", 8650), H).serve_forever()
