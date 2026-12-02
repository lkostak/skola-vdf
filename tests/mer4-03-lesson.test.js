"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const root=path.join(__dirname,"../mechatronika/vyuka/4-rocnik/03");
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
 assert.ok(win.MER4Lesson03Model);
 return win.MER4Lesson03Model;
}
function close(a,b,t=1e-4){assert.ok(Math.abs(a-b)<t,a+" expected "+b);}
test("All five MER4-03 views have consistent nav, unique IDs, balanced sections and links to real files",()=>{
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
  assert.ok(h.includes('data-lesson="3"'),views[i]);
 }
});
test("Mature structural teaching scaffold and 2 double lessons, 7 chapters, 4 extended explanations and 4 interactive models",()=>{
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
 for(const item of ["co-je","retezec","kalibrace","prepocty","iolink","praxe","volba"])
  assert.ok(main.includes('id="'+item+'"'),item);
 assert.match(main,/aria-labelledby="mer403dTitle mer403dDesc"/);
});
test("Raw sensor and two-point correction with offset and gain, invalid references, third point",()=>{
 const m=getModel();
 close(m.rawPressure(0),0.3);close(m.rawPressure(5),5.5);close(m.rawPressure(10),10.7);
 assert.equal(m.rawPressure(-.1),null);assert.equal(m.rawPressure(10.1),null);
 close(m.calibrated(5,0,10).corrected,5.5);
 close(m.calibrated(5,.3,10.7).corrected,5);
 close(m.calibrated(0,.3,10.7).corrected,0);
 close(m.calibrated(10,.3,10.7).corrected,10);
 assert.equal(m.applyTwoPoint(5,10,0),null);
 assert.equal(m.applyTwoPoint(5,1,1),null);
 assert.equal(m.calibrated(5,1,1),null);
});
test("Analog scaling correctly handles 4-20 mA, wrong PLC range and overrange without invented valid value",()=>{
 const m=getModel();
 close(m.toCurrent(0),4);close(m.toCurrent(5),12);close(m.toCurrent(8),16.8);close(m.toCurrent(10),20);
 close(m.fromCurrent(16.8,0,10),8);close(m.fromCurrent(16.8,0,16),12.8);
 close(m.scaleScenario(8,10,16).error,4.8);close(m.scaleScenario(8,10,10).error,0);
 assert.equal(m.toCurrent(-.1),null);assert.equal(m.toCurrent(12,0,10),null);
 assert.equal(m.fromCurrent(3.9),null);assert.equal(m.fromCurrent(20.1),null);
 assert.equal(m.scaleScenario(12,10,16).valid,false);
 assert.equal(m.scaleScenario(12,10,16).plc,null);
 close(m.scaleScenario(12,16,16).plc,12);
});
test("Valid hysteresis mathematical boundary conditions and invalid parameters",()=>{
 const m=getModel();let state=0;
 for(const [p,expected] of [[0,0],[5.5,0],[6,1],[5.5,1],[5,0]]){
   state=m.switchState(state,p,6,5);assert.equal(state,expected,p);
 }
 assert.equal(m.switchState(1,5.2,6,5),1);
 assert.equal(m.switchState(0,5.9,6,5),0);
 assert.equal(m.switchState(2,5,6,5),null);
 assert.equal(m.switchState(0,5,5,6),null);
});
test("Diagnostic model distinguishes physical drift, lost communication, outside range and configuration",()=>{
 const m=getModel();
 const a=m.diagnose("analog","ok",7);close(a.current,15.2);assert.equal(a.process,null);
 const ok=m.diagnose("iolink","ok",7);close(ok.process,7);assert.equal(ok.status,"DEVICE OK");
 const drift=m.diagnose("iolink","drift",7);close(drift.process,7.7);assert.equal(drift.status,"DEVICE OK");
 assert.match(drift.note,/není důkaz přesnosti/);
 const wire=m.diagnose("iolink","wire",7);assert.equal(wire.valid,false);assert.equal(wire.status,"Port OFFLINE");
 const analogWire=m.diagnose("analog","wire",7);assert.equal(analogWire.current,null);
 assert.equal(m.diagnose("iolink","overrange",7).valid,false);
 assert.equal(m.diagnose("iolink","config",7).status,"CHYBA PARAMETRU");
 assert.equal(m.diagnose("analog","config",7).valid,true);
 assert.equal(m.diagnose("other","ok",7),null);
});
test("All six selection cases require explicit sensor principle plus interface",()=>{
 const m=getModel(),expected=Object.keys(m.CASES);assert.equal(expected.length,6);
 for(const id of expected){
  const item=m.CASES[id],correct=m.choose(id,item.sensor,item.interface);
  assert.equal(correct.ok,true,id);
  const wrongSensor=item.sensor==="pressure"?"current":"pressure";
  const wrongInterface=item.interface==="analog"?"pulse":"analog";
  assert.equal(m.choose(id,wrongSensor,item.interface).ok,false);
  assert.equal(m.choose(id,item.sensor,wrongInterface).ok,false);
 }
 assert.equal(m.choose("nothing","pressure","analog"),null);
 assert.equal(m.choose("linePressure","pressure","bad"),null);
});
test("Lab A-F contains the exact same four live interactive models as theory",()=>{
 const [main,lab]=pages;
 for(const attr of ["data-cal-model","data-scale-model","data-diagnostic-model","data-select-model"])
  assert.equal(modelBlock(main,attr),modelBlock(lab,attr),attr);
 for(const x of "abcdef")assert.match(lab,new RegExp('id="experiment-'+x+'"'));
 assert.equal((lab.match(/class="mer-model"/g)||[]).length,4);
 assert.match(lab,/předpovědí|předpověď/i);
 assert.match(lab,/skutečným inteligentním snímačem/);
 assert.match(lab,/praktické ověření V014 neproběhlo|prakticky ověřený/);
});
test("Study has 12 chapters and 3 extensions, 10 worksheet tasks total 50 points, test 7 questions and 2 own designs",()=>{
 const study=pages[2],work=pages[3],final=pages[4];
 assert.equal((study.match(/<h2>\d+\./g)||[]).length,12);
 assert.equal((study.match(/class="resource-section mer-study-extension"/g)||[]).length,3);
 for(const x of ["IODD","kalibrace","justování","dvoubodová","12,8 bar","4–20 mA","IO-Link"])
  assert.ok(study.toLowerCase().includes(x.toLowerCase()),x);
 assert.equal((work.match(/class="worksheet-task"/g)||[]).length,10);
 assert.match(work,/50 bodů/);assert.match(work,/id="protokol"/);
 assert.equal((work.match(/<tr><td>[A-F] ·/g)||[]).length,6);
 assert.equal((final.match(/data-answer=/g)||[]).length,7);
 assert.equal((final.match(/<fieldset><legend>/g)||[]).length,2);
});
test("Teacher's method plan matches ŠVP U04 V013 V014 and explicitly requires real hardware for V014",()=>{
 const doc=fs.readFileSync(path.join(__dirname,"../.github/vyuka/VY_4_03_2026_27.md"),"utf8");
 for(const word of ["MER4-U04","MER4-V013","MER4-V014","Dvojhodina 1 (0–90 min)","Dvojhodina 2 (90–180 min)","K REVIZI","IO-Link","IODD"]){
  assert.ok(doc.includes(word),word);
 }
 assert.match(doc,/V014 zůstává neověřený|prakticky neověřený/);
 assert.match(doc,/fyzický praktický výkon/);
});
