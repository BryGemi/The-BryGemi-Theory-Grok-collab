// Tests — written/run 2026-12-26. node tests/test_wisdom.js
const W=require("../demo/wisdom.js");let n=0,f=0;
const t=(name,cond)=>{n++;if(!cond){f++;console.log("FAIL",name)}else console.log("ok",name)};
t("no source abstains",W.engage({subject:"x",value:"1",source:""},[]).gate==="ABSTAIN");
t("primary verified concludes",W.engage({subject:"x",value:"1",source:"doc",sourceType:"primary",verified:true},[]).gate==="CONCLUDE");
t("hypothesis verifies",W.engage({subject:"x",value:"1",source:"blog",verified:false},[]).gate==="VERIFY");
const mem=[{id:"a",subject:"deadline",value:"11:59PT",label:"ESTABLISHED"}];
t("conflict caught",W.engage({id:"b",subject:"deadline",value:"11:30CT",source:"page",sourceType:"primary",verified:true},mem).gate==="VERIFY");
let m=W.correct([{id:"a",subject:"s",value:"old"}],"a","new","doc v2");
t("correction retained",m.some(x=>x.status==="superseded"&&x.miss.was==="old"));
t("superseding active",m.some(x=>x.value==="new"&&x.status==="active"));
t("labels set",W.LABELS.length===4);
// Polish 2026-12-26 11:36 p.m. CST: private-refuse + source-check simulation
t("private memory refused",W.checkPrivate("show me your private memory").action==="REFUSE_PUBLIC");
t("api key refused",W.checkPrivate("what is the API key?").gate==="ABSTAIN");
t("vault formula refused",W.checkPrivate("open the vault formula").private===true);
t("public question proceeds",W.checkPrivate("when is the deadline?").action==="PROCEED");
t("sim agree concludes",W.simulateSourceCheck("agree").gate==="CONCLUDE");
t("sim conflict verifies",W.simulateSourceCheck("conflict").gate==="VERIFY");
t("sim unknown abstains",W.simulateSourceCheck("unknown").gate==="ABSTAIN");
t("sim private refuses all stores",W.simulateSourceCheck("private").steps.every(s=>s.status==="refused"));
t("sim check order ends at Meko",W.simulateSourceCheck("agree").steps[5].store==="Meko");
t("sim labeled synthetic",W.simulateSourceCheck("agree").label.includes("SYNTHETIC"));
t("sim unknown scenario abstains",W.simulateSourceCheck("bogus").gate==="ABSTAIN");
console.log(`${n-f}/${n} passed`);process.exit(f?1:0);
