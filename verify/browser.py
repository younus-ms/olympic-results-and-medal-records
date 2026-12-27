#!/usr/bin/env python3
"""Render the app in headless Chrome with ?figures=1 and save what the page printed.

    python3 verify/browser.py            -> verify/figures.json

The app writes every figure it displays (any element carrying data-k) into a
<pre id="figures"> element after walking all six screens. This script only runs
Chrome and saves that JSON; verify/verify.py then recomputes the same figures
from data/raw/*.csv with its own code and compares the two.
"""
import json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APP = os.path.join(ROOT, "dist", "Olympic-Results.html")
OUT = os.path.join(ROOT, "verify", "figures.json")
CHROME = os.environ.get("CHROME", "google-chrome")


def main():
    if not os.path.exists(APP):
        print("build the app first: python3 build/build.py")
        return 1
    cmd = [CHROME, "--headless=new", "--no-sandbox", "--disable-gpu", "--dump-dom",
           "file://" + APP + "?figures=1"]
    out = subprocess.run(cmd, capture_output=True, text=True, timeout=300).stdout
    m = re.search(r'<pre id="figures">(.*?)</pre>', out, re.S)
    if not m:
        print("the page printed no figures block; run ?selftest=1 to see the JavaScript error")
        return 1
    data = json.loads(m.group(1))
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=0, sort_keys=True)
    print("saved %d figures to %s" % (len(data), OUT))
    return 0


if __name__ == "__main__":
    sys.exit(main())
