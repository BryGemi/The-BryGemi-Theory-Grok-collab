#!/usr/bin/env python3
"""Working memory — Wiser, Not Smarter robust upgrade.
Written 2026-12-26 11:07 p.m. CST at Bryan's direction: most robust version,
knowledge + experience, checks own background and emails to look up, works
like a working memory.

Drink-only method. Public/synthetic by default. Private background/email
lookup is a backstage route descriptor only: this module never reads a real
mailbox, never publishes private content, and refuses private records in
public mode. Live Meko write/trace goes through scripts/meko_adapter.py
(env key server-side) or the Muse custom.meko connector; here it is an
injected callable so tests stay deterministic and labeled.
"""
from __future__ import annotations
import json, math, re, time
from dataclasses import dataclass, field, asdict

LABELS = ("ESTABLISHED", "DERIVED", "HYPOTHESIS", "UNRESOLVED")
STORES = ("episodic", "semantic", "procedural", "corrections")
# Backstage lookup routes (descriptors, not credentials/content).
PRIVATE_ROUTES = {
    "background_record": "memory_search + MEMORY.md/daily logs (backstage, Bryan-authorized)",
    "email_lookup": "Gmail connector search/read (backstage) + inbox-triage state.json watermark/flagged/awaiting-reply",
    "experience_record": "workspace session rundowns + Meko datapack traces",
}
# Source registry (Bryan Dec 26, 2026 11:08 p.m. CST: check repositories,
# Drive, wherever anything stored that it can check for memory, use it).
# Each: route, permission, freshness, provenance, privacy, status Dec 26, 2026.
# Public mode uses synthetic descriptors only; private content never published.
SOURCE_REGISTRY = [
 {"source":"workspace/memory","route":"local files + memory_search","permission":"Bryan-authorized backstage","freshness":"file mtime + memory claim dates","provenance":"path+line/claim id","privacy":"private","status":"reachable"},
 {"source":"local files","route":"workspace tree read","permission":"Bryan-authorized backstage","freshness":"mtime/hash manifest","provenance":"path+hash","privacy":"private unless drink-only","status":"reachable"},
 {"source":"Gmail","route":"Gmail connector search/read + inbox-triage state","permission":"connected, Bryan-authorized","freshness":"message_sent_at vs mailbox_recorded_at distinguished","provenance":"message/thread id, sender, date","privacy":"private","status":"connector_available"},
 {"source":"Google Drive/Docs/Sheets","route":"Google Drive/Docs/Sheets connectors","permission":"connected, Bryan-authorized","freshness":"modified time","provenance":"file id + revision","privacy":"private","status":"connector_available"},
 {"source":"GitHub repos","route":"GitHub connector (status connected Dec 26, 2026)","permission":"BryGemi account, selected repos","freshness":"commit time","provenance":"repo+path+commit SHA","privacy":"public drink / private repos backstage","status":"reachable"},
 {"source":"Bitbucket repos","route":"brygemi/batl mirror (web record)","permission":"Bryan account","freshness":"commit time","provenance":"repo+path+commit","privacy":"backstage unless public","status":"record_only_no_connector"},
 {"source":"Meko datapacks","route":"custom.meko connector / MCP context_search","permission":"free account, datapack owner","freshness":"memory/conversation timestamps","provenance":"datapack+memory/message id","privacy":"private datapack; synthetic public proof","status":"reachable_live_verified"},
 {"source":"HackerEarth/Devpost","route":"portal records (browser, Bryan tap)","permission":"registered bryanhouk506","freshness":"portal status date","provenance":"challenge+submission id","privacy":"account backstage, submission drink","status":"browser_only"},
 {"source":"Render/Netlify","route":"deploy health/records","permission":"Bryan projects; Netlify credit guardrail","freshness":"deploy time","provenance":"service+deploy id","privacy":"backstage","status":"record_only"},
 {"source":"Facebook/Instagram/Threads","route":"social connectors, only if authorized+relevant","permission":"connected accounts; relevance gate","freshness":"post time","provenance":"post id+author","privacy":"private by default","status":"connector_available_gated"},
]
CHECK_ORDER = ["workspace/memory","local files","Meko datapacks","GitHub repos",
               "Gmail","Google Drive/Docs/Sheets","Bitbucket repos",
               "HackerEarth/Devpost","Render/Netlify",
               "Facebook/Instagram/Threads"]
# Conflict resolution: primary>secondary, fresher within TTL, correction
# supersedes, live portal > summary, disagreement preserved -> VERIFY.

@dataclass
class Record:
    id: str; subject: str; value: str; store: str = "semantic"
    source: str = ""; source_type: str = ""; agent: str = "working-memory"
    captured_at: float = 0.0; ttl_days: float = 365.0; verified: bool = False
    label: str = ""; status: str = "active"; supersedes: str = ""
    private: bool = False; derived_from: tuple = ()
    def age_days(self, now): return max(0.0, (now - self.captured_at) / 86400.0) if self.captured_at else 9999.0
    def fresh(self, now): return self.age_days(now) <= self.ttl_days

def classify(r: Record) -> str:
    if r.label in LABELS: return r.label
    if not r.source.strip(): return "UNRESOLVED"
    if r.derived_from: return "DERIVED" if r.verified else "HYPOTHESIS"
    if r.verified and r.source_type == "primary": return "ESTABLISHED"
    return "DERIVED" if r.verified else "HYPOTHESIS"

class WorkingMemory:
    """Episodic/semantic/procedural/corrections stores + pre-action check.

    Before acting: recall own background + experience (+ email route in
    private mode), rank, label source/freshness/conflict, gate, trace.
    Water: probe seams repeatedly. Braid: provenance chain held.
    Agape: lawful/safe/welcome bounds — private stays private.
    Triad: proposer / independent checker / record seats.
    Miss-as-Gauge: corrections supersede, misses kept (canonical §46 lock pending).
    """
    def __init__(self, mode="public", meko=None):
        assert mode in ("public", "private")
        self.mode, self.meko = mode, meko  # meko: callable(tool,args)->dict
        self.records: list[Record] = []; self.traces = []; self.learnings = []

    def add(self, r: Record):
        if r.store not in STORES: raise ValueError(f"unknown store {r.store}")
        if self.mode == "public" and r.private:
            raise PermissionError("private record refused in public mode (Agape/privacy gate)")
        r.label = classify(r); self.records.append(r); return r

    def correct(self, old_id, new_value, source, now):
        old = next(r for r in self.records if r.id == old_id)
        old.status = "superseded"  # miss kept, never deleted
        new = Record(id=old_id + "-c", subject=old.subject, value=new_value,
                     store="corrections", source=source, source_type="primary",
                     captured_at=now, verified=True, supersedes=old_id,
                     private=old.private)
        self.add(new)
        self.learnings.append({"miss": old.value, "corrected_to": new_value,
                               "source": source, "at": now})
        return new

    def _score(self, r, terms, now):
        text = f"{r.subject} {r.value} {r.store}".lower()
        hits = sum(1 for t in terms if t in text)
        if not hits: return 0.0
        relevance = hits / max(1, len(terms))
        freshness = math.exp(-r.age_days(now) / max(1.0, r.ttl_days))  # decay
        trust = {"ESTABLISHED": 1.0, "DERIVED": .8, "HYPOTHESIS": .4, "UNRESOLVED": .1}[r.label]
        store_w = {"corrections": 1.1, "procedural": 1.05, "episodic": 1.0, "semantic": 1.0}[r.store]
        return relevance * (0.5 + 0.5 * freshness) * trust * store_w

    def recall(self, query, now=None, limit=10):
        now = now or time.time()
        terms = [t for t in re.findall(r"[a-z0-9]+", query.lower()) if len(t) > 2]
        scored = [(self._score(r, terms, now), r) for r in self.records
                  if r.status == "active" and not (self.mode == "public" and r.private)]
        return [{"score": round(s, 4), "record": asdict(r), "label": r.label,
                 "fresh": r.fresh(now), "age_days": round(r.age_days(now), 2)}
                for s, r in sorted(scored, key=lambda x: -x[0]) if s > 0][:limit]

    def conflicts(self, subject):
        vals = {}
        for r in self.records:
            if r.status == "active" and r.subject.lower() == subject.lower():
                vals.setdefault(r.value.lower(), []).append(r.id)
        return vals if len(vals) > 1 else {}

    def check_before_acting(self, question, subject, now=None, checker=None):
        """Triad gate. checker: independent callable(hits)->bool|None."""
        now = now or time.time()
        routes = list(CHECK_ORDER) if self.mode == "private" else \
                 ["synthetic_public_records", "Meko datapacks (synthetic proof)"]
        hits = self.recall(f"{subject} {question}", now)
        subj = [h for h in hits if h["record"]["subject"].lower() == subject.lower()]
        conf = self.conflicts(subject)
        top = subj[0] if subj else None
        if not top:
            gate, reason = "ABSTAIN", "No sourced memory. Check background/email route or abstain; do not invent."
        elif conf:
            gate, reason = "VERIFY", f"Live conflict on record: {conf}. Disagreement preserved."
        elif not top["fresh"]:
            gate, reason = "VERIFY", f"Stale memory ({top['age_days']}d > TTL). Refresh source first."
        elif top["label"] in ("HYPOTHESIS", "UNRESOLVED"):
            gate, reason = "VERIFY", f"Label {top['label']}: fit is not derivation."
        elif checker is not None and checker(subj) is False:
            gate, reason = "VERIFY", "Triad checker seat dissents; disagreement preserved."
        else:
            gate, reason = "CONCLUDE", f"Source attached ({top['record']['source']}), {top['label']}, fresh, no live conflict."
        trace = {"question": question, "subject": subject, "gate": gate, "reason": reason,
                 "routes_checked": routes, "hits": [h["record"]["id"] for h in hits],
                 "conflicts": conf, "at": now, "mode": self.mode,
                 "seats": {"proposer": "working-memory", "checker": "independent" if checker else "gate-rules",
                           "record": "decision-trace"}}
        self.traces.append(trace)
        if self.meko:  # live trace/learnings write, injected; failures labeled
            try:
                trace["meko"] = self.meko("conversation_add_message",
                    {"input": question, "output": gate, "reasoning": reason})
            except Exception as e:
                trace["meko"] = {"mode": "MEKO_WRITE_FAILED", "error": str(e)[:200]}
        else:
            trace["meko"] = {"mode": "LOCAL_FALLBACK_NOT_MEKO"}
        return trace

def synthetic_seed(now):
    """Public synthetic experience — no private background/email content."""
    wm = WorkingMemory(mode="public")
    day = 86400.0
    for r in [
        Record("s1", "submission deadline", "Jan 17, 2027 11:30 AM CT", "semantic",
               "HackerEarth challenge page", "primary", captured_at=now-day, ttl_days=30, verified=True),
        Record("s2", "submission deadline", "Jan 17, 2027 11:59 PM PT", "episodic",
               "HackerEarth landing page (discussion)", "secondary", captured_at=now-2*day, ttl_days=30, verified=True),
        Record("s3", "meko recall", "memory written and recalled live Dec 26, 2026", "episodic",
               "Meko live verification record", "primary", captured_at=now-day, verified=True),
        Record("s4", "gate procedure", "recall, label, conflict-check, gate, trace", "procedural",
               "Wiser entry README", "primary", captured_at=now-day, verified=True),
        Record("s5", "old price", "$10", "semantic", "old listing", "secondary",
               captured_at=now-400*day, ttl_days=30, verified=True),
        Record("s6", "win chance", "high", "semantic", "", "", captured_at=now-day),
    ]: wm.add(r)
    return wm

if __name__ == "__main__":
    now = time.time(); wm = synthetic_seed(now)
    for q, s in [("when is deadline?", "submission deadline"),
                 ("did meko recall work?", "meko recall"),
                 ("what is old price?", "old price"),
                 ("unknown thing?", "nonexistent subject")]:
        print(json.dumps(wm.check_before_acting(q, s, now), indent=1))
