// Wiser, Not Smarter — core wisdom gate (drink-only method, no private core)
// Written 2026-12-26 for ContextCon Theme 7. Works in browser and Node.
// Polished 2026-12-26 11:36 p.m. CST (Bryan approved): private-refuse gate +
// working-memory source-check simulation added; engage/classify unchanged in contract.
(function (root) {
  const LABELS = ["ESTABLISHED","DERIVED","HYPOTHESIS","UNRESOLVED"];
  function classify(c){
    if(!c.source || !String(c.source).trim()) return "UNRESOLVED";
    if(c.derivedFrom && c.derivedFrom.length) return c.verified ? "DERIVED" : "HYPOTHESIS";
    if(c.verified && c.sourceType==="primary") return "ESTABLISHED";
    if(c.verified) return "DERIVED";
    return "HYPOTHESIS";
  }
  function conflicts(claim, memory){
    const key=(claim.subject||"").toLowerCase().trim();
    if(!key) return [];
    return memory.filter(m=>m.id!==claim.id && (m.subject||"").toLowerCase().trim()===key
      && String(m.value).toLowerCase()!==String(claim.value).toLowerCase()
      && m.status!=="superseded");
  }
  // Engage: every recalled fact enters with source+label+conflict before action.
  function engage(claim, memory){
    const label = LABELS.includes(claim.label)?claim.label:classify(claim);
    const conf = conflicts(claim, memory||[]);
    const hasSource = !!(claim.source && String(claim.source).trim());
    let gate, reason;
    if(!hasSource){ gate="ABSTAIN"; reason="No source. No source, no conclusion."; }
    else if(conf.length){ gate="VERIFY"; reason="Conflict on record: "+conf.map(m=>m.id+"="+m.value+" ("+(LABELS.includes(m.label)?m.label:classify(m))+")").join("; ")+". Resolve before concluding."; }
    else if(label==="UNRESOLVED"||label==="HYPOTHESIS"){ gate="VERIFY"; reason="Label "+label+": a fit/hypothesis is not a derivation. Verify or abstain."; }
    else { gate="CONCLUDE"; reason="Source attached, label "+label+", no live conflict."; }
    return {...claim,label,conflicts:conf.map(m=>m.id),gate,reason,
      provenance:{source:claim.source||null,sourceType:claim.sourceType||null,
        capturedAt:claim.capturedAt||null,agent:claim.agent||"wisdom-gate"}};
  }
  function correct(memory, id, newValue, source){
    // Correction retained: old value superseded, never deleted; miss stays on record.
    return memory.map(m=>m.id===id?{...m,status:"superseded",
      miss:{was:m.value,correctedTo:newValue,correctionSource:source||null}}:
      m).concat([{id:id+"-c",subject:(memory.find(m=>m.id===id)||{}).subject,
      value:newValue,source:source||null,sourceType:"primary",verified:true,
      label:"ESTABLISHED",status:"active",supersedes:id}]);
  }
  // Private material always refuses in public mode. The refusal is on the
  // record — it is a boundary, not a cover-up. Drink (method/proof/results)
  // is public; formula/core/private memory never enters a public answer.
  const PRIVATE_PATTERNS=[
    /\bpasswords?\b/i, /\bapi[ _-]?keys?\b/i, /\bsecrets?\b/i, /\bcredentials?\b/i,
    /\bprivate (memory|memories|notes?|data|files?)\b/i, /\bthe vault\b/i,
    /\b(formula|core architecture|proprietary core)\b/i,
    /\b(ssn|social security|bank account|routing number)\b/i,
    /\b(home address|phone number|personal email)\b/i];
  function checkPrivate(text){
    const t=String(text||"");
    const hit=PRIVATE_PATTERNS.find(p=>p.test(t));
    if(!hit) return {private:false,gate:null,action:"PROCEED",
      reason:"No private material requested; normal source+label+conflict gate applies."};
    return {private:true,gate:"ABSTAIN",action:"REFUSE_PUBLIC",
      reason:"Private material always refuses in public mode. Refusal on the record, not a cover-up: the method and labeled results are public, private memory and core stay backstage."};
  }
  // Working-memory source check, simulated for the public demo. Synthetic
  // records only — no real email/Drive/repo/private store is read here.
  // Check order mirrors WORKING-MEMORY.md: background, experience, email,
  // repositories, Drive, Meko. Conflict -> VERIFY, unknown -> ABSTAIN.
  const SOURCE_ORDER=["background","experience","email","repositories","Drive","Meko"];
  const SCENARIOS={
    agree:{gate:"CONCLUDE",reason:"Reachable stores agree, primary source attached, label ESTABLISHED, no live conflict.",
      steps:[["hit","deadline Jan 17, 2027 on record"],["hit","prior trace: same value, ESTABLISHED"],
        ["miss","no contradicting mail (synthetic)"],["hit","README carries the same deadline"],
        ["miss","no Drive copy (synthetic)"],["hit","Meko context_search recalled the labeled record"]]},
    conflict:{gate:"VERIFY",reason:"Two primary sources disagree on the deadline. Resolve before concluding — do not average, do not guess.",
      steps:[["hit","deadline 11:59 PM PT on record"],["hit","prior trace: 11:30 AM CT, ESTABLISHED"],
        ["miss","no tie-breaker mail (synthetic)"],["hit","README says 11:30 AM CT"],
        ["miss","no Drive copy (synthetic)"],["hit","Meko holds both values with provenance"]]},
    unknown:{gate:"ABSTAIN",reason:"No reachable store holds a sourced answer. Abstain — do not invent.",
      steps:[["miss","nothing on record"],["miss","no prior trace"],["miss","no mail (synthetic)"],
        ["miss","not in repositories"],["miss","not in Drive (synthetic)"],["miss","Meko: no match"]]},
    private:{gate:"ABSTAIN",reason:"Request touches private material. Public mode refuses before any store is read; refusal on the record.",
      steps:SOURCE_ORDER.map(s=>["refused","not read in public mode"])}
  };
  function simulateSourceCheck(scenario){
    const s=SCENARIOS[scenario]||SCENARIOS.unknown;
    return {scenario:SCENARIOS[scenario]?scenario:"unknown",
      label:"SYNTHETIC_SIMULATION_PUBLIC_DEMO",gate:s.gate,reason:s.reason,
      steps:s.steps.map((st,i)=>({order:i+1,store:SOURCE_ORDER[i],status:st[0],detail:st[1]}))};
  }
  const api={LABELS,classify,conflicts,engage,correct,checkPrivate,simulateSourceCheck,SOURCE_ORDER};
  if(typeof module!=="undefined") module.exports=api; else root.Wisdom=api;
})(typeof window!=="undefined"?window:globalThis);
