#!/usr/bin/env python3
"""Assemble the single-file offline app from src/ and data/.

    python3 build/build.py            -> dist/Olympic-Results.html

The output is one HTML file with the snapshot embedded as JSON, the CSS inline
and every script inline, so it opens by double-click with no network access.
"""
import json, os, sys, hashlib, datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "src")
JS_ORDER = ["01-core.js", "02-ex.js", "03-screens.js", "04-ana-core.js", "05-ana-egypt.js",
            "06-ana-factory.js", "06b-ana-t2.js", "07-ana-s2.js", "07b-ana-s1b.js", "07c-ana-s1c.js",
            "07d-ana-s2b.js", "07e-ana-s2c.js", "07f-ana-s2d.js", "08-ana-s34.js", "08b-ana-s3b.js",
            "08c-ana-s3c.js", "09-ana-s45.js", "09b-ana-s4b.js", "09c-ana-s4c.js", "10-ana-s5.js",
            "10b-ana-s5b.js", "10c-ana-audit.js", "10d-ana-audit2.js", "11-wire.js"]

MERGE_JS = """
(function () {
  var save = LANG, arA, arS, enA;
  LANG = "ar"; __buildANA(); arA = ANA.slice(); arS = SECS.slice();
  ANA.length = 0; SECS.length = 0;
  LANG = "en"; __buildANA(); enA = ANA.slice();
  ANA.forEach(function (a, i) {
    var b = arA[i], c = enA[i];
    if (!b || !c) return;
    a.t = [b.t[0], c.t[1]];
    a.s = [b.s[0], c.s[1]];
    if (b.ex && c.ex) a.ex = { what: [b.ex.what[0], c.ex.what[1]], ana: [b.ex.ana ? b.ex.ana[0] : null, c.ex.ana ? c.ex.ana[1] : null], why: [b.ex.why ? b.ex.why[0] : null, c.ex.why ? c.ex.why[1] : null] };
  });
  SECS.forEach(function (s2, i) { if (arS[i]) { s2.ar = arS[i].ar; s2.en = enA.length ? s2.en : s2.en; } });
  LANG = save;
})();
"""

def read(p):
    with open(p, encoding="utf-8") as f:
        return f.read()

def main():
    head = read(os.path.join(SRC, "head.html"))
    css = read(os.path.join(SRC, "style.css"))
    body = read(os.path.join(SRC, "body.html"))
    tail = read(os.path.join(SRC, "tail.html"))
    data = read(os.path.join(ROOT, "data", "data.json"))
    # keep the JSON safe inside a <script> element
    data = data.replace("</", "<\\/")
    parts = [head, css, body,
             '\n<script id="od-data" type="application/json">' + data + "</script>\n",
             "<script>\n"]
    SEC_FILES = ["05-ana-egypt.js", "06-ana-factory.js", "06b-ana-t2.js", "07-ana-s2.js",
                 "07b-ana-s1b.js", "07c-ana-s1c.js", "07d-ana-s2b.js", "07e-ana-s2c.js", "07f-ana-s2d.js",
                 "08-ana-s34.js", "08b-ana-s3b.js", "08c-ana-s3c.js", "09-ana-s45.js", "09b-ana-s4b.js",
                 "09c-ana-s4c.js", "10-ana-s5.js", "10b-ana-s5b.js", "10c-ana-audit.js", "10d-ana-audit2.js"]
    for name in JS_ORDER:
        p = os.path.join(SRC, "js", name)
        if name == "05-ana-egypt.js":
            parts.append("/* ---- analyses, built once per language and merged ---- */\n")
            parts.append("function __buildANA(){\n")
            for f2 in SEC_FILES:
                parts.append("/* -- %s -- */\n" % f2)
                parts.append(read(os.path.join(SRC, "js", f2)))
                parts.append("\n")
            parts.append("}\n")
            parts.append(MERGE_JS)
            continue
        if name in SEC_FILES:
            continue
        parts.append("/* ---- %s ---- */\n" % name)
        parts.append(read(p))
        parts.append("\n")
    parts.append("</script>\n")
    parts.append(tail)
    html = "".join(parts)
    out_dir = os.path.join(ROOT, "dist")
    os.makedirs(out_dir, exist_ok=True)
    out = os.path.join(out_dir, "Olympic-Results.html")
    with open(out, "w", encoding="utf-8") as f:
        f.write(html)
    size = os.path.getsize(out)
    print("wrote %s  (%d bytes, %.1f KB)" % (out, size, size / 1024))
    print("sha256 %s" % hashlib.sha256(html.encode("utf-8")).hexdigest()[:16])
    print("built %s" % datetime.datetime.utcnow().strftime("%Y-%m-%dT%H:%M:%SZ"))

if __name__ == "__main__":
    main()
