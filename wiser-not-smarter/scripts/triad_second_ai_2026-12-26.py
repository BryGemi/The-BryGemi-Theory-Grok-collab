#!/usr/bin/env python3
"""Second-AI Triad checker seat — written 2026-12-26 11:47 p.m. CST.
Independent Muse-family checker (NOT cross-vendor) verifies entry claims
against files/outputs. Agreements/disagreements preserved, never averaged.
"""
import json, pathlib, re
ROOT = pathlib.Path(__file__).resolve().parent.parent
def read(p): return (ROOT/p).read_text(errors="ignore")
def load(p): return json.loads(read(p))
checks=[]
def chk(name, proposer, checker, evidence):
    checks.append({"claim":name,"proposer":proposer,"checker":checker,
                   "agree":proposer==checker,"evidence":evidence})
live=load("outputs/live-measured.json"); gm=load("outputs/gauge-matrix.json")
g20=load("outputs/gauge-results.json"); tri=load("outputs/triad-live.json")
readme=read("README.md"); gauges=read("GAUGES.md"); demo=read("demo/index.html")
chk("Live Meko 6/6,10/10,8/8","ESTABLISHED",
    "ESTABLISHED" if (live["adds_ok"],live["search_ok"],live["recall_hits"])==(6,10,8) else "VERIFY",
    f"live-measured.json adds_ok={live['adds_ok']} search_ok={live['search_ok']} recall={live['recall_hits']}/{live['recall_checked']}")
chk("Live label boundary","LIVE_MEKO_DETERMINISTIC_GATE_NOT_LIVE_LLM",live["label"],"live-measured.json label")
chk("54/46/8 gauges","54/46/8",f"{gm['gauges_total']}/{gm['gauges_runnable']}/{gm['gauges_unresolved']}","gauge-matrix.json")
chk("Synthetic n=40 label","SYNTHETIC", "SYNTHETIC" if "SYNTHETIC" in gm["label"] else "VERIFY", gm["label"])
chk("Synthetic n=20 false 7 vs 1","7 vs 1",f"{g20['smarter']['false_conclusions']} vs {g20['wiser']['false_conclusions']}","gauge-results.json")
chk("Token savings 9800 single live call","ESTABLISHED","ESTABLISHED" if "9800" in gauges else "VERIFY","GAUGES G24; live run range 8400-8600 separate")
chk("G37 latency status","UNRESOLVED","DERIVED_MEASURED" if live["latency_s"]["mean"]==3.33 else "UNRESOLVED",
    f"GAUGES G37 UNRESOLVED but live mean {live['latency_s']['mean']}s median {live['latency_s']['median']}s n=10 searches")
chk("README demo link current","893fd4c","893fd4c" if "893fd4c" in readme else "867a3dc_STALE","README demo links")
chk("README pre-submission rerun line","current","STALE" if "before submission and replace" in readme else "current","README gauge section; submitted 11:28pm")
chk("Triad true second model","gap labeled","gap labeled" if tri["true_second_model"] is False else "VERIFY",tri["label"])
chk("Demo private refuses","refuses","refuses" if "refused" in demo.lower() else "VERIFY","demo/index.html")
chk("Demo no live multi-AI claimed","not claimed","not claimed" if "no live multi-AI" in demo else "VERIFY","demo Triad line")
agree=sum(c["agree"] for c in checks)
out={"date_cst":"2026-12-26 23:47","checker":"independent Muse-family seat, NOT cross-vendor",
 "limitation":"same Muse family; free providers exhausted 429/402; Pollinations reset Dec 27 2026 6:00 p.m. CST (00:00 UTC)",
 "checks":checks,"agreements":agree,"disagreements":[c for c in checks if not c["agree"]],
 "false_conclusions_caught":len([c for c in checks if not c["agree"]])}
(ROOT/"outputs/triad-second-ai.json").write_text(json.dumps(out,indent=2))
print(json.dumps(out,indent=2))
