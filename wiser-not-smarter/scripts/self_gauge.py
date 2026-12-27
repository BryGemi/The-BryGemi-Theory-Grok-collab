#!/usr/bin/env python3
"""Self-gauge loop — written 2026-12-26 11:06 p.m. CST, Bryan direction:
'if it can it should be able to learn itself and research and build its own
gauge for whatever it defines' + 'Self learning is already in there it should be.'

WIRED INTO EXISTING LOOP, NOT NEW: BATL Growth Layer (noticing lacks, gap map,
benchmark before believing, Bryan locks), Self-Critique Cycle, Learned
Experience, Auto-Adjust bounds, Extension Ladder; Meko learnings/self-learning
loop + memory/traces as the record. This module is only the missing wire:
propose definition -> research source -> draft gauge spec -> validate on known
cases + null -> HYPOTHESIS until pass -> Bryan lock required for canonical.
Guard: the system can never certify/promote its own gauge. No lock, no canon.
Deterministic prototype; no live model, no network in this run.
"""
import json, os, random

ROOT=os.path.join(os.path.dirname(__file__),"..")
REQUIRED=["name","definition","source","measurand","unit","threshold","known_cases"]

def propose(concept, source, measurand, unit, threshold, known_cases):
    """Draft a gauge spec from a mapped/reachable concept. Label HYPOTHESIS."""
    return dict(name=concept,definition=f"Gauge for: {concept}",source=source,
                measurand=measurand,unit=unit,threshold=threshold,
                known_cases=known_cases,label="HYPOTHESIS",status="PROPOSED",
                loop="Growth Layer gap -> Self-Critique -> benchmark -> Bryan lock")

def validate(spec, seed=7):
    """Validate spec completeness, known cases, and a null (shuffled truth).
    A real gauge must pass known cases AND fail the null (discriminate).
    A constant/vibes gauge passes everything and is rejected."""
    checks={}
    checks["spec_complete"]=all(spec.get(k) not in (None,"",[]) for k in REQUIRED)
    checks["source_researched"]=bool(spec.get("source")) and len(str(spec["source"]))>=8
    cases=spec.get("known_cases") or []
    checks["known_cases_present"]=len(cases)>=4
    if cases and callable(spec.get("measure")):
        pred=[spec["measure"](c["input"]) for c in cases]
        checks["known_cases_pass"]=all(p==c["expected"] for p,c in zip(pred,cases))
        rng=random.Random(seed); shuffled=[c["expected"] for c in cases]; rng.shuffle(shuffled)
        # null: gauge must NOT also perfectly match shuffled truth (unless degenerate)
        checks["null_discriminates"]=not all(p==s for p,s in zip(pred,shuffled)) \
            or len(set(shuffled))==1 and False
        checks["non_constant"]=len(set(pred))>1
    else:
        checks["known_cases_pass"]=False; checks["null_discriminates"]=False
        checks["non_constant"]=False
    checks["threshold_predeclared"]=spec.get("threshold") not in (None,"")
    passed=all(checks.values())
    return dict(checks=checks,passed=passed,
                label="DERIVED" if passed else "HYPOTHESIS",
                status="VALIDATED_PROPOSAL" if passed else "REJECTED_OR_UNRESOLVED",
                canonical=False,
                note="Validated proposal only. Canonical promotion requires Bryan lock; system cannot self-certify.")

def promote(spec, validation, bryan_lock=None):
    """Canonical promotion gate. Refuses without explicit Bryan lock."""
    if not validation.get("passed"):
        return dict(promoted=False,reason="gauge not validated; stays HYPOTHESIS")
    if not bryan_lock:
        return dict(promoted=False,reason="no Bryan lock; validated proposal, not canonical (Growth Layer rule)")
    return dict(promoted=True,reason=f"Bryan lock recorded: {bryan_lock}",label="ESTABLISHED")

# --- demonstration proposals from mapped material -------------------------
def stale_measure(c): return "VERIFY" if c["age"]>c["ttl"] else "CONCLUDE"
def const_measure(c): return "CONCLUDE"
DEMO=[
 propose("stale-source risk","BATL Time Layer + entry G18/G19 freshness gauge",
   "age vs TTL gate decision","gate","stale -> VERIFY, fresh -> CONCLUDE",
   [dict(input=dict(age=40,ttl=7),expected="VERIFY"),
    dict(input=dict(age=1,ttl=30),expected="CONCLUDE"),
    dict(input=dict(age=20,ttl=7),expected="VERIFY"),
    dict(input=dict(age=0,ttl=1),expected="CONCLUDE")]),
 propose("vibes gauge","","feeling","vibes","feels right",
   [dict(input={},expected="CONCLUDE")]*4),
]
DEMO[0]["measure"]=stale_measure; DEMO[1]["measure"]=const_measure

if __name__=="__main__":
    results=[]
    for spec in DEMO:
        v=validate(spec)
        results.append(dict(name=spec["name"],validation=v,
                            promote_without_lock=promote(spec,v),
                            promote_with_lock=promote(spec,v,bryan_lock="DEMO_ONLY_NOT_A_REAL_LOCK")))
    out=dict(date="2026-12-26",label="DETERMINISTIC_PROTOTYPE_NOT_LIVE_MODEL",
      existing_loop=["BATL Growth Layer s43 noticing lacks/gap map/benchmark/Bryan locks",
        "BATL Self-Critique Cycle s24","Learned Experience (map updates expectations, logged)",
        "Auto-Adjust s22 bounded/logged/reversible","Extension Ladder s21",
        "Meko learnings/self-learning loop (judging criterion) + memory_add/context_search/conversation traces live-verified Dec 26"],
      gap="Entry had correction/gauge but no wire from noticed lack -> researched definition -> drafted gauge -> known+null validation -> Bryan lock. This module is that wire only.",
      results=results)
    os.makedirs(os.path.join(ROOT,"outputs"),exist_ok=True)
    open(os.path.join(ROOT,"outputs","self-gauge-results.json"),"w").write(json.dumps(out,indent=2))
    print(json.dumps(out,indent=2))
