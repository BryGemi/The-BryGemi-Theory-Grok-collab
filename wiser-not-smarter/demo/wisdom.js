// Wiser, Not Smarter — core wisdom gate (drink-only method, no private core)
// Written 2026-12-26 for ContextCon Theme 7. Works in browser and Node.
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
    else if(conf.length){ gate="VERIFY"; reason="Conflict on record: "+conf.map(m=>m.id+"="+m.value+" ("+m.label+")").join("; ")+". Resolve before concluding."; }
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
  const api={LABELS,classify,conflicts,engage,correct};
  if(typeof module!=="undefined") module.exports=api; else root.Wisdom=api;
})(typeof window!=="undefined"?window:globalThis);
