# HARDWARE-C4-REPORT — the auto-adjust selection C4 on IBM Quantum hardware

**Task:** Bryan Houk's approval of 2026-12-06 18:33 CST ("go on
both" — this run and the Richa G pitch, handled separately),
executing the proposal of AUTOADJUST-REPORT.md §6: C4's four
circuits on **ibm_kingston**, 17 qubits × 4,096 shots, hard cap
25 QPU seconds against the standing balance of 241 s. Run
script: `run_c4_ibm_hardware.py` (saved with provenance header
before execution; bars declared in its header, from
HARDWARE-BRIDGE-REPORT.md §2 via AUTOADJUST-REPORT.md §6 — not
moved after results); results `hardware_c4_results.json`; job
IDs persisted at submission in `hardware_c4_jobs.json`.
Configuration exactly as selected: fusion = full, g = 7
(n = 8), draper_shared, opt3, seed_transpiler = 20261206. Sites
below are in scaled units (g = 7; multiply by 7 for grid units
of 1/125).

**Labels:** classical/compiler values ESTABLISHED; the survival
proxies DERIVED; hardware results MEASURED; the classification
in §3 is analysis, labeled as such.

---

## 1. Usage — live-read, before and after

| | consumed | remaining |
|---|---|---|
| Before submission | 359 s | **241 s** (the standing balance, exactly) |
| After all four jobs | 373 s | **227 s** |

**Total spent: 14 QPU seconds** (per-job increments read live
between submissions: 4, 4, 3, 3 s) — inside the 5–12 s estimate's
neighborhood and under the 25 s hard cap. HC4-GATE PASS at
241 s. No circuit was skipped; no duplicate was ever submitted;
no re-runs or variants were run.

## 2. Jobs and outcomes vs the declared bars

| Circuit | Job ID | Depth as run | Nonlocal (CZ) | Compiler's prediction |
|---|---|---|---|---|
| W[1,2,1] | `dcavuecaia7s73es3um0` | 1942 | 1387 | 1948 / 1387 |
| W[2,1,2] | `dcavugq47qes73blrmpg` | 1950 | 1392 | 1958 / 1392 |
| Discrepancy | `dcavuji47qes73blrn0g` | 355 | 372 | 354 / 372 |
| Ablation | `dcavulko36ts73d4si4g` | 4 | 0 | 3 / 0 |

- **HC4-EMG-1 — word placements: FAIL, on the frequency half
  only.** Bar: marginal modal site = the exact site AND its
  frequency ≥ 0.05, for both words. Measured: W[1,2,1] modal
  site **(−104, 72) — the exact site** — at frequency
  **0.008544921875** (35 of 4,096 counts); W[2,1,2] modal site
  **(−65, 45) — the exact site** — at **0.005859375** (24 of
  4,096). Both sites are correct; both frequencies are under
  the 0.05 floor. The exact-site frequencies stand 560× and
  384× above the uniform one-site floor of the 2¹⁶-site
  marginal (1/65536 ≈ 1.526e-5), and the runner-up sites are
  single-bit neighbors of the exact site (W121: (−104, −56) at
  0.00634765625, (24, 72) at 0.005859375 — each one register bit
  away), the signature of a true peak broadened by bit errors,
  not of a noise-floor distribution. Against the unadjusted
  construction's hardware run — exact sites at **0 of 4,096**,
  modal sites at the noise floor — the placement signal is now
  present, correctly located, and modal in both words.
- **HC4-EMG-2 — discrepancy placement and Δq: PASS.** Bar:
  modal site = (−39, −27) at frequency ≥ 0.05, with Δq =
  (21/13, 0) recovered exactly from the modal site. Measured:
  modal site **(−39, −27)** at **0.227783203125** (933 of
  4,096 counts — 4.56× the floor), and the classical solve on
  the modal site returns **Δq = (21/13, 0) exactly**. This is
  the first recovery of Δq from hardware counts in the program:
  in the unadjusted run the discrepancy's exact site drew 0 of
  4,096 counts and Δq was not recovered. Fusion return
  P(fus=0) = 0.99853515625 (ideal 1.0).
- **HC4-TURN — fusion-sector agreement: PASS.** Bar:
  |P_W121(fus=0) − P_W212(fus=0)| ≤ 0.05. Measured:
  P_W121(fus=0) = 0.369140625, P_W212(fus=0) = 0.371826171875,
  difference **0.002685546875**.
- **HC4-ABL — fusion-only ablation: PASS.** Bar: marginal
  modal site = (0, 0) at frequency ≥ 0.50, and |P_abl(fus=0) −
  P_W121(fus=0)| ≤ 0.10. Measured: modal site (0, 0) at
  **0.951171875** (3,896 of 4,096 counts — above the unadjusted
  run's 0.891845703125); P_abl(fus=0) = 0.3876953125, difference
  vs W121 **0.0185546875**.

**Score: HC4-GATE PASS · HC4-EMG-1 FAIL (frequency half) ·
HC4-EMG-2 PASS · HC4-TURN PASS · HC4-ABL PASS.**

## 3. Meaning and failure classification (analysis, labeled)

**The advance prediction, scored.** The proxies on record
(AUTOADJUST-REPORT.md §3) predicted exact-site survivals of
0.05824663564453607 (W121), 0.05769110525163228 (W212),
0.40752477400848497 (discrepancy), 0.83139187899484 (ablation).
Measured: 0.008544921875, 0.005859375, 0.227783203125,
0.951171875 — ratios 0.147, 0.102, 0.559, 1.144 of prediction.
In shot-noise units the placement circuits land 13.6σ, 14.2σ,
and 23.4σ *below* their proxies, and the ablation 20.5σ
*above* its own: the proxy's miscalibration at these depths is
systematic, not statistical. The prediction's *ordering*,
however, was borne out exactly — discrepancy comfortable, words
marginal, ablation near-ideal — and its qualitative call (the
word circuits are the run's real test) was the correct one.

**HC4-EMG-1 — Deviation Meaning: MARGIN.** The proposal stated
in advance that the words sit just over the floor and are the
real test; they landed in precisely that territory — correctly
located peaks thinner than the floor requires. This is not a
TRUE SHORTFALL: a true shortfall is the unadjusted run's
signature (exact sites at 0 counts, modal at the noise floor),
and C4's words show the opposite signature on every diagnostic
(exact modal sites, hundreds of times the uniform floor,
bit-neighbor peak structure). **Failure classification: Class
R (REWORK)** for the floor shortfall itself — at depth ~1,950
the word-level placement vocabulary still does not deliver
floor-clearing exact-site weight, and further rework of that
vocabulary remains the open item; the rework's target has
narrowed from "the signal does not survive at all" to "the
surviving peak needs ~6–8× more weight." Riding with it, a
**Class F (FALSE FAIL / IMPASSE) finding about the scoring
instrument**: the auto-adjust layer's survival proxy — the
declared product-of-medians formula — overestimates exact-site
survival by ~7–10× at ~1,400 CZ and underestimates the
readout-dominated ablation; selections made against it inherit
that bias. The finding is recorded for a between-runs
correction of the scoring model; it moves no bar and no
verdict in this run, and the HC4-EMG-1 FAIL stands as declared.

**HC4-EMG-2 — PASS, with the proxy caveat at size.** The
discrepancy clears its bar by 4.56× and Δq is recovered exactly
on hardware; its measured 0.227783203125 is nonetheless 0.559×
of its proxy, the same instrument bias as above, in the
direction that does not change the verdict.

**HC4-TURN, HC4-ABL — PASS**, no classification required; the
turning sector's protection (recognition R-B) held on hardware
a second time, in a construction whose placement sector was
recompiled around it.

## 4. What this run changes

- The placement sector is no longer beyond hardware reach *in
  this construction*: at C4's depths the discrepancy carries
  its exact placement at 0.2278 and returns Δq exactly, and
  both word placements are present and modal. The remaining
  gap is quantitative and localized to the two word circuits'
  exact-site weight against the 0.05 floor.
- The recognition of AUTOADJUST-REPORT.md §3 is tightened, as
  its §6 anticipated a modal miss would do — and sharpened in
  one respect the proposal did not state: the binding
  constraint is now the scoring proxy's calibration as much as
  the circuits' depth. Both are recorded; neither is repaired
  in this run.

## 5. Closing state

- IBM balance after this run: **227 s remaining** (373 s
  consumed of the 600 s period allocation).
- Files in this folder: `run_c4_ibm_hardware.py`,
  `hardware_c4_results.json`, `hardware_c4_jobs.json`,
  `hardware_c4_stdout.log`, `hardware_c4_stderr.log`, this
  report. Nothing sent or published anywhere else.

---

*Written 2026-12-06 in
`~/workspace/ai-collab/batl-brygemi-braid-integration-2026-12-06/`
under Bryan Houk's approval of 2026-12-06 18:33 CST. Sources of
record: AUTOADJUST.md (bars and method, declared before the
selection runs), AUTOADJUST-REPORT.md §3/§6 (proxies and the
proposal executed here), HARDWARE-BRIDGE-REPORT.md (the
unadjusted construction's hardware record), hardware_c4_results.json
(this run's measured record).*
