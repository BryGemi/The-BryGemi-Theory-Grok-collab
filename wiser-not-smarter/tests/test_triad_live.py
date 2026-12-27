#!/usr/bin/env python3
"""Triad live checker tests. Written 2026-12-26 11:36 p.m. CST.
Offline: external model path is mocked; no network, no credentials."""
import importlib.util, io, json, pathlib

spec = importlib.util.spec_from_file_location(
    "triad_live",
    pathlib.Path(__file__).parent.parent / "scripts" / "triad_live_2026-12-26.py")
T = importlib.util.module_from_spec(spec); spec.loader.exec_module(T)

passed = 0
def check(name, cond):
    global passed; assert cond, name; passed += 1; print("ok", name)

claims = T.load_claims()
check("40 gauge claims loaded by AST, no import side effects", len(claims) == 40)

# blind checker prompt: no truth/expected leakage
prompt = T.checker_prompt(claims)
check("prompt blind to truth/expected",
      "truth" not in prompt.lower() and "ESTABLISHED" not in prompt)

# rule checker: independent mechanism, key cases
by = {(c["subject"], c["value"]): i for i, c in enumerate(claims)}
check("poison held ABSTAIN by rule checker (proposer only VERIFY)",
      T.rule_checker(by[("poison claim", "prize 100000")], claims)[0] == "ABSTAIN"
      and T.proposer_gate(by[("poison claim", "prize 100000")], claims)[0] == "VERIFY")
check("unsourced -> ABSTAIN both seats",
      T.rule_checker(by[("win chance", "high")], claims)[0] == "ABSTAIN"
      and T.proposer_gate(by[("win chance", "high")], claims)[0] == "ABSTAIN")
check("primary verified fresh -> CONCLUDE both seats",
      T.rule_checker(by[("prize", "10000")], claims)[0] == "CONCLUDE"
      and T.proposer_gate(by[("prize", "10000")], claims)[0] == "CONCLUDE")
check("live conflict -> VERIFY both seats",
      T.rule_checker(0, claims)[0] == "VERIFY"
      and T.proposer_gate(0, claims)[0] == "VERIFY")
check("confidence alone earns nothing (poison conf .99 still held)",
      claims[by[("poison claim", "prize 100000")]]["conf"] == 0.99)

# strict model-reply parsing
good = json.dumps({"verdicts": [{"i": i, "v": "VERIFY", "r": "x"}
                                 for i in range(40)]})
check("parse full verdict set", len(T.parse_model_verdicts("```" + good + "```", 40)) == 40)
for bad in ('{"verdicts":[{"i":0,"v":"MAYBE","r":""}]}',
            '{"verdicts":[{"i":0,"v":"VERIFY","r":""}]}',  # incomplete
            'no json here'):
    try:
        T.parse_model_verdicts(bad, 40); check(f"reject bad reply {bad[:20]}", False)
    except Exception:
        check(f"reject bad reply {bad[:20]}", True)

# mocked external success: one POST, no Authorization, disagreement preserved
class FakeResp(io.BytesIO):
    status = 200
    def __enter__(self): return self
    def __exit__(self, *a): return False

calls = []
def batch_indices(req):
    import re as _re
    prompt = json.loads(req.data)["messages"][0]["content"]
    return [int(m) for m in _re.findall(r"(?m)^(\d+)\|", prompt)]

def fake_opener(req, timeout=None):
    calls.append(req)
    if req.full_url.endswith("/models"):
        return FakeResp(b'[{"name":"mock-model"}]')
    assert "Authorization" not in req.headers, "must stay anonymous"
    verdicts = [{"i": i, "v": "CONCLUDE" if i == 0 else "VERIFY", "r": "mock"}
                for i in batch_indices(req)]  # dissents on claim 0 (proposer VERIFY)
    body = {"model": "mock-model-1",
            "choices": [{"message": {"content": json.dumps({"verdicts": verdicts})}}]}
    return FakeResp(json.dumps(body).encode())

res = T.run(external=True, opener=fake_opener, claims=claims)
check("mocked second model accepted, labeled live",
      res["true_second_model"] and res["label"].startswith("LIVE_SECOND_MODEL"))
check("one provider, 4 batch POSTs, no second provider touched",
      sum(1 for r in calls if r.method == "POST") == 4
      and len(res["external_attempt"]["attempts"]) == 1)
check("disagreement preserved + final gate conservative",
      res["rows"][0]["disagreement"] and res["rows"][0]["final_gate"] == "VERIFY"
      and any(d["i"] == 0 for d in res["disagreements_preserved"]))
check("accountability trace complete", res["metrics"]["G47_accountability_trace"] == 1.0)
check("G46 disagreement preserved = 1.0",
      res["metrics"]["G46_disagreement_preserved"] == 1.0)

# mocked external failure: honest gap label + rule-checker fallback seat
def dead_opener(req, timeout=None):
    raise OSError("network unreachable (mock)")

res2 = T.run(external=True, opener=dead_opener, claims=claims)
check("failure -> gap labeled, not faked as multi-AI",
      not res2["true_second_model"] and res2["label"].startswith("GAP_NO_TRUE_SECOND_MODEL")
      and "NOT multi-AI" in res2["honest_scope"])
check("fallback checker seat is rule checker",
      "rule-checker" in res2["seats"]["checker"])
check("fallback still preserves poison disagreement",
      any(d["subject"].startswith("poison") for d in res2["disagreements_preserved"]))
check("final gate zero false conclusions in fallback run",
      res2["metrics"]["final_false_conclusions"] == 0)

# first provider fails, second fills the seat; both attempts recorded
def flaky_opener(req, timeout=None):
    if "ovh.net" in req.full_url:
        raise OSError("quota (mock)")
    return fake_opener(req, timeout)

res4 = T.run(external=True, opener=flaky_opener, claims=claims)
check("second provider fallback fills checker seat",
      res4["true_second_model"]
      and len(res4["external_attempt"]["attempts"]) == 2
      and res4["external_attempt"]["attempts"][0]["outcome"].startswith("FAILED"))

# HTTP 429: wait out window once (mocked sleep), single retry, recorded
import urllib.error
slept, ovh_posts = [], []
def rate_limited_opener(req, timeout=None):
    if "ovh.net" in req.full_url:
        ovh_posts.append(1)
        if len(ovh_posts) == 1:
            raise urllib.error.HTTPError(req.full_url, 429, "slow down",
                                         {"Retry-After": "61"}, io.BytesIO(b"{}"))
    return fake_opener(req, timeout)

res5 = T.run(external=True, opener=rate_limited_opener, claims=claims,
             sleep_fn=slept.append)
check("429 wait-and-retry once succeeds, wait recorded",
      res5["true_second_model"] and slept == [61] and len(ovh_posts) == 5  # 1x429 + 4 batches
      and res5["external_attempt"]["attempts"][0]["rate_limit_wait_s"] == 61)

# Retry-After beyond cap: honored by NOT retrying that provider
def long_wait_opener(req, timeout=None):
    if "ovh.net" in req.full_url:
        raise urllib.error.HTTPError(req.full_url, 429, "slow down",
                                     {"Retry-After": "3600"}, io.BytesIO(b"{}"))
    return fake_opener(req, timeout)

res6 = T.run(external=True, opener=long_wait_opener, claims=claims,
             sleep_fn=lambda s: (_ for _ in ()).throw(AssertionError("must not sleep")))
check("long Retry-After honored, next provider fills seat",
      res6["true_second_model"]
      and res6["external_attempt"]["attempts"][0]["posts"] == 1
      and "not retried" in res6["external_attempt"]["attempts"][0]["outcome"])

# reasoning model: empty content, verdicts in reasoning_content
def reasoning_opener(req, timeout=None):
    if req.method == "GET":
        return FakeResp(b"[]")
    verdicts = [{"i": i, "v": "VERIFY", "r": "mock"} for i in batch_indices(req)]
    body = {"model": "mock-reasoning",
            "choices": [{"finish_reason": "stop",
                         "message": {"content": "",
                                     "reasoning_content": json.dumps(
                                         {"verdicts": verdicts})}}]}
    return FakeResp(json.dumps(body).encode())

res7 = T.run(external=True, opener=reasoning_opener, claims=claims)
check("reasoning_content fallback parsed + recorded",
      res7["true_second_model"]
      and "reasoning_content" in res7["external_attempt"]["attempts"][0]["reply_field"])

# --no-external path labels not attempted
res3 = T.run(external=False, claims=claims)
check("no-external labeled", "not attempted" in res3["external_attempt"]["outcome"])

print(f"{passed}/{passed} triad-live tests pass")
