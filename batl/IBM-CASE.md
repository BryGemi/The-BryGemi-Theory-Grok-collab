# The IBM Quantum Case — status as of December 3, 2026

In November 2026, Bryan Houk ran a series of experiments on IBM Quantum hardware (Heron r2 processors) testing a flywheel-vibration harmonization scheme, and opened a support case with IBM Quantum about the results. The case is **open**, status **In Progress**. This page is the public summary; job IDs, data packages, and correspondence are held in the author's archive.

## Timeline

| Date (2026) | Event |
|---|---|
| Nov 18 | Support case opened with IBM Quantum. |
| Nov 19 | IBM's support team replied with five specific technical clarification questions — about the method, the circuits, and the noise behavior observed. |
| Nov 25 | Main hardware run on `ibm_kingston` (details below). |
| Nov 27 | Full reply submitted to IBM: answers to all five questions plus a 124-file data package. Case moved to In Progress. |
| Nov 27 | Follow-up hardware runs, including a replicate that closed an open measurement flag (below). |
| Dec 2 | Simulator control runs for two newer method layers: 11 of 11 checks passed on each. |

## The November 25 hardware run — the whole result

Pre-declared criteria, fixed before the run and never moved:

- **K1 — mode tracking: MISS.** 3 of 6 modes tracked, against a declared bar of 5 of 6. The device's ground-state floor (~0.009–0.023 across modes) sat above what the tracking criterion needed.
- **K2–K4 — sorted vs. random pairing: PASS.** The harmonization pairing beat the random-pairing null on both processors tested, with cancellation of roughly 80–82%.

The miss was not the end of the work; per the miss doctrine it was mapped. A noise workup (November 26) established that the device floor caps certifiable cancellation at roughly 82% on this hardware — the floor, not the pairing scheme, is what K1 ran into. On November 27, a replicate run passed 11 of 11 checks and closed the one open measurement flag from the morning's run, while the morning's miss stands on the record unrevised.

## Why this page exists

A support case is not an endorsement, and this page does not claim one. What it documents is narrower and, to the author, worth more: a one-person research program, run on a cheap phone, produced work specific enough that IBM Quantum's support team answered with five technical questions — and those questions were answered with data, on the record, misses included.

*Status as of December 3, 2026: case open, In Progress. This page will be updated with a date when the status changes.*
