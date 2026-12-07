# COMPENSATION-REPORT — declared digital compensation on the C4 word-circuit counts

**What this is:** a separate, labeled analysis — "under declared
compensation" — of the existing C4 hardware counts, under Bryan
Houk's directive of 2026-12-06 19:08 CST ("we can digitally
harmonize or correct"). The compensation was declared in
COMPENSATION-PLAN.md before it was applied; the estimator ran as
`compensation_analysis.py` (saved with provenance header before
execution); full machine output is in `compensation_results.json`.

**What this is not:** the raw counts and the **HC4-EMG-1 FAIL
verdict in HARDWARE-C4-REPORT.md stand unedited**. Nothing here
rewrites the run, moves the 0.05 floor, or changes any verdict of
record. **No new IBM jobs were submitted; zero QPU spend.**

**Labels:** hardware counts MEASURED; the neighbor-spread fit
FITTED (per the plan — per-qubit readout rates for the run are
not in the saved data; the spread was fitted from the counts' own
neighbor profile); the classification split in §3 is analysis.

---

## 1. The compensation, in one paragraph

Error model (declared in the plan): device-side bit errors
disperse the true site's mass first to its Hamming-distance-1
neighbors on the 16-bit site label (two 8-bit two's-complement
registers). The exact site plus its 16 H1 neighbors form the
site's grid cell; the compensation reassigns the cell's observed
mass to the exact site. Mass at Hamming distance ≥ 2 was **not**
reassigned — that would be a second, stacked correction.
Because `hardware_c4_results.json` persisted only the top-5
sites per word, 13 of the 16 H1 cell sites per word are censored:
the compensated frequency is reported as a **lower bound**
(observed cell mass) with a **censoring upper bound** (each
unobserved H1 site at most the 5th-largest site count).

## 2. Results per word

### W[1,2,1] — exact site (−104, 72), job `dcavuecaia7s73es3um0`

| | frequency | counts |
|---|---|---|
| Raw exact-site | **0.008544921875** ± 0.001444355416 | 35 |
| H1 neighbors observed in top-5 | (−104, −56): 26 · (24, 72): 24 · (−40, 72): 19 | 69 |
| **Compensated (lower bound)** | **0.025390625** ± 0.002489755622 | 104 |
| Censoring upper bound | 0.085693359375 | 351 |

- The compensation recovers **×2.9714** the raw site weight from
  the observed halo alone.
- **Vs the 0.05 floor: STRADDLE — not clear.** The compensated
  lower bound (0.0254) sits **9.88σ below** the floor; the
  censoring upper bound (0.0857) sits above it. The interval
  straddles because of *censoring* (13 unseen cell sites), not
  shot noise: on the data actually saved, W[1,2,1] cannot be
  declared clear, and it is not declared clear.
- Context, not reassigned: the Hamming-2 site (24, −56) holds 23
  counts — the halo continues past the cell, as the model
  expects, and per the no-stacking rule it stays where it lies.

### W[2,1,2] — exact site (−65, 45), job `dcavugq47qes73blrmpg`

| | frequency | counts |
|---|---|---|
| Raw exact-site | **0.005859375** ± 0.001196039913 | 24 |
| H1 neighbors observed in top-5 | (63, 45): 16 · (−65, −83): 10 · (−81, 45): 7 | 33 |
| **Compensated (lower bound)** | **0.013916015625** ± 0.001843221298 | 57 |
| Censoring upper bound | 0.036132812500 | 148 |

- The compensation recovers **×2.3750** the raw site weight from
  the observed halo alone.
- **Vs the 0.05 floor: NOT CLEAR — the entire censoring interval
  lies below the floor.** Even if every one of the 13 censored H1
  sites carried the maximum count the top-5 record allows, the
  cell reaches only 0.0361, leaving a residual shortfall of
  **0.0138671875** (56.8 counts). No value consistent with the
  saved record clears the floor for this word. That is the
  report; per the plan, no further correction was stacked to
  chase it.

### The pre-declared diagnostic (not applied to the headline values)

Pure measurement readout, at the aggregate snapshot's median
error (ε = 0.01080322265625, the only readout figure in the saved
data), retains (1 − ε)¹⁶ = 0.840472 of a site's mass over 16
bits. A readout-only inversion would scale the raw frequencies
by ×1.19 — to 0.01016681711111178 (W121) and 0.006971531733333792
(W212); at the mean error (retention 0.734890), to 0.011627483220217645
and 0.007973131351006385. All far below the floor. **The halo the
compensation recovers is therefore mostly not measurement
readout** — it is in-circuit device-side dispersion (gate and
decoherence bit errors at depth ~1,950) that happened to land
inside the exact site's cell.

## 3. Classification update — the Class F / Class R split, as the compensation measures it

Original shortfall vs the floor (in counts): W121, 169.8;
W212, 180.8. Split under the declared cell model (shares of the
shortfall; intervals run from the observed recovery to the
censoring upper-bound recovery):

| Word | Class F share (spread recovered into the cell) | Class R remainder (unrecovered shortfall) |
|---|---|---|
| W[1,2,1] | **40.6% – 100%** (upper-bound recovery, 316 counts, exceeds the shortfall itself, so the share caps at 100%) | **0% – 59.4%** — indeterminate on the saved record |
| W[2,1,2] | **18.3% – 68.6%** | **31.4% – 81.7%** — strictly positive: at least 0.0138671875 of frequency (56.8 counts) is unrecovered under every censoring-consistent value |

Reading, with the §2 diagnostic folded in: at minimum, **40.6%
of W[1,2,1]'s shortfall and 18.3% of W[2,1,2]'s** is device-side
spread sitting in the exact site's own cell — dispersion, not a
misplaced peak. For W[2,1,2] the split is decisive in one
direction: a genuine Class R remainder of at least ~31% of the
shortfall survives every compensation this record supports,
which keeps the original classification intact for that word —
the word-level placement vocabulary at depth ~1,950 still does
not deliver floor-clearing weight, exactly as HARDWARE-C4-REPORT
§3 held. For W[1,2,1] the saved record cannot decide the split:
the censored cell sites leave the Class R remainder anywhere
from 0% to 59.4%.

One caveat, stated plainly: "Class F share" here means
*device-side spread recovered into the cell*. Device-side
dispersion that landed **outside** the cell is not separated
from construction shortfall by this estimator — it sits inside
the Class R remainder above. The split is a property of the
declared compensation, reported as such.

## 4. The limit, in the doctrine's terms

A compensation recovers only what the run's data actually
carries, and this run's data carries less than the run itself
produced:

- **The saved record is top-5 only.** The full counts were never
  persisted. Thirteen of sixteen cell sites per word are
  censored, which is why W[1,2,1] straddles instead of resolving.
  No compensation can recover counts that were measured but not
  saved.
- **Most of the mass is outside any cell.** At least 3,745 of
  4,096 counts (W121) and 3,948 of 4,096 (W212) lie outside even
  the censoring upper-bound cell — dispersed across the
  65,536-site space at a tail average of roughly 0.06
  counts/site. That dispersion is the depth cost the auto-adjust
  layer priced in advance (proxy ≈ 0.058); reassembling it into
  the exact site from 4,096 shots is not a correction, it would
  be invention, and it was not attempted.
- **Shot noise bounds what remains:** at the compensated lower
  bounds, σ ≈ 0.0025 (W121) and 0.0018 (W212) — small against
  every gap reported here. Nothing in this report is a
  statistical near-miss; the gaps are structural (censoring for
  W121, a true residual shortfall for W212).

**Bottom line:** the declared compensation more than doubles
both words' exact-site weight from their own halos (×2.97,
×2.38), attributes a measured share of each shortfall to
device-side spread (≥ 40.6% and ≥ 18.3%), and clears the 0.05
floor for **neither** word — W[1,2,1] straddles on censored
data, W[2,1,2] falls short under every value the saved record
allows. The HC4-EMG-1 FAIL stands, now with its shortfall
decomposed instead of bare.

---

*Written 2026-12-06 in
`~/workspace/ai-collab/batl-brygemi-braid-integration-2026-12-06/`
under Bryan Houk's directive of 2026-12-06 19:08 CST. Sources of
record: COMPENSATION-PLAN.md (declared before application),
compensation_analysis.py, compensation_results.json,
HARDWARE-C4-REPORT.md and hardware_c4_results.json (both
unedited), autoadjust_results.json (aggregate readout snapshot,
diagnostic only).*
