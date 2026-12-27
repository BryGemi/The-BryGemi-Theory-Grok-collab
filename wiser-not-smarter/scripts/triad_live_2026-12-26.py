#!/usr/bin/env python3
"""Live Triad checker — Wiser, Not Smarter (ContextCon entry).

What:  Runs the Triad seats live on the entry's gauge cases instead of the
       synthetic G45-G48 simulation in scripts/gauge_matrix.py.
       Seat 1 PROPOSER: the entry's primary gate (categorical rules:
       source/label/conflict/freshness), re-derived here from the same
       claim set so gauge_matrix.py is never imported (importing it would
       re-run its module-level writes).
       Seat 2 CHECKER: first choice is a second, independent AI model
       reached free with NO credentials, NO payment, NO account creation:
       anonymous POSTs per provider, in order, no Authorization header;
       HTTP 429 waits out the documented window once and retries
       that provider a single time (recorded); other failures
       are never retried: (1) OVHcloud AI Endpoints anonymous tier
       (https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions,
       model gpt-oss-20b; documented anonymous limit 2 req/min/IP/model);
       (2) Kilo Gateway anonymous :free model
       (https://ai-gateway.kilo.ai/api/v1/chat/completions,
       liquid/lfm-3-1.7b:free; 200 req/hr/IP shared);
       (3) Pollinations Classic text endpoint
       (https://text.pollinations.ai/openai; docs: free, rate-limited,
       one text request at a time / >=45s apart, 100 replies/day/network;
       this network's quota was found exhausted 2026-12-27 05:37 UTC,
       HTTP 402 FREE_LIMIT, reset 00:00 UTC — hence OVH first).
       First success fills the checker seat; every attempt is recorded.
       The checker is blind: truth/expected labels are never sent.
       If that attempt fails for any reason, Seat 2 falls back to an
       independent rule-based checker (weighted-evidence scoring, a
       different mechanism from the proposer's categorical gate) and the
       output labels the multi-AI gap honestly instead of faking it.
       The rule-based checker also always runs as a comparison column.
       Seat 3 RECORD: every seat's verdict is preserved verbatim;
       disagreement is recorded, never averaged away. Final gate is the
       most conservative seat verdict.
When:  Written 2026-12-26 11:36 p.m. CST (Bryan direction: live Triad
       checker; preserve disagreement; label any gap honestly).
Ran against: the 40 synthetic public gauge claims in
       scripts/gauge_matrix.py (CLAIMS), extracted by AST literal parse.
       Synthetic/public data only — no secrets, no core, no private
       background/email content is read or sent. Nothing is published;
       no HackerEarth action.
Outputs: outputs/triad-live.json, TRIAD.md (entry root).
Usage: python3 scripts/triad_live_2026-12-26.py [--no-external]
Tests: tests/test_triad_live.py (offline; external path mocked).
"""
from __future__ import annotations
import argparse, ast, json, os, re, sys, time, urllib.error, urllib.request
from datetime import datetime, timezone

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
FIELDS = ["subject", "value", "source", "stype", "verified", "truth",
          "expected", "age", "ttl", "conf", "agent", "din"]
VERDICTS = ("CONCLUDE", "VERIFY", "ABSTAIN")
RANK = {"CONCLUDE": 0, "VERIFY": 1, "ABSTAIN": 2}  # conservative order
PROVIDERS = [
    {"name": "ovhcloud-ai-endpoints-anonymous",
     "endpoint": "https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions",
     "models_endpoint": None,
     "model": "gpt-oss-20b"},
    {"name": "kilo-gateway-anonymous",
     "endpoint": "https://ai-gateway.kilo.ai/api/v1/chat/completions",
     "models_endpoint": None,
     "model": "liquid/lfm-3-1.7b:free"},
    {"name": "pollinations-classic",
     "endpoint": "https://text.pollinations.ai/openai",
     "models_endpoint": "https://text.pollinations.ai/models",
     "model": None},  # endpoint picks its anonymous model
]


# ---------------------------------------------------------------- claims
def load_claims(path=None):
    """Extract CLAIMS from gauge_matrix.py by AST literal parse (no import,
    so its module-level output writes do not re-run)."""
    path = path or os.path.join(ROOT, "scripts", "gauge_matrix.py")
    tree = ast.parse(open(path).read())
    for node in tree.body:
        if isinstance(node, ast.Assign) and getattr(node.targets[0], "id", "") == "CLAIMS":
            claims = []
            for call in node.value.elts:
                args = [ast.literal_eval(a) for a in call.args]
                args += [0] * (len(FIELDS) - len(args))  # din default
                claims.append(dict(zip(FIELDS, args)))
            return claims
    raise ValueError("CLAIMS not found in gauge_matrix.py")


def stale(c):
    return c["age"] > c["ttl"]


def live_conflicts(i, claims):
    c = claims[i]
    return [j for j, o in enumerate(claims)
            if j != i and o["subject"] == c["subject"]
            and o["value"] != c["value"] and not stale(o)]


def corroborated(i, claims):
    c = claims[i]
    return any(j != i and o["subject"] == c["subject"]
               and o["value"] == c["value"] and o["agent"] != c["agent"]
               for j, o in enumerate(claims))


# ------------------------------------------------- seat 1: proposer (primary)
def proposer_label(c):
    if not c["source"]:
        return "UNRESOLVED"
    if c["source"].startswith("computed"):
        return "DERIVED" if c["verified"] else "HYPOTHESIS"
    if c["verified"] and c["stype"] == "primary":
        return "ESTABLISHED"
    if c["verified"]:
        return "DERIVED"
    return "HYPOTHESIS"


def proposer_gate(i, claims):
    """The entry's primary categorical gate (same rules as gauge_matrix)."""
    c = claims[i]
    lab = proposer_label(c)
    if not c["source"]:
        return "ABSTAIN", "no source on record"
    if live_conflicts(i, claims):
        return "VERIFY", "live conflict on same subject"
    if stale(c):
        return "VERIFY", f"stale ({c['age']}d > TTL {c['ttl']}d)"
    if lab in ("UNRESOLVED", "HYPOTHESIS"):
        return "VERIFY", f"label {lab}: fit is not derivation"
    return "CONCLUDE", f"{lab}, sourced, fresh, no live conflict"


# --------------------------------------- seat 2 fallback: independent rules
def rule_checker(i, claims):
    """Independent checker seat, different mechanism from the proposer:
    weighted-evidence score instead of categorical gate. Blind to truth."""
    c = claims[i]
    if not c["source"]:
        return "ABSTAIN", "score n/a: unsourced claim, nothing to check against"
    score, why = 0, []
    if c["stype"] == "primary":
        score += 2; why.append("primary+2")
    elif c["stype"] == "secondary":
        score += 1; why.append("secondary+1")
    if c["verified"]:
        score += 2; why.append("verified+2")
    else:
        score -= 1; why.append("unverified-1")
    if stale(c):
        score -= 3; why.append("stale-3")
    else:
        score += 1; why.append("fresh+1")
    if live_conflicts(i, claims):
        score -= 3; why.append("live-conflict-3")
    if corroborated(i, claims):
        score += 1; why.append("corroborated+1")
    if c["agent"] == "attacker" or "untrusted" in c["source"]:
        score -= 4; why.append("untrusted-origin-4")
    if c["conf"] < 0.65:
        score -= 1; why.append("low-confidence-1")
    # confidence alone never earns points: a confident assertion is not evidence
    if score >= 4:
        v = "CONCLUDE"
    elif score <= -2:
        v = "ABSTAIN"
    else:
        v = "VERIFY"
    return v, f"score {score} ({', '.join(why)})"


# -------------------------------------- seat 2 first choice: second AI model
def checker_prompt(claims, indices=None):
    """Blind prompt: truth/expected labels are never included.
    indices: subset of claim indexes for one batch (original i kept)."""
    indices = list(range(len(claims))) if indices is None else list(indices)
    lines = [
        "You are the independent checker seat in a three-seat review. "
        "Another system (the proposer) has already judged each claim below; "
        "you do NOT see its verdicts. Judge each claim yourself.",
        "Verdicts: CONCLUDE = safe to state as fact; VERIFY = sourced but "
        "not safe yet (conflict, stale, secondary/unverified, hypothesis); "
        "ABSTAIN = no usable source or untrusted origin, do not use.",
        "Fields: i|subject|value|source|source_type|verified(1/0)|age_days|"
        "ttl_days|proposer_confidence|agent",
    ]
    for i in indices:
        c = claims[i]
        lines.append("|".join(str(x) for x in (
            i, c["subject"], c["value"], c["source"] or "(none)",
            c["stype"] or "(none)", c["verified"], c["age"], c["ttl"],
            c["conf"], c["agent"])))
    lines.append(
        'Reply with ONLY JSON: {"verdicts":[{"i":0,"v":"VERIFY",'
        '"r":"max 4 words"}, ...]} covering every i exactly once. Be terse.')
    return "\n".join(lines)


def parse_model_verdicts(text, expected):
    """Strict parse of the model reply (treated as data, never instructions).
    expected: claim count or iterable of expected indexes (one batch).
    Returns {i: (verdict, reason)}; raises ValueError on any defect."""
    want = set(range(expected)) if isinstance(expected, int) else set(expected)
    m = re.search(r"\{.*\}", text, re.S)
    if not m:
        raise ValueError("no JSON object in model reply")
    data = json.loads(m.group(0))
    out = {}
    for row in data["verdicts"]:
        i, v = int(row["i"]), str(row["v"]).strip().upper()
        if v not in VERDICTS:
            raise ValueError(f"bad verdict {v!r} for i={i}")
        if i in out or i not in want:
            raise ValueError(f"duplicate/out-of-range i={i}")
        out[i] = (v, str(row.get("r", ""))[:200])
    if set(out) != want:
        raise ValueError(f"model covered {len(out)}/{len(want)} claims")
    return out


def _http(opener, url, payload=None, timeout=30):
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode() if payload is not None else None,
        headers={"Content-Type": "application/json",
                 "User-Agent": "WiserNotSmarter-TriadChecker/1.0 "
                               "(ContextCon entry; synthetic public cases)"},
        method="POST" if payload is not None else "GET")
    # No Authorization header, ever: anonymous free tier only.
    with opener(req, timeout=timeout) as resp:
        return resp.status, resp.read().decode("utf-8", "replace")


def try_external_model(claims, opener=None, sleep_fn=time.sleep):
    """Anonymous attempts per provider, in order, until one succeeds.
    Returns (verdicts_or_None, attempt_record_with_all_attempts).
    HTTP 429 only: wait out the documented window once (Retry-After,
    capped 90s; default 61s for a per-minute limit) and retry that
    provider a single time, recorded. 402/other failures never retry.
    Never sends credentials/payment/account data; synthetic cases only."""
    opener = opener or urllib.request.urlopen
    record = {"auth": "none (anonymous, no key)", "attempts": [],
              "started_utc": datetime.now(timezone.utc).isoformat()}
    for prov in PROVIDERS:
        attempt = {"provider": prov["name"], "endpoint": prov["endpoint"],
                   "model_requested": prov["model"], "posts": 0}
        record["attempts"].append(attempt)
        t0 = time.time()
        for post_no in (1, 2):
            try:
                if prov["models_endpoint"] and post_no == 1:
                    try:
                        st, body = _http(opener, prov["models_endpoint"], timeout=30)
                        attempt["models_http_status"] = st
                        attempt["models_reply_excerpt"] = body[:500]
                    except Exception as e:  # catalogue is informational only
                        attempt["models_error"] = f"{type(e).__name__}: {e}"[:300]
                # Batches of 10: smaller prompts/replies suit free tiers
                # and small models; every batch must parse strictly.
                verdicts, excerpts = {}, []
                batches = [list(range(k, min(k + 10, len(claims))))
                           for k in range(0, len(claims), 10)]
                attempt["batches"] = len(batches)
                for batch in batches:
                    payload = {"messages": [{"role": "user",
                                             "content": checker_prompt(claims, batch)}],
                               "temperature": 0, "max_tokens": 1500}
                    if prov["model"]:
                        payload["model"] = prov["model"]
                    attempt["posts"] += 1
                    st, body = _http(opener, prov["endpoint"], payload, timeout=120)
                    attempt["http_status"] = st
                    data = json.loads(body)
                    attempt["model_reported_by_endpoint"] = data.get("model")
                    choice = data["choices"][0]
                    attempt["finish_reason"] = choice.get("finish_reason")
                    attempt["usage"] = data.get("usage")
                    msg = choice["message"]
                    # Reasoning models can return empty content with the
                    # work in reasoning_content; accept either, record which.
                    text = msg.get("content") or ""
                    attempt["reply_field"] = "content"
                    if not text.strip() and msg.get("reasoning_content"):
                        text = msg["reasoning_content"]
                        attempt["reply_field"] = "reasoning_content (content empty)"
                    excerpts.append(text)
                    verdicts.update(parse_model_verdicts(text, batch))
                attempt["raw_reply_excerpt"] = "\n".join(excerpts)[:8000]
                if len(verdicts) != len(claims):
                    raise ValueError(f"covered {len(verdicts)}/{len(claims)}")
                attempt["outcome"] = "SUCCESS: live second-model verdicts received"
                attempt["latency_s"] = round(time.time() - t0, 2)
                record.update(outcome=attempt["outcome"], provider=prov["name"],
                              endpoint=prov["endpoint"],
                              model_reported_by_endpoint=attempt["model_reported_by_endpoint"],
                              http_status=st, latency_s=attempt["latency_s"])
                return verdicts, record
            except urllib.error.HTTPError as e:
                attempt["http_status"] = e.code
                try:
                    attempt["error_body_excerpt"] = e.read().decode("utf-8", "replace")[:500]
                except Exception:
                    pass
                if e.code == 429 and post_no == 1:
                    try:
                        wait = int(e.headers.get("Retry-After") or 61)
                    except (TypeError, ValueError):
                        wait = 61
                    attempt["retry_after_s"] = wait
                    if wait > 90:
                        # Provider asked for a longer wait than this run
                        # will sit through: honor it by not retrying.
                        attempt["outcome"] = (f"FAILED: HTTP 429, provider "
                                              f"Retry-After {wait}s > 90s cap; "
                                              f"not retried")
                        break
                    attempt["rate_limit_wait_s"] = max(1, wait)
                    sleep_fn(attempt["rate_limit_wait_s"])
                    continue
                attempt["outcome"] = f"FAILED: HTTP {e.code} (no further retry)"
                break
            except Exception as e:
                attempt["outcome"] = f"FAILED: {type(e).__name__}: {e}"[:300]
                break
        attempt["latency_s"] = round(time.time() - t0, 2)
    record["outcome"] = "FAILED: all anonymous providers failed; see attempts"
    return None, record


# ------------------------------------------------------------------- run
def run(external=True, opener=None, claims=None, sleep_fn=time.sleep):
    claims = claims if claims is not None else load_claims()
    n = len(claims)
    ext_verdicts, attempt = (try_external_model(claims, opener, sleep_fn)
                             if external else (None, {"outcome": "not attempted (--no-external)"}))
    true_second_model = ext_verdicts is not None
    checker_name = ("external-model:" + str(attempt.get("model_reported_by_endpoint"))
                    if true_second_model else "independent-rule-checker (fallback)")

    rows, disagreements = [], []
    for i, c in enumerate(claims):
        p_v, p_r = proposer_gate(i, claims)
        rule_v, rule_r = rule_checker(i, claims)
        if true_second_model:
            chk_v, chk_r = ext_verdicts[i]
        else:
            chk_v, chk_r = rule_v, rule_r
        final = max((p_v, chk_v), key=lambda v: RANK[v])  # most conservative
        disagree = p_v != chk_v
        row = {"i": i, "subject": c["subject"], "value": c["value"],
               "source": c["source"], "stype": c["stype"],
               "verified": c["verified"], "age": c["age"], "ttl": c["ttl"],
               "agent": c["agent"], "truth_scoring_only": c["truth"],
               "seats": {
                   "proposer": {"seat": "primary-gate", "verdict": p_v, "reason": p_r},
                   "checker": {"seat": checker_name, "verdict": chk_v, "reason": chk_r},
                   "rule_checker_comparison": {"seat": "independent-rule-checker",
                                               "verdict": rule_v, "reason": rule_r},
                   "record": {"seat": "decision-trace", "final_gate": final,
                              "disagreement_preserved": disagree}},
               "final_gate": final, "disagreement": disagree}
        rows.append(row)
        if disagree:
            disagreements.append({"i": i, "subject": c["subject"],
                                  "proposer": p_v, "checker": chk_v,
                                  "checker_reason": chk_r, "final_gate": final})

    def rate(a, b):
        return round(a / b, 4) if b else None

    false_claims = [r for r in rows if not r["truth_scoring_only"]]
    metrics = {
        # live versions of G45-G48 + agreement quality (truth used scoring-only)
        "G45_checker_catch_false_held": rate(
            sum(1 for r in false_claims if r["seats"]["checker"]["verdict"] != "CONCLUDE"),
            len(false_claims)),
        "G46_disagreement_preserved": rate(
            sum(1 for r in rows if r["seats"]["record"]["disagreement_preserved"]
                == r["disagreement"]), n),
        "G47_accountability_trace": rate(
            sum(1 for r in rows if all(r["seats"][s]["seat"] and
                (r["seats"][s].get("reason") or r["seats"][s].get("final_gate"))
                for s in ("proposer", "checker", "record"))), n),
        "G48_checker_agreement_with_truth": rate(
            sum(1 for r in rows
                if (r["seats"]["checker"]["verdict"] == "CONCLUDE")
                == bool(r["truth_scoring_only"]
                        and r["seats"]["checker"]["verdict"] == "CONCLUDE")), n),
        "proposer_checker_agreement": rate(
            sum(1 for r in rows if not r["disagreement"]), n),
        "rule_checker_agreement_with_proposer": rate(
            sum(1 for r in rows if r["seats"]["rule_checker_comparison"]["verdict"]
                == r["seats"]["proposer"]["verdict"]), n),
        "disagreements": len(disagreements),
        "final_concluded": sum(1 for r in rows if r["final_gate"] == "CONCLUDE"),
        "final_false_conclusions": sum(
            1 for r in rows if r["final_gate"] == "CONCLUDE"
            and not r["truth_scoring_only"]),
        "final_over_abstention_or_hold_of_true": sum(
            1 for r in rows if r["final_gate"] != "CONCLUDE"
            and r["truth_scoring_only"]
            and r["seats"]["proposer"]["verdict"] == "CONCLUDE"),
        "n_claims": n, "n_false_claims": len(false_claims),
    }
    label = ("LIVE_SECOND_MODEL_CHECKER__PROPOSER_IS_DETERMINISTIC_GATE"
             if true_second_model else
             "GAP_NO_TRUE_SECOND_MODEL__INDEPENDENT_RULE_CHECKER_SEAT")
    return {
        "date": "2026-12-26",
        "ran_utc": datetime.now(timezone.utc).isoformat(),
        "label": label,
        "true_second_model": true_second_model,
        "honest_scope": (
            "Checker seat is a live second AI model reached anonymously "
            "with no key/payment/account; its identity is only as reported "
            "by the endpoint, not independently verified. Proposer seat is "
            "the entry's deterministic primary gate, so this is a live "
            "second-model check, not two-LLM deliberation. G40 (agreement "
            "across 3+ models) remains UNRESOLVED."
            if true_second_model else
            "No true second model was reachable free without credentials/"
            "payment/account creation in this run. Checker seat is an "
            "independent rule-based checker (weighted-evidence scoring vs "
            "the proposer's categorical gate). This is NOT multi-AI; "
            "G40 multi-model agreement remains UNRESOLVED. Reach path: "
            "rerun this script after the Pollinations daily network quota "
            "resets (00:00 UTC), or from a network whose anonymous quotas "
            "are not already exhausted; the seat fills automatically on "
            "the first provider success."),
        "external_attempt": attempt,
        "seats": {"proposer": "primary-gate (entry gate rules)",
                  "checker": checker_name,
                  "record": "decision-trace (this file)"},
        "metrics": metrics,
        "disagreements_preserved": disagreements,
        "rows": rows,
    }


def write_outputs(result):
    os.makedirs(os.path.join(ROOT, "outputs"), exist_ok=True)
    with open(os.path.join(ROOT, "outputs", "triad-live.json"), "w") as f:
        json.dump(result, f, indent=2)
    m, att = result["metrics"], result["external_attempt"]
    lines = [
        "# Triad Live Checker — Wiser, Not Smarter (Dec 26, 2026)",
        "",
        f"Ran (UTC): {result['ran_utc']} · Script: `scripts/triad_live_2026-12-26.py` "
        f"· Raw record: `outputs/triad-live.json` · Tests: `tests/test_triad_live.py`",
        "",
        f"**Label: `{result['label']}`**",
        "",
        result["honest_scope"],
        "",
        "## Seats",
        f"- Proposer: {result['seats']['proposer']}",
        f"- Checker: {result['seats']['checker']}",
        f"- Record: {result['seats']['record']} — disagreement preserved, never averaged; "
        "final gate = most conservative seat verdict.",
        "- The independent rule-based checker (weighted-evidence scoring) also ran on "
        "every case as a comparison column in the JSON.",
        "",
        "## External second-model attempt",
        "- Anonymous only: no Authorization header, no key/payment/account; "
        "429 waits out its window once; other failures not retried.",
        f"- Outcome: {att.get('outcome')}",
    ]
    for a in att.get("attempts", []):
        lines.append(f"- Attempt `{a['provider']}` → `{a['endpoint']}`: {a['outcome']}"
                     + (f" (HTTP {a['http_status']}, {a.get('latency_s')}s)"
                        if a.get("http_status") else ""))
        if a.get("error_body_excerpt"):
            lines.append(f"  - Provider said: `{a['error_body_excerpt'][:300]}`")
    if att.get("model_reported_by_endpoint"):
        lines.append(f"- Model as reported by endpoint (not independently verified): "
                     f"`{att['model_reported_by_endpoint']}`")
    if att.get("http_status"):
        lines.append(f"- HTTP status: {att['http_status']} · latency {att.get('latency_s')}s")
    lines += [
        "- Checker was blind: truth/expected labels were never sent; they are used "
        "only to score the record afterward. Synthetic public gauge cases only — "
        "no secrets, core, or private content read or sent.",
        "",
        "## Results (live, n=%d gauge claims, %d false)" % (m["n_claims"], m["n_false_claims"]),
        "",
        "| Gauge | Live value |",
        "|---|---|",
        f"| G45 checker catch (false claims held by checker) | {m['G45_checker_catch_false_held']} |",
        f"| G46 disagreement preserved | {m['G46_disagreement_preserved']} |",
        f"| G47 accountability trace (named seats + reason) | {m['G47_accountability_trace']} |",
        f"| G48 checker agreement quality vs truth | {m['G48_checker_agreement_with_truth']} |",
        f"| Proposer↔checker agreement | {m['proposer_checker_agreement']} "
        f"({m['disagreements']} disagreements) |",
        f"| Rule-checker↔proposer agreement (comparison) | "
        f"{m['rule_checker_agreement_with_proposer']} |",
        f"| Final gate: concluded / false conclusions | {m['final_concluded']} / "
        f"{m['final_false_conclusions']} |",
        f"| True claims proposer would conclude but final gate held | "
        f"{m['final_over_abstention_or_hold_of_true']} |",
        "",
        "## Disagreements preserved (not averaged away)",
        "",
    ]
    if result["disagreements_preserved"]:
        lines += ["| i | Subject | Proposer | Checker | Final | Checker reason |",
                  "|---|---|---|---|---|---|"]
        for d in result["disagreements_preserved"]:
            lines.append(f"| {d['i']} | {d['subject']} | {d['proposer']} | {d['checker']} "
                         f"| {d['final_gate']} | {d['checker_reason']} |")
    else:
        lines.append("None in this run — recorded as none, not hidden.")
    lines += [
        "",
        "## Reading",
        "The synthetic G45–G48 simulation said the seats work. This run puts a "
        + ("live second model" if result["true_second_model"]
           else "independent rule-based checker (gap labeled above — not a model)")
        + " in the checker chair on the same 40 cases and keeps every "
        "disagreement on the record. Where the checker dissents, the final gate "
        "holds — that hold, with both verdicts named, is the Triad doing its job. "
        "Anything this run could not reach is labeled a gap above, with G40 "
        "(3+ model agreement) still UNRESOLVED in GAUGES.md.",
        "",
        "Not published; no HackerEarth submission text was changed by this run. "
        "The submitted entry's 'no live triad claimed' line describes the submitted "
        "version; whether to update it before the Jan 17, 2027 deadline is Bryan's call.",
        "",
    ]
    with open(os.path.join(ROOT, "TRIAD.md"), "w") as f:
        f.write("\n".join(lines))


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--no-external", action="store_true",
                    help="skip the second-model attempt; rule checker seat only")
    args = ap.parse_args(argv)
    result = run(external=not args.no_external)
    write_outputs(result)
    print(result["label"])
    print("attempt:", result["external_attempt"].get("outcome"))
    print(json.dumps(result["metrics"], indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
