#!/usr/bin/env python3
"""Tests for self-gauge loop — written/run 2026-12-26. python3 tests/test_self_gauge.py"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(__file__),"..","scripts"))
from self_gauge import propose, validate, promote, DEMO
n=f=0
def t(name,cond):
    global n,f; n+=1
    print(("ok " if cond else "FAIL ")+name); f+= 0 if cond else 1
good, vibes = DEMO
v=validate(good)
t("researched gauge validates", v["passed"])
t("validated stays non-canonical", v["canonical"] is False)
t("no self-certify without Bryan lock", promote(good,v)["promoted"] is False)
t("Bryan lock promotes validated", promote(good,v,bryan_lock="test")["promoted"] is True)
vv=validate(vibes)
t("vibes gauge rejected", not vv["passed"])
t("rejected cannot promote even with lock", promote(vibes,vv,bryan_lock="test")["promoted"] is False)
t("proposal starts HYPOTHESIS", good["label"]=="HYPOTHESIS")
print(f"{n-f}/{n} passed"); sys.exit(1 if f else 0)
