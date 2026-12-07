# DISPERSION-MAP — floor to ceiling for the two word circuits, with escort

**Task:** Bryan Houk's directive of 2026-12-06 19:20 CST ("have a
map floor ceiling escort") and his conditional approval of
19:23 CST ("OK go") for the hardware re-run this map escorts.
**This is the RECOVERY RUN.** The first attempt (19:24–19:26 CST)
ended without a report: its scoring instrument — full-grid noisy
statevector simulation — measured 104.98 s for 32 shots of ONE
circuit (3.28 s/shot, exact-site 0.03125 at 32 shots, modal
elsewhere) and its MPS fallback crashed on the invalid Aer option
`mps_max_bond_dimension`. That script and log stand as the record
of the failed instrument (Class F, instrument):
`dispersion_benchmark.py`, `dispersion_benchmark.log`. This run
does not repeat the approach.

**The corrected method (declared in `dispersion_map_build.py`
before execution).** Every configuration in the full grid —
fusion {none, word, full} × g {1, 7} × adder {draper,
draper_shared, ripple} × opt {3, 2} = **36 cells** — is
exactness-gated (G1–G3, `autoadjust_compiler.gate_check`) and
transpiled against the live ibm_kingston target for the two word
circuits; each cell is then scored by the compiler's analytic
survival estimator **recalibrated against the four hardware
anchors** of the C4 run — the Class F correction the compensation
work queued (COMPENSATION-REPORT.md, HARDWARE-C4-REPORT.md §3).
A cell's score is its **worse word** (the 0.05 bar applies per
word). Machine record: `dispersion_map.json`.

**Labels:** gate results ESTABLISHED; transpiled counts DERIVED
from the live target (fresh snapshot 2026-12-07T01:31:11Z —
median CZ error 0.001914829780976804, median readout error
0.01080322265625, identical to the Dec-6 snapshot: same
calibration period, and every cross-referenced cell reproduced
its Dec-6 transpiled counts exactly); recalibrated scores
FITTED on the four anchors (residuals in §1); §5 is analysis.

---

## 1. The recalibration — fitted form and anchor residuals

Fitted form (declared before the fit): **ln(measured) ≈ a·N_CZ +
b·Q**, least squares over the four hardware anchors, giving
**a = −0.003495659063352857, b = −0.006128385305961675** — an
effective per-CZ error **e_cz_eff = 0.003489556360270041**
(1.82× the snapshot median the raw proxy used) and an effective
per-qubit readout term **e_ro_eff = 0.006109645054768742**
(0.57× the snapshot median). Recalibrated score =
exp(a·N_CZ + b·Q).

| Anchor | N_CZ | Q | Raw proxy | Measured (hardware) | Recalibrated fit | Ratio fit/meas | ln residual |
|---|---|---|---|---|---|---|---|
| W[1,2,1] (C4) | 1387 | 17 | 0.05824663564453607 | **0.008544921875** | 0.007064580293349638 | 0.8268 | −0.190244 |
| W[2,1,2] (C4) | 1392 | 17 | 0.05769110525163228 | **0.005859375** | 0.006942176295397702 | 1.1848 | +0.169572 |
| Discrepancy (C4) | 372 | 17 | 0.40752477400848497 | **0.227783203125** | 0.24547314621862695 | 1.0777 | +0.074793 |
| Ablation (C4) | 0 | 17 | 0.83139187899484 | **0.951171875** | 0.901060793577262 | 0.9473 | −0.054122 |

Declared tolerance: every anchor within a factor of 1.5.
**Result: the recalibration FITS its anchors** — worst ratio
1.1848 (W212), max |ln residual| 0.190244, RMS ln residual
0.135527. The prediction uncertainty band carried through the
whole map is **U = exp(0.190244) = 1.2095441654253554**,
applied multiplicatively (score ×U / ÷U). For scale: the raw
proxy's anchor errors were factors of 6.8×, 9.8×, 1.8×, and
0.87× — the systematic miscalibration HARDWARE-C4-REPORT §3
recorded (13.6σ / 14.2σ / 23.4σ below proxy, ablation 20.5σ
above). The recalibrated instrument's worst anchor error is
1.21×.

## 2. The bar, drawn

The bar is **exact-site frequency ≥ 0.05 per word**, unchanged
from the hardware runs. Under the recalibrated instrument:

- **No cell in the 36-cell space reaches the bar.** The ceiling
  cell scores 0.006942176295397702 (worse word); its upper
  uncertainty bound is 0.0083968688334525 — **5.95× below the
  bar**. The bar is not approached, let alone straddled.
- Under the **raw** (uncorrected) proxy, the same ceiling cells
  read 0.05824663564453607 / 0.05769110525163228 — just over the
  bar. That gap between the two instruments, at the same cells,
  is the whole content of the Class F finding: the old proxy
  said "just over the floor"; the hardware said 0.0085 / 0.0059;
  the recalibrated instrument, fitted to the hardware, says
  0.0071 / 0.0069 — and its W[1,2,1] upper bound lands exactly
  on the measured 0.008544921875.

## 3. The map — all 36 cells

Gate: **36 of 36 cells admissible** (G1–G3 PASS). No cell in
this grid is rejected; the gate's rejection behavior is on
record from the original search's gate-tests (GT1: G1 range at
forced n = 7; GT2: G1 divisibility at g = 5 — AUTOADJUST-REPORT
§2). Word and full fusion produce **identical word circuits**
(fusion level differs only in the discrepancy construction), so
each word/full pair ties exactly; both are listed, per the map
doctrine — side, difference, and reason for every cell. Scores
below are recalibrated exact-site frequencies; "score" is the
worse word; "×ceiling" is the ceiling score divided by the
cell's score (the size of the difference); every cell sits
**below the bar** on the recalibrated side.

| Cell | xref | CZ W121 / W212 | Q | Recal W121 | Recal W212 | Score (worse word) | Raw-proxy score | × below ceiling | Side vs 0.05 bar | Reason |
|---|---|---|---|---|---|---|---|---|---|---|
| `word-g7-draper_shared-o3` | C3 | 1387 / 1392 | 17 | 0.00706458 | 0.00694218 | 0.00694218 | 0.0576911 | 1× | below | word-fused blocks; rescaled registers (n=8); shared-QFT Draper adders — ceiling tie with C4 (identical word circuits) |
| `full-g7-draper_shared-o3` | C4 | 1387 / 1392 | 17 | 0.00706458 | 0.00694218 | 0.00694218 | 0.0576911 | 1× | below | word-fused blocks (fusion=full: word circuits identical to fusion=word); rescaled registers (n=8); shared-QFT Draper adders — **HARDWARE ANCHOR CELL (C4): measured 0.008544921875 / 0.005859375 on ibm_kingston, 2026-12-06** |
| `word-g7-draper_shared-o2` | — | 1575 / 1576 | 17 | 0.00366163 | 0.00364886 | 0.00364886 | 0.040546 | 1.90256× | below | word-fused blocks; rescaled registers (n=8); shared-QFT Draper adders; opt2 routing costs more CZ than its opt3 twin |
| `full-g7-draper_shared-o2` | — | 1575 / 1576 | 17 | 0.00366163 | 0.00364886 | 0.00364886 | 0.040546 | 1.90256× | below | word-fused blocks (fusion=full: word circuits identical to fusion=word); rescaled registers (n=8); shared-QFT Draper adders; opt2 routing costs more CZ than its opt3 twin |
| `word-g7-draper-o3` | C2 | 1512 / 1580 | 17 | 0.00456371 | 0.00359819 | 0.00359819 | 0.0402363 | 1.92935× | below | word-fused blocks; rescaled registers (n=8); Draper adders |
| `full-g7-draper-o3` | — | 1512 / 1580 | 17 | 0.00456371 | 0.00359819 | 0.00359819 | 0.0402363 | 1.92935× | below | word-fused blocks (fusion=full: word circuits identical to fusion=word); rescaled registers (n=8); Draper adders |
| `word-g7-draper-o2` | C5 | 1605 / 1607 | 17 | 0.00329709 | 0.00327412 | 0.00327412 | 0.038207 | 2.12032× | below | word-fused blocks; rescaled registers (n=8); Draper adders; opt2 routing costs more CZ than its opt3 twin |
| `full-g7-draper-o2` | — | 1605 / 1607 | 17 | 0.00329709 | 0.00327412 | 0.00327412 | 0.038207 | 2.12032× | below | word-fused blocks (fusion=full: word circuits identical to fusion=word); rescaled registers (n=8); Draper adders; opt2 routing costs more CZ than its opt3 twin |
| `word-g7-ripple-o3` | C6 | 1982 / 1983 | 29 | 0.000820071 | 0.000817209 | 0.000817209 | 0.0163138 | 8.49498× | below | word-fused blocks; rescaled registers (n=8); ripple adders + ancilla stack (Q=29) |
| `full-g7-ripple-o3` | — | 1982 / 1983 | 29 | 0.000820071 | 0.000817209 | 0.000817209 | 0.0163138 | 8.49498× | below | word-fused blocks (fusion=full: word circuits identical to fusion=word); rescaled registers (n=8); ripple adders + ancilla stack (Q=29) |
| `word-g7-ripple-o2` | — | 2005 / 2050 | 29 | 0.000756718 | 0.000646573 | 0.000646573 | 0.0143478 | 10.7369× | below | word-fused blocks; rescaled registers (n=8); ripple adders + ancilla stack (Q=29); opt2 routing costs more CZ than its opt3 twin |
| `full-g7-ripple-o2` | — | 2005 / 2050 | 29 | 0.000756718 | 0.000646573 | 0.000646573 | 0.0143478 | 10.7369× | below | word-fused blocks (fusion=full: word circuits identical to fusion=word); rescaled registers (n=8); ripple adders + ancilla stack (Q=29); opt2 routing costs more CZ than its opt3 twin |
| `word-g1-draper_shared-o2` | — | 2876 / 2877 | 23 | 3.73765e-05 | 3.72461e-05 | 3.72461e-05 | 0.00313831 | 186.387× | below | word-fused blocks; full-width registers (n=11); shared-QFT Draper adders; opt2 routing costs more CZ than its opt3 twin |
| `full-g1-draper_shared-o2` | — | 2876 / 2877 | 23 | 3.73765e-05 | 3.72461e-05 | 3.72461e-05 | 0.00313831 | 186.387× | below | word-fused blocks (fusion=full: word circuits identical to fusion=word); full-width registers (n=11); shared-QFT Draper adders; opt2 routing costs more CZ than its opt3 twin |
| `word-g1-draper_shared-o3` | — | 2989 / 2994 | 23 | 2.51796e-05 | 2.47433e-05 | 2.47433e-05 | 0.00250787 | 280.568× | below | word-fused blocks; full-width registers (n=11); shared-QFT Draper adders |
| `full-g1-draper_shared-o3` | — | 2989 / 2994 | 23 | 2.51796e-05 | 2.47433e-05 | 2.47433e-05 | 0.00250787 | 280.568× | below | word-fused blocks (fusion=full: word circuits identical to fusion=word); full-width registers (n=11); shared-QFT Draper adders |
| `word-g1-draper-o2` | — | 3424 / 3426 | 23 | 5.5037e-06 | 5.46536e-06 | 5.46536e-06 | 0.00109574 | 1270.21× | below | word-fused blocks; full-width registers (n=11); Draper adders; opt2 routing costs more CZ than its opt3 twin |
| `full-g1-draper-o2` | — | 3424 / 3426 | 23 | 5.5037e-06 | 5.46536e-06 | 5.46536e-06 | 0.00109574 | 1270.21× | below | word-fused blocks (fusion=full: word circuits identical to fusion=word); full-width registers (n=11); Draper adders; opt2 routing costs more CZ than its opt3 twin |
| `word-g1-draper-o3` | C1 | 3431 / 3479 | 23 | 5.37066e-06 | 4.54106e-06 | 4.54106e-06 | 0.000989902 | 1528.76× | below | word-fused blocks; full-width registers (n=11); Draper adders |
| `full-g1-draper-o3` | — | 3431 / 3479 | 23 | 5.37066e-06 | 4.54106e-06 | 4.54106e-06 | 0.000989902 | 1528.76× | below | word-fused blocks (fusion=full: word circuits identical to fusion=word); full-width registers (n=11); Draper adders |
| `word-g1-ripple-o2` | — | 3523 / 3619 | 38 | 3.5517e-06 | 2.53918e-06 | 2.53918e-06 | 0.000643127 | 2734.02× | below | word-fused blocks; full-width registers (n=11); ripple adders + ancilla stack (Q=38); opt2 routing costs more CZ than its opt3 twin |
| `full-g1-ripple-o2` | — | 3523 / 3619 | 38 | 3.5517e-06 | 2.53918e-06 | 2.53918e-06 | 0.000643127 | 2734.02× | below | word-fused blocks (fusion=full: word circuits identical to fusion=word); full-width registers (n=11); ripple adders + ancilla stack (Q=38); opt2 routing costs more CZ than its opt3 twin |
| `word-g1-ripple-o3` | — | 3677 / 3685 | 38 | 2.0732e-06 | 2.01603e-06 | 2.01603e-06 | 0.000566707 | 3443.5× | below | word-fused blocks; full-width registers (n=11); ripple adders + ancilla stack (Q=38) |
| `full-g1-ripple-o3` | — | 3677 / 3685 | 38 | 2.0732e-06 | 2.01603e-06 | 2.01603e-06 | 0.000566707 | 3443.5× | below | word-fused blocks (fusion=full: word circuits identical to fusion=word); full-width registers (n=11); ripple adders + ancilla stack (Q=38) |
| `none-g7-draper_shared-o3` | — | 4267 / 4271 | 17 | 2.99797e-07 | 2.95634e-07 | 2.95634e-07 | 0.000231546 | 23482.3× | below | per-generator blocks, unfused; rescaled registers (n=8); shared-QFT Draper adders |
| `none-g7-draper_shared-o2` | — | 4332 / 4466 | 17 | 2.38863e-07 | 1.49526e-07 | 1.49526e-07 | 0.000159338 | 46427.9× | below | per-generator blocks, unfused; rescaled registers (n=8); shared-QFT Draper adders; opt2 routing costs more CZ than its opt3 twin |
| `none-g7-draper-o3` | — | 5277 / 5162 | 17 | 8.78012e-09 | 1.31246e-08 | 8.78012e-09 | 3.36702e-05 | 790670× | below | per-generator blocks, unfused; rescaled registers (n=8); Draper adders |
| `none-g7-draper-o2` | — | 5293 / 5497 | 17 | 8.30253e-09 | 4.0692e-09 | 4.0692e-09 | 2.20861e-05 | 1.70603e+06× | below | per-generator blocks, unfused; rescaled registers (n=8); Draper adders; opt2 routing costs more CZ than its opt3 twin |
| `none-g7-ripple-o3` | — | 6401 / 6792 | 37 | 1.52713e-10 | 3.89296e-11 | 3.89296e-11 | 1.48531e-06 | 1.78326e+08× | below | per-generator blocks, unfused; rescaled registers (n=8); ripple adders + ancilla stack (Q=37) |
| `none-g7-ripple-o2` | — | 6673 / 6839 | 37 | 5.90118e-11 | 3.30314e-11 | 3.30314e-11 | 1.35736e-06 | 2.10169e+08× | below | per-generator blocks, unfused; rescaled registers (n=8); ripple adders + ancilla stack (Q=37); opt2 routing costs more CZ than its opt3 twin |
| `none-g1-draper_shared-o3` | — | 7886 / 8060 | 23 | 9.26168e-13 | 5.04119e-13 | 5.04119e-13 | 1.52188e-07 | 1.37709e+10× | below | per-generator blocks, unfused; full-width registers (n=11); shared-QFT Draper adders |
| `none-g1-draper_shared-o2` | — | 8156 / 8232 | 23 | 3.60405e-13 | 2.7632e-13 | 2.7632e-13 | 1.09448e-07 | 2.51237e+10× | below | per-generator blocks, unfused; full-width registers (n=11); shared-QFT Draper adders; opt2 routing costs more CZ than its opt3 twin |
| `none-g1-draper-o2` | — | 10360 / 10163 | 23 | 1.62479e-16 | 3.23499e-16 | 1.62479e-16 | 1.85296e-09 | 4.27265e+13× | below | per-generator blocks, unfused; full-width registers (n=11); Draper adders; opt2 routing costs more CZ than its opt3 twin |
| `none-g1-draper-o3` | C0 | 10557 / 9772 | 23 | 8.16063e-17 | 1.26902e-15 | 8.16063e-17 | 1.27024e-09 | 8.50692e+13× | below | per-generator blocks, unfused; full-width registers (n=11); Draper adders |
| `none-g1-ripple-o2` | — | 12128 / 12104 | 46 | 2.9208e-19 | 3.17642e-19 | 2.9208e-19 | 4.87181e-11 | 2.37681e+16× | below | per-generator blocks, unfused; full-width registers (n=11); ripple adders + ancilla stack (Q=46); opt2 routing costs more CZ than its opt3 twin |
| `none-g1-ripple-o3` | — | 12055 / 12242 | 46 | 3.76987e-19 | 1.9608e-19 | 1.9608e-19 | 3.91559e-11 | 3.54048e+16× | below | per-generator blocks, unfused; full-width registers (n=11); ripple adders + ancilla stack (Q=46) — **FLOOR** |

**Floor cell: `none-g1-ripple-o3`** — score
**1.9608004627786318e-19**. The unfused construction at full
register width (n = 11) with the ripple adder's ancilla stack
(Q = 46, ~12,055/12,242 CZ): every dispersion lever pulled the
wrong way at once. It sits 3.5e16× below the ceiling.

**Ceiling cells (tie): `word-g7-draper_shared-o3` (= C3) and
`full-g7-draper_shared-o3` (= C4)** — score
**0.006942176295397702** (W[1,2,1] 0.007064580293349638,
W[2,1,2] 0.006942176295397702; 1,387 / 1,392 CZ at Q = 17, the
shallowest word circuits in the space).

**C4's cell, marked:** `full-g7-draper_shared-o3` is the
configuration that ran on hardware on 2026-12-06. Its word
circuits carry the anchors directly: measured **0.008544921875**
(W[1,2,1]) and **0.005859375** (W[2,1,2]) against this map's
recalibrated 0.007064580293349638 / 0.006942176295397702 — the
anchor residuals of §1 (0.83× and 1.19×) ARE the map-vs-anchor
agreement at the ceiling. The map is calibrated at its top end
by construction of the fit, and its ordering below the ceiling
is the estimator's, anchored at four points, not at thirty-six.

**What moves a cell, read off the map (recognition):** fusion
is the largest lever (none → word at g = 7, draper_shared, opt3:
2.96e-07 → 0.00694, a 23,000× step); register rescaling g = 7
is next (word/draper_shared/opt3: g = 1 scores 2.47e-05, g = 7
scores 0.00694, ~280×); the shared-QFT adder beats plain Draper
(~1.9× at g = 7, ~1.5× at g = 1); opt3 beats opt2 everywhere
(~1.9× at the ceiling); the ripple adder is the worst adder at
every setting (its ancilla registers raise Q to 29–46 and its
CZ counts are the highest of the adders). No knob, and no
combination in this space, buys the remaining ~7.2× the ceiling
would need to reach the bar at its central estimate.

## 4. Spot verification — attempted, infeasible, labeled

The ceiling region was to be spot-verified by noisy simulation
where feasible. It is not feasible, and the costs are measured,
not assumed (`dispersion_spot_check.py`,
`dispersion_spot_check_results.json`):

- Statevector + live noise model (first attempt's one completed
  point, C3 W[1,2,1], 32 shots): **3.28 s/shot**; exact-site
  0.03125 (= 1 count of 32), modal at (24, 104). At 32 shots one
  count is 0.03125 — this point cannot discriminate a 0.007
  prediction from a 0.03 one and is recorded as a benchmark
  artifact, **not** a verification.
- MPS (bond dimension 64, correct option
  `matrix_product_state_max_bond_dimension`), same circuit:
  the 32-shot probe was still running at **371 s** when stopped
  — a cost lower bound of **> 11.6 s/shot**.
- A meaningful shot count (≥ 512) therefore costs ≥ 28 min
  (statevector) to > 1.6 h (MPS) **per circuit**. No noisy-sim
  method is feasible at sane cost for the ceiling region.

**The map accordingly stands on the recalibrated estimator +
the four hardware anchors, labeled exactly that** — the same
status the auto-adjust layer's own noisy-Aer comparison carried
(AUTOADJUST-REPORT §4), with the difference that this estimator
is fitted to hardware at the very cells it ranks highest.

## 5. ESCORT — and the spend condition

**The map escorts: `full-g7-draper_shared-o3` (C4)** — the
ceiling tie carried under the C4 identity, because its word
circuits are gate-identical to C3's and C4 is the configuration
with the hardware record (its discrepancy and ablation are the
other two anchors). Predicted per-word exact-site frequencies
at the escorted cell, with the U = 1.2095 band:

| Word | Predicted | Lower (÷U) | Upper (×U) | Bar |
|---|---|---|---|---|
| W[1,2,1] | 0.007064580293349638 | 0.005840696433656283 | **0.008544921875** | 0.05 |
| W[2,1,2] | 0.006942176295397702 | 0.005739497981007065 | **0.0083968688334525** | 0.05 |

**Spend condition (declared with the approval):** run only if
the escorted configuration's predicted exact-site frequency
reaches 0.05 within its stated uncertainty. **Condition NOT
MET** — the upper bounds reach 0.00854 / 0.00840, roughly one
sixth of the bar. Under Bryan's standing discipline (no hardware
seconds spent on a predicted fail), **the hardware re-run was
NOT executed**: no jobs submitted, no usage check needed, the
IBM balance stands untouched at **221 s**. There is therefore
no HARDWARE-WORDS-RERUN-REPORT.md; this map is the result the
19:23 authorization returns.

**Classification (analysis).** Under the corrected instrument,
the word circuits' position against the 0.05 floor is a **TRUE
SHORTFALL of the searched construction space at this
calibration** — not a thin margin misread by a biased proxy.
The Class R rework target moves accordingly: the knobs of
AUTOADJUST.md §4 are exhausted (the map is their full grid);
what remains is a new placement vocabulary outside this space,
or a different bar justified between runs — neither is taken
here. The HC4-EMG-1 FAIL of record is untouched by this map; the
map explains, at full grid scope, why no re-selection inside
the space would have changed it.

## 6. Files

`dispersion_map_build.py` (scoring + recalibration, header
declared before execution), `dispersion_map.json` (the full
machine record: snapshot, fit, all 36 cells, floor/ceiling/
escort), `dispersion_spot_check.py` +
`dispersion_spot_check_results.json` +
`dispersion_spot_check.log` (the infeasibility record),
`dispersion_benchmark.py` + `dispersion_benchmark.log` (the
first attempt's failed instrument, kept), this map.
No IBM jobs were submitted in this task; nothing was sent or
published anywhere.

---

*Written 2026-12-06 in
`~/workspace/ai-collab/batl-brygemi-braid-integration-2026-12-06/`
under Bryan Houk's directives of 2026-12-06 19:20 and 19:23 CST.
Sources of record: AUTOADJUST.md / AUTOADJUST-REPORT.md (the
knob space and the original search), HARDWARE-C4-REPORT.md (the
four anchors and the Class F finding this map executes),
COMPENSATION-REPORT.md (the dispersion decomposition),
dispersion_map.json (this map's machine record).*
