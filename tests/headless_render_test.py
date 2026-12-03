#!/usr/bin/env python3
"""BryGemi platform v6 — headless render test suite (19 checks).

PROVENANCE (read before trusting this file): the original v6 build-session
script that produced the "19/19 checks passed" line in BUILD-REPORT-V6.md
was run ad hoc on 2026-11-26 from the ~/workspace/venvs/shots Playwright
venv and was never saved to disk; a workspace-wide search on 2026-12-02
found no file containing it. This suite is a RECONSTRUCTION, written
2026-12-02 on Bryan Houk's order ("put the test scripts in"), reproducing
the 19 checks exactly as BUILD-REPORT-V6.md enumerates them (report
section 4, lines 31-38). It is not the original script and does not claim
to be. What it establishes is whether the package, as it stands today,
passes the same checks the build report describes.

ORDERING CONSTRAINT (measured 2026-12-02, not assumed): visiting lab.html
mutates the shared localStorage state by design — it records Lab activity,
which appends one feed post (11 -> 12) and makes the BATL Quantum Program
the most-recent project, so "Jump back in" then resolves to it instead of
KIG. The build report's feed and jump-back-in values describe the FRESH
state, so those checks run before the Lab-navigation check, which runs
last. A first version of this reconstruction ran the report's listing
order literally and scored 17/19, with exactly those two state-sensitive
checks failing for this reason; the platform itself was not at fault.

Run it with any Python that has Playwright + Chromium installed, e.g.:
    ~/workspace/venvs/shots/bin/python tests/headless_render_test.py
It serves the package directory (the parent of this file's folder) over
local HTTP, runs the checks headlessly, prints one line per check, and
exits 0 only if all 19 pass.
"""

import functools
import http.server
import os
import sys
import threading

from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STATE_KEY = "brygemi-v5-state-v1"

results = []


def check(name, ok, detail=""):
    results.append((name, bool(ok), detail))
    print(("PASS" if ok else "FAIL") + "  " + name + (("  — " + detail) if detail else ""))


def serve():
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=ROOT)
    httpd = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    t = threading.Thread(target=httpd.serve_forever, daemon=True)
    t.start()
    return httpd, httpd.server_address[1]


def drawer_state(page):
    return page.evaluate(
        """() => {
          const d = document.getElementById('front-drawer');
          const r = d.getBoundingClientRect();
          return {open: d.classList.contains('open'), x: r.x, width: r.width,
                  right: r.x + r.width};
        }"""
    )


def overlay_visible(page):
    return page.evaluate(
        """() => {
          const o = document.getElementById('front-overlay');
          const s = getComputedStyle(o);
          const r = o.getBoundingClientRect();
          return s.display !== 'none' && s.visibility !== 'hidden' &&
                 r.width > 0 && r.height > 0 && Number(s.opacity) > 0;
        }"""
    )


def main():
    httpd, port = serve()
    base = "http://127.0.0.1:%d/index.html" % port
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch()
            # ---- Desktop 1280x900, fresh state ----
            ctx = browser.new_context(viewport={"width": 1280, "height": 900})
            page = ctx.new_page()
            page.goto(base)
            page.wait_for_selector("#feed-list article")

            st = drawer_state(page)
            check("1. desktop: drawer starts without .open class", not st["open"])
            check("2. desktop: drawer fully off-canvas (build report: x -318, width 300)",
                  st["right"] <= 0 and st["width"] == 300,
                  "measured x=%s width=%s" % (st["x"], st["width"]))
            check("3. desktop: overlay starts hidden", not overlay_visible(page))

            # ---- Phone 420x900 ----
            ctx2 = browser.new_context(viewport={"width": 420, "height": 900})
            page2 = ctx2.new_page()
            page2.goto(base)
            page2.wait_for_selector("#feed-list article")
            st2 = drawer_state(page2)
            check("4. phone: drawer starts without .open class", not st2["open"])
            check("5. phone: drawer fully off-canvas", st2["right"] <= 0,
                  "measured x=%s width=%s" % (st2["x"], st2["width"]))
            check("6. phone: overlay starts hidden", not overlay_visible(page2))
            tiles_phone = page2.locator(".app-tile").count()
            check("7. phone: 14 app tiles render", tiles_phone == 14,
                  "count=%d" % tiles_phone)
            ctx2.close()

            # ---- Drawer interactions (desktop) ----
            page.click("#front-menu-btn")
            page.wait_for_timeout(600)
            st = drawer_state(page)
            check("8. menu button opens drawer (slides to x 0)",
                  st["open"] and st["x"] == 0, "measured x=%s" % st["x"])
            nlinks = page.locator("#front-drawer a").count()
            check("9. drawer holds 14 links", nlinks == 14, "count=%d" % nlinks)
            page.keyboard.press("Escape")
            page.wait_for_timeout(600)
            check("10. Escape closes the drawer", not drawer_state(page)["open"])
            page.click("#front-menu-btn")
            page.wait_for_timeout(600)
            page.click("#front-overlay")
            page.wait_for_timeout(600)
            check("11. overlay click closes the drawer", not drawer_state(page)["open"])

            # ---- Tiles, absences, feed (fresh state) ----
            tiles = page.locator(".app-tile").count()
            check("12. desktop: 14 app tiles render", tiles == 14, "count=%d" % tiles)
            check("13. v5 work strip (.work-card) absent",
                  page.locator(".work-card").count() == 0)
            check("14. v5 top-bar text nav (.front-nav) absent",
                  page.locator(".front-nav").count() == 0)
            cards = page.locator("#feed-list article").count()
            check("15. 11 feed cards render (fresh state)", cards == 11,
                  "count=%d" % cards)

            # ---- Search provider placeholder ----
            ph = page.get_attribute("#front-search-input", "placeholder")
            check("16. fresh state: search placeholder names Platform",
                  ph == "Search anything — via Platform (change in Settings)",
                  "placeholder=%r" % ph)
            page.evaluate(
                """(key) => {
                  const raw = localStorage.getItem(key);
                  const state = raw ? JSON.parse(raw) : {};
                  state.settings = state.settings || {};
                  state.settings.searchProvider = 'Google';
                  localStorage.setItem(key, JSON.stringify(state));
                }""",
                STATE_KEY,
            )
            page.reload()
            page.wait_for_selector("#feed-list article")
            ph2 = page.get_attribute("#front-search-input", "placeholder")
            check("17. persisted Google provider: placeholder names Google",
                  ph2 is not None and "via Google" in ph2, "placeholder=%r" % ph2)

            # ---- Jump back in (fresh-state recency: KIG) ----
            jump = page.evaluate(
                """() => {
                  const j = document.getElementById('jumpback');
                  const a = j.querySelector('a');
                  return {text: j.innerText, href: a ? a.getAttribute('href') : null};
                }"""
            )
            check("18. Jump back in resolves to KIG, Continue -> project.html?id=kig",
                  "KIG" in jump["text"] and jump["href"] == "project.html?id=kig",
                  "text=%r href=%r" % (jump["text"][:80], jump["href"]))

            # ---- Lab navigation LAST (visiting lab.html mutates state) ----
            page.click("#front-menu-btn")
            page.wait_for_timeout(600)
            with page.expect_navigation():
                page.click("#front-drawer a[href='lab.html']")
            check("19. drawer Lab link navigates to lab.html",
                  page.url.endswith("/lab.html"), "url=%s" % page.url)

            browser.close()
    finally:
        httpd.shutdown()

    passed = sum(1 for _, ok, _ in results if ok)
    print("\n%d/%d checks passed" % (passed, len(results)))
    return 0 if passed == len(results) == 19 else 1


if __name__ == "__main__":
    sys.exit(main())
