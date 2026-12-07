# BUILD REPORT — BryGemi Platform v7 — 2026-12-06

Built at Bryan's direction (2026-12-06 18:39 CST): after the day's verification, build a "super awesome BATL BryGemi platform" — achievements OUT of the app view, promoted in ONE widget in the sidebar; clean up and integrate; better graphics, a better BryGemi logo, a more enhanced moving background; and check the IBM time and run a build on hardware so the platform is genuinely "ran on hardware, verified."

**v6 was not modified.** v7 is a full copy of the v6 package with the changes below. **Nothing deployed** — deployment is Bryan's separate word, per precedent. Package: 132 files (counted with this report in place), ~1.7 MB.

- **Location:** `~/workspace/ai-collab/brygemi-platform-v7/`
- **Storage key unchanged** (`brygemi-v5-state-v1`): the state shape did not change; new seeded record entries reach saved states through by-id seed merging (below), so no user's state is reset.
- **Service worker cache:** `brygemi-v6-3` → **`brygemi-v7-1`** (shell files changed; new v7 assets added to the shell list).

## 1. App view clean — achievements out

The app view (the front page's always-visible surfaces and the shell chrome on section pages) carries the tool only. What was removed or relocated:

- **batl.html (method page):** the two run-record verdict paragraphs in the "Criteria before runs" card (the 2026-11-25 unfitted prediction verdict and the 2026-11-17 first-hardware-run verdicts) are **removed from the page**. The doctrine text stands; a closing line points to where the runs live — the Feed examples and the Audit Log. The verdicts themselves remain fully on record in the feed cards (`feed-prediction-test`, `feed-hardware-run`) and audit seeds — nothing was deleted, only un-promoted from a method page's main view.
- **Front page:** with examples OFF (the standing default) the front shows tiles, the tool hero, the connectors hub, Jump back in, and the user's own empty feed notice — verified in the preview shots: zero achievement content in the app view. The seeded achievement record renders only inside the examples layer, behind the toggle, as before.
- **What did NOT move, and why:** the Physics page's verdict list, the Projects premises, and the Audit Log are the record layer itself — pages a user opens deliberately to see the record, not promotion on the tool's surfaces. They are what the sidebar widget links *into*. The examples feed likewise stays the backstage layer (Bryan's 2026-12-05 architecture), now carrying today's integrations (§3).

## 2. ONE sidebar achievements widget

- **Component:** `js/modules/achievements-widget.js` + styles in `css/v7.css`. It renders **one compact card** — "BryGemi record" with a check-seal and a MEASURED chip — into every `.bg-achievements-mount`: the app-shell sidebar (all section pages, via `js/core/app.js`) and the front-page drawer (`index.html`). One widget, two mounts of the same card — not a feed.
- **Content (summary level only):** BryGemi Mathematics named — the Pivot Chapter · Dec 6, 2026; Δq = (21/13, 0) recovered from IBM hardware counts · Dec 6, 2026; use matrix 48 entries · 13 held back; and the hardware element (§5): "Ran on IBM Quantum hardware — verified Dec 6, 2026," with its exact scope in one sentence and links to the full record (Audit Log) and the method (BATL page). Job IDs live behind those links, not on the card.

## 3. Integration — today, into the examples/backstage layer

In `js/core/store.js` (seed content is the examples layer; all labels per the matrix ceilings):

- **New feed cards:** `feed-platform-v7-hardware-verify` (MEASURED — §5), `feed-dq-hardware-recovery` (MEASURED — C4: Δq recovered, turning/ablation PASS, word placements FAIL on frequency only, MARGIN/Class R, the Class F proxy finding, 14 s, balance 227), `feed-integrated-classifier` (MODELED — the integrated classifier system; sims 12/12, 13/13, 22/22; E10 at CONCEPT, field use UNREACHED, G1/G2 open), `feed-matrix-48` (ESTABLISHED — 48 marketable + 13 held; C6 SIM-TESTED, E10/E11 CONCEPT, zero tier movements). Fresh-state feed is now **16 cards**.
- **New audit seeds:** `audit-seed-6` (C4 hardware run), `audit-seed-7` (integrated-system logic sims), `audit-seed-8` (v7 hardware verification run).
- **BATL Quantum Program project:** two premises added (Δq recovery ESTABLISHED; the word-circuit frequency floor UNRESOLVED) and two file entries (the bridge paper; the C4 run record).
- **Seed merging:** `mergeSeedList` (feed + audit, by id, on the `mergeSeedSkills` precedent) runs at load, so existing saved states gain the new record entries without disturbing user content. (Projects are not merged — the project additions are fresh-state only, the standing caveat.)
- The Box appears nowhere as a product claim; where it is mentioned (the BryGemi Mathematics card) it stands labeled HYPOTHESIS, untested.

## 4. Graphics

- **Logo (new, original vector):** `assets/v7/logo.svg` (+ `logo-mono.svg`, `favicon.svg`, PNG renders `logo-192.png` / `logo-512.png` / `logo-maskable-512.png`, verified dimensions). The mark is the pivot exchange as geometry: two arcs — teal `#2DD4BF` and amber `#F59E0B` — exchanging around a near-white center pivot dot on deep indigo `#0E1330` (rationale in `assets/v7/LOGO-NOTES.md`). It replaces the orbit glyph in the front header, the front drawer, and the shell brand (now "Platform v7"), and is the favicon and the manifest icon set.
- **Moving background (enhanced):** `assets/v7/bg-v7.js` + `bg-v7.css`, bootstrapped by `js/core/background-v7.js` on all 17 pages (the v5/v6 solar-system script is retired from every page and kept in the package as record). The scene: braided sine-interference strands that cross and exchange, plus a sparse field of short segments each pivoting about its own center, in the logo palette over deep indigo — visibly richer than the prior scene, still faint under content. The faint event-horizon layer from Bryan's own image is kept beneath it. Performance bounds: ≤5 braid strands, ≤90 pivot segments, counts scale with viewport area under those ceilings, DPR capped at 1.5, pauses on `document.hidden` and offscreen, `prefers-reduced-motion` renders one static frame, and the Settings Background-motion toggle still governs (bootstrap honors both switches; the CSS gradient is the no-JS fallback). One integration fix: the asset's body-background rule was scoped to the dark theme so the light theme keeps its own ground.
- **In-page graphics:** `css/v7.css` — post cards carry a two-tone (amber→teal) spine, cards get a faint top-light gradient in the palette, connector hub cards an amber top accent, app tiles lift on hover/focus, the Jump-back-in strip a teal spine, the hero two soft palette glows; all motion respects `prefers-reduced-motion`. `assets/v7/icons-v7.svg` adds an 8-symbol stroke icon sprite (pivot, braid, grid, ledger, gauge, link, layers, check-seal) in the same geometry for future surfaces.

## 5. Hardware verification — the build ran on IBM Quantum

There was enough IBM time, and the run was kept small and honest.

- **Live usage check first:** 227 s remaining (consumed 373 of 600) — exactly the standing balance after the C4 run.
- **Run plan declared before submission** (`~/workspace/ai-collab/brygemi-platform-v7-hardware/RUN-PLAN.md`; runner `run_v7_ibm_hardware.py`, saved with provenance header before execution): reuse the C4 discrepancy construction exactly (fusion full, g = 7, n = 8, draper_shared, opt3, ibm_kingston, 4,096 shots) — the discrepancy circuit and the fusion-only ablation only; the deep word circuits were not submitted. Hard cap 30 QPU s.
- **Verdicts vs the declared bars (none moved):** HV-GATE PASS (227 ≥ 220 gate; spend within cap); HV-DISC-1 PASS — discrepancy marginal modal site (−39, −27), the exact site, at **0.28173828125** (bar ≥ 0.05; above the C4 run's 0.227783203125); HV-DISC-2 PASS — Δq recovered from the modal site by the C4 classical solve = **(21/13, 0) exactly**; HV-ABL PASS — ablation modal (0, 0) at **0.95458984375** (bar ≥ 0.50).
- **Jobs:** discrepancy `dcb01mco36ts73d4spqg` (depth 355, 372 CZ), ablation `dcb01oko36ts73d4sq00` (depth 4, 0 CZ). **Spent: 6 QPU s** (3 + 3). **Balance after: 221 s.**
- **Scope, exactly as the platform states it:** the run verifies the C4 discrepancy circuit's placement readout and the fusion-only ablation on ibm_kingston. It does not re-verify the word circuits, the fusion-sector agreement bar, or any other part of the C4 run; those stand on the C4 hardware record of 2026-12-06. Full record: `~/workspace/ai-collab/brygemi-platform-v7-hardware/HARDWARE-VERIFY-REPORT.md`.
- The platform's hardware element sits only in the sidebar widget (§2) and the examples layer (§3) — no banner across the tool.

## 6. Diagnostics (all run 2026-12-06, this build session)

- **JS syntax:** `node --check` passes on every JS file in the package (root + assets; investor tree untouched).
- **Links:** 656 internal href/src targets (all HTML + app.js/sw.js/manifest references) checked programmatically — **0 missing** (`build-scripts/check_links.py`).
- **Patent-safety grep:** "route converter" / "giant route" — **0 hits** in app content. No personal data added.
- **Headless render suite** (Playwright): **19/19 PASS** — including drawer 16 links (14 nav + the widget's 2), 16 fresh-state feed cards, Jump back in → BATL Quantum Program.
- **Page-load sweep:** **16/16 pages load error-free.**
- **Run-in-chat + examples suite:** **18/18 PASS.** **Game smoke:** **24/24 PASS.** **Prompt repro:** PASS, 0 JS errors.
- **Test changes, each logged in its file with its reason** (nothing silently rewritten): headless checks 9 / 15 / 18 expectations updated (drawer links 14→16 — the directed widget; feed cards 11→16 — the Dec-6 record integrated; Jump-back-in target — the newer record), plus a harness fix — `wait_for_selector` now uses `state="attached"` for the feed list, because the 2026-12-05 examples-off default makes the fresh-state list `display:none` and the default visible-wait can never resolve on any post-Dec-5 package (the checks measure DOM rendering, not visibility; cause predates v7 and is logged as such). Run-in-chat feed-count expectation 11→16, same logged reason.
- **Screenshots** (Playwright, this session, visually reviewed): `preview-shots/front-desktop-top.png` (clean tool front, new logo, enhanced background, examples off), `front-desktop-drawer.png` (drawer + widget card), `batl-desktop.png` (shell sidebar with widget + new logo; BATL page free of verdict blocks), `front-phone-top.png`.

**Not checked (stated plainly):** a human clicking through in a real browser (all interaction above is headless Chromium); the light theme visually (the background asset's dark-ground rule was scoped so light keeps its own ground, and the sweep loads pages under the default dark theme only); service-worker install/update against a real browser profile (cache bump is in code, the update path was not exercised).

## 7. Deploy readiness

The package is complete and self-contained; `netlify.toml` / `vercel.json` carried over unchanged. **Not deployed.** When Bryan gives the word, the deploy is the established route (zip of this package via the Netlify web UI, as the Dec 6 v6 deploy), followed by live verification of the served `store.js` (feed ids), `sw.js` (cache `brygemi-v7-1`), and the front page, per the standing deploy discipline.

*Report written 2026-12-06. Nothing deployed, nothing sent. IBM time spent by this build: 6 QPU seconds (the §5 verification run); balance 221 s.*
