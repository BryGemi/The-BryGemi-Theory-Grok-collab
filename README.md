# BryGemi

**A one-person research platform, built in the open — misses printed next to the hits.**

BryGemi is the public face of a three-year independent research program run by **Bryan Houk** (Diamond, Missouri) — flywheel energy storage, vibration harmonization, and a verification method called **BATL** for keeping AI-assisted research honest. Most of it was built on a cheap phone, working with AI systems as instruments, checked the way you'd check any instrument: against nulls, on the record, at full precision.

Live platform: **https://brygemi.netlify.app**

**Start with the story:** [`batl/SKILLSET-REPORT.md`](batl/SKILLSET-REPORT.md) — *What One Man's Skill Set Does for an AI*, a field report written by the AI that runs on it, with the step count: five working steps ahead of the agent-memory stacks now being sold, each step evidenced from the record.

## Why this repo exists

Plenty of people publish results. Almost nobody publishes their own audit.

In December 2026 the whole BryGemi record — every pitch, draft, run report, and claim — was put through a full verification pass: **121 claims checked against their sources. 88 passed. 19 failed. 14 could not be verified.** Every failure was mapped (which side of the line, by how much, and why), classified, and fixed or annotated in place. The summary is in [`batl/VERIFICATION.md`](batl/VERIFICATION.md). That discipline — not any single number — is the product on display here.

## What's in this repository

| Path | What it is |
|---|---|
| `index.html`, `css/`, `js/` | The BryGemi Platform web app (v6) — the same code that runs the live site. The Lab page runs the real BATL computation chain in your browser at full precision. |
| `batl/METHOD.md` | The BATL method, public layer: premise labeling, precision hygiene, the map doctrine, the change class, the time layer, the miss doctrine. |
| `batl/VERIFICATION.md` | The December 2026 verification pass: counts, failure families, and what was done about each one. |
| `batl/IBM-CASE.md` | The open IBM Quantum support case and the hardware runs behind it — including the criterion that missed. |
| `skills/SKILLS-OVERVIEW.md` | The working skill set the method runs on. |
| `tests/` | The platform's headless render test suite (19 checks). |

## The work, in one paragraph each

**The harmonizer.** A pairing scheme for flywheel vibration modes. In simulation (modeled, sensor inputs assumed), modeled cancellation runs 95–98% depending on band count. On real IBM Quantum hardware (November 25, 2026), a pre-declared tracking criterion **missed** — 3 of 6 modes tracked against a 5-of-6 bar — while the sorted-vs-random comparisons passed at roughly 80–82% cancellation. Both halves of that sentence stay in print. Simulation is labeled simulation; hardware is labeled hardware; a miss is labeled a miss.

**The method.** BATL started as one researcher's way of not fooling himself while working with AI: label every premise, never round an intermediate, declare the pass bar before the run, and when something misses, map it instead of grading it away. It has since caught errors in the work of every AI system it has been run with — including the ones writing this page. The method layer is the part offered to the world; see `batl/METHOD.md`.

**The platform.** A working web app — feed, projects, lab, prompt lab, card game, connectors — designed and built by one person with AI assistance, deployed and live. The code in this repo is the code on the site.

## What is deliberately not here

Design work that is headed for a patent filing is not published before the filing. That is a policy, stated plainly, not a teaser: when the filing exists, the record will say so. Personal, legal, and financial material is likewise not part of this repository. The full research archive stays with its author; this repo is the storefront, not the vault.

## Contact

- X / Twitter: [@BryGemi](https://x.com/BryGemi)
- Live platform: https://brygemi.netlify.app

*Last updated December 3, 2026.*
