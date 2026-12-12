#!/usr/bin/env python3
"""Render the four deterministic Emberdeep screenshots (1280x480).

Uses a locally installed headless Chromium shell. The game stages each
scene from ?shot=1..4 with fixed seeds, so re-runs are byte-identical.
"""
import glob
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))


def find_chrome():
    pats = [
        os.path.expanduser("~/.cache/ms-playwright/chromium_headless_shell-*/"
                           "chrome-headless-shell-linux64/chrome-headless-shell"),
        os.path.expanduser("~/.cache/ms-playwright/chromium-*/"
                           "chrome-linux/chrome"),
    ]
    for pat in pats:
        hits = sorted(glob.glob(pat))
        if hits:
            return hits[-1]
    return "chromium"


def main(outdir):
    chrome = find_chrome()
    os.makedirs(outdir, exist_ok=True)
    game = os.path.join(ROOT, "game", "index.html")
    for n in range(1, 5):
        out = os.path.join(outdir, "shot%d.png" % n)
        cmd = [chrome, "--headless", "--disable-gpu", "--no-sandbox",
               "--hide-scrollbars", "--window-size=1280,480",
               "--virtual-time-budget=3000",
               "--screenshot=" + out,
               "file://" + game + "?shot=" + str(n)]
        r = subprocess.run(cmd, capture_output=True, text=True, timeout=60)
        if r.returncode != 0 or not os.path.exists(out):
            print("shot%d FAILED rc=%s" % (n, r.returncode))
            print(r.stderr[-500:])
            return 1
        print("shot%d.png %d bytes" % (n, os.path.getsize(out)))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1
                  else os.path.join(ROOT, "screenshots")))
