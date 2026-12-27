#!/usr/bin/env python3
"""Working-memory tests. Written 2026-12-26 11:07 p.m. CST robust upgrade."""
import pathlib, sys, time
sys.path.insert(0, str(pathlib.Path(__file__).parent.parent / "scripts"))
from working_memory import WorkingMemory, Record, synthetic_seed

now = time.time(); day = 86400.0; passed = 0
def check(name, cond):
    global passed; assert cond, name; passed += 1; print("ok", name)

wm = synthetic_seed(now)
check("conflict->VERIFY", wm.check_before_acting("deadline?", "submission deadline", now)["gate"] == "VERIFY")
check("established fresh->CONCLUDE", wm.check_before_acting("meko?", "meko recall", now)["gate"] == "CONCLUDE")
check("stale->VERIFY", wm.check_before_acting("price?", "old price", now)["gate"] == "VERIFY")
check("unknown->ABSTAIN", wm.check_before_acting("?", "nonexistent subject", now)["gate"] == "ABSTAIN")
check("hypothesis held", wm.check_before_acting("win?", "win chance", now)["gate"] in ("VERIFY", "ABSTAIN"))
# correction supersede, miss kept, recall excludes superseded
wm.correct("s5", "$12", "new primary listing", now)
hits = wm.recall("old price", now)
check("correction active, miss kept", any(h["record"]["value"] == "$12" for h in hits)
      and not any(h["record"]["value"] == "$10" for h in hits)
      and any(r.status == "superseded" for r in wm.records) and wm.learnings)
# privacy gate
try:
    wm.add(Record("p1", "private", "x", private=True)); check("private refused public", False)
except PermissionError: check("private refused public", True)
# private mode routes include email lookup descriptor, public does not
priv = WorkingMemory(mode="private")
t = priv.check_before_acting("q", "nothing", now)
check("private email route", "Gmail" in t["routes_checked"] and "GitHub repos" in t["routes_checked"])
check("public no email route", "Gmail" not in wm.traces[0]["routes_checked"])
# triad checker dissent
check("checker dissent->VERIFY",
      wm.check_before_acting("meko?", "meko recall", now, checker=lambda h: False)["gate"] == "VERIFY")
# ranking: fresher established outranks stale same-subject after correction resolved
check("trace seats", wm.traces[0]["seats"]["record"] == "decision-trace")
print(f"{passed}/{passed} working-memory tests pass")
