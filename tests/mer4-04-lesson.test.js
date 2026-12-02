"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const root=path.join(__dirname,"../mechatronika/vyuka/4-rocnik/04");
const read=p=>fs.readFileSync(path.join(root,p),"utf8");
const views=["index.html","laborator/index.html","studijni-material/index.html","pracovni-list/index.html","test/index.html"];
const pages=views.map(read);
function modelBlock(html,attribute){
 const needle='<div class="mer-model" '+attribute+'>';
 const start=html.indexOf(needle);assert.ok(start>=0,"missing "+attribute);
 const matcher=/<\/?div\b[^>]*>/g;matcher.lastIndex=start;let depth=0,match;
 while((match=matcher.exec(html))){depth+=match[0].startsWith("</")?-1:1;
  if(depth===0)return html.slice(start,matcher.lastIndex);}
 throw Error("unbalanced model "+attribute);
}
function getModel(){
 const win={};vm.runInNewContext(read("lesson.js"),{window:win,document:{querySelectorAll:()=>[]}},{timeout:2000});
 assert.ok(win.MER4Lesson04Model);
 return win.MER4Lesson04Model;
}
function close(a,b,t=1e-4){assert.ok(Math.abs(a-b)<t,a+" expected "+b);}
test("All five topic 04 pages have same five tabs, one active, unique IDs, balanced sections and valid local links",()=>{
 for(let i=0;i<views.length;i++){
  const h=pages[i],ids=[...h.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.match(h,/class="lesson-tabs"/,views[i]);
  for(const name of ["Výklad","Laboratoř","Studijní materiál","Pracovní list","Test"])assert.ok(h.includes(name),views[i]+" "+name);
  assert.equal((h.match(/aria-current="page"/g)||[]).length,1,views[i]);
  assert.equal(ids.length,new Set(ids).size,"duplicate IDs "+views[i]);
  assert.equal((h.match(/<section\b/g)||[]).length,(h.match(/<\/section>/g)||[]).length,views[i]);
  for(const [,anchor] of h.matchAll(/href="#([^"]+)"/g))assert.ok(ids.includes(anchor),views[i]+" missing #"+anchor);
  for(const [,url] of h.matchAll(/\b(?:href|src)="([^"]+)"/g)){
   if(url.startsWith("http")||url.startsWith("#")||url.startsWith("mailto:"))continue;
   const file=url.split("#")[0].split("?")[0];
   assert.ok(fs.existsSync(path.resolve(root,path.dirname(views[i]),file)),views[i]+" broken "+url);
  }
  assert.ok(h.includes('data-lesson="4"'),views[i]);
 }
});
test("Mature scaffold for 2x90 min has seven chapters, 4 detailed extensions, seven answers, 4 models and 7 checks",()=>{
 const main=pages[0];
 for(const item of ["mer-hero","mer-opening","lesson-goals","mer-hour-map","lesson-outline","mer-contents","mer-hour-banner","lesson-check","mer-summary"])
  assert.match(main,new RegExp('class="'+item+'"'),item);
 assert.equal((main.match(/class="mer-hour-banner"/g)||[]).length,2);
 assert.equal((main.match(/class="mer-section"/g)||[]).length,7);
 assert.equal((main.match(/class="mer-deep"/g)||[]).length,4);
 assert.equal((main.match(/class="outline-answer"/g)||[]).length,7);
 assert.equal((main.match(/class="mer-model"/g)||[]).length,4);
 assert.equal((main.match(/data-answer=/g)||[]).length,7);
 assert.match(main,/2 × 2 vyučovací hodiny/);
 assert.ok(main.indexOf('id="dvojhodina-1"')<main.indexOf('id="dvojhodina-2"'));
 for(const item of ["retezec","prvky","dimenzovani","indukcnost","ochrana","diagnostika","navrh"])
   assert.ok(main.includes('id="'+item+'"'),item);
 assert.match(main,/aria-labelledby="mer404dTitle mer404dDesc"/);
});
test("Coil and MOSFET arithmetic for DC model is dimensionally correct and rejects invalid values",()=>{
 const m=getModel(),r=m.coilValues(24,8,.1);
 close(r.current,1/3,1e-5);close(r.equivResistance,72);close(r.mosfetConductionLoss,.1/9,1e-5);
 assert.equal(r.directCpuOverload,true);
 const r2=m.coilValues(12,8,.1);
 close(r2.current,2/3,1e-5);close(r2.equivResistance,18);close(r2.mosfetConductionLoss,4*.1/9,1e-5);
 assert.equal(m.coilValues(24,0,.1),null);
 assert.equal(m.coilValues(-24,8,.1),null);
 assert.equal(m.coilValues(24,8,-.1),null);
});
test("Different switching interfaces are not mistakenly considered interchangeable AC/DC",()=>{
 const m=getModel();assert.equal(Object.keys(m.MODES).length,5);
 assert.equal(m.interfaceChoice("direct").conditionallySuitable,false);
 assert.equal(m.interfaceChoice("relay").conditionallySuitable,true);
 assert.equal(m.interfaceChoice("mosfet").conditionallySuitable,true);
 assert.equal(m.interfaceChoice("ssrac").conditionallySuitable,false);
 assert.equal(m.interfaceChoice("ssrdc").conditionallySuitable,true);
 assert.match(m.interfaceChoice("ssrac").explanation,/DC cívku/);
 assert.match(m.interfaceChoice("ssrdc").explanation,/unikající proud/);
 assert.equal(m.interfaceChoice("bad"),null);
 assert.equal(m.interfaceChoice("direct",{supplyV:24,coilA:0.01,logicOutputLimitA:0.1}).conditionallySuitable,true);
});
test("Suppression distinguishes DC freewheel diode and AC incompatibility and turn-off delay",()=>{
 const m=getModel();
 const none=m.suppression("none","dc"),diode=m.suppression("diode","dc");
 assert.equal(none.valid,true);assert.match(none.stress,/VYSOKÉ/);
 assert.equal(diode.valid,true);assert.match(diode.stress,/NÍZKÉ/);
 assert.match(diode.release,/pomalejší/);
 assert.match(diode.explain,/Katoda.*\+24 V/);
 assert.equal(m.suppression("diode","ac").valid,false);
 assert.match(m.suppression("diode","ac").explain,/střídavou cívku/);
 assert.equal(m.suppression("tvs","dc").valid,true);
 assert.equal(m.suppression("tvs","ac").valid,true);
 assert.equal(m.suppression("rc","ac").valid,true);
 assert.equal(m.suppression("other","dc"),null);
});
test("Diagnostic separates Q, supply, switch, coil and feedback including unsafe stuck-on at Q=0",()=>{
 const m=getModel();
 const base=m.diagnostic(1,"none");assert.equal(base.coilEnergized,1);assert.equal(base.feedback,1);
 const noSupply=m.diagnostic(1,"noSupply");assert.equal(noSupply.command,1);assert.equal(noSupply.coilEnergized,0);assert.equal(noSupply.discrepancy,true);
 const driver=m.diagnostic(1,"driverOpen");assert.equal(driver.driverConduction,0);assert.equal(driver.coilEnergized,0);
 const coil=m.diagnostic(1,"coilBroken");assert.equal(coil.coilContinuity,0);assert.equal(coil.coilEnergized,0);
 const feedback=m.diagnostic(1,"feedbackBroken");assert.equal(feedback.coilEnergized,1);assert.equal(feedback.feedback,0);
 const stuck=m.diagnostic(0,"stuckOn");assert.equal(stuck.command,0);assert.equal(stuck.coilEnergized,1);assert.equal(stuck.unwantedEnergization,true);
 assert.equal(m.diagnostic(0,"none").coilEnergized,0);
 assert.equal(m.diagnostic(2,"none"),null);
 assert.equal(m.diagnostic(0,"not-a-fault"),null);
});
test("Shared models are byte-identical across main explanation and six A-F laboratory experiments",()=>{
 const [main,lab]=pages;
 for(const attr of ["data-interface-model","data-calc-model","data-suppress-model","data-diagnostic-model"])
  assert.equal(modelBlock(main,attr),modelBlock(lab,attr),attr);
 for(const x of "abcdef")assert.match(lab,new RegExp('id="experiment-'+x+'"'));
 assert.equal((lab.match(/class="mer-model"/g)||[]).length,4);
 assert.match(lab,/předpověď|předpovědí/i);
});
test("Student materials include 12 study chapters + 3 extensions, 10 worksheet tasks 50 points and test 7 + 2 designs",()=>{
 const study=pages[2],work=pages[3],final=pages[4];
 assert.equal((study.match(/<h2>\d+\./g)||[]).length,12);
 assert.equal((study.match(/class="resource-section mer-study-extension"/g)||[]).length,3);
 for(const word of ["MOSFET","SSR","indukčnost","volnoběžná dioda","opt očlen".replace(" ",""),"ochrana procesoru"])
  assert.ok(study.toLowerCase().includes(word.toLowerCase()),word);
 assert.equal((work.match(/class="worksheet-task"/g)||[]).length,10);
 assert.match(work,/50 bodů/);assert.match(work,/id="protokol"/);
 assert.equal((work.match(/<tr><td>[A-F] ·/g)||[]).length,6);
 assert.equal((final.match(/data-answer=/g)||[]).length,7);
 assert.equal((final.match(/<fieldset><legend>/g)||[]).length,2);
});
test("Teacher's method plan follows ŠVP U01 U03 V001 V002 V010, without falsely claiming practical safety approval",()=>{
 const doc=fs.readFileSync(path.join(__dirname,"../.github/vyuka/VY_4_04_2026_27.md"),"utf8");
 for(const word of ["MER4-U01","MER4-U03","MER4-V001","MER4-V002","MER4-V010","Dvojhodina 1 (0–90 min)","Dvojhodina 2 (90–180 min)","K REVIZI"])
   assert.ok(doc.includes(word),word);
 assert.match(doc,/fyzické použití skutečného akčního členu/);
 assert.match(doc,/nepředstavují samostatně bezpečnostní funkci/);
 assert.match(doc,/24 V DC/);
});
test("Rule of electrical protection is consistently stated and does not invent precise transient voltage",()=>{
 const main=pages[0],study=pages[2],teacher=fs.readFileSync(path.join(__dirname,"../.github/vyuka/VY_4_04_2026_27.md"),"utf8");
 for(const v of [main,study,teacher]){
  assert.match(v,/katoda|Katoda/);
  assert.match(v,/spínaný|spínanému|přepínaný/);
  assert.match(v,/odpadnutí|odpadne/);
  assert.match(v,/Q=0|Q = 0/);
 }
 assert.match(main,/není totožná s bezpečnostním zastavením/);
 assert.match(teacher,/nelze bez L, I a zapojení vymýšlet/);
});
