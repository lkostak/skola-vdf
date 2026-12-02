"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const root=path.join(__dirname,"../mechatronika/vyuka/4-rocnik/06");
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
 assert.ok(win.MER4Lesson06Model);
 return win.MER4Lesson06Model;
}
function close(a,b,t=1e-4){assert.ok(Math.abs(a-b)<t,a+" expected "+b);}
test("Five MER4-06 pages have same five links, active tab, unique IDs, balanced sections and valid local references",()=>{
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
  assert.ok(h.includes('data-lesson="6"'),views[i]);
 }
});
test("Mature structural scaffold: two 90-min arcs, seven chapters, 4 extensions, seven answers, 4 models and 7 checks",()=>{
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
 for(const item of ["architektura","periferie","rodiny","vyber","casovani","vyvoj","bezpecnost"])
  assert.ok(main.includes('id="'+item+'"'),item);
 assert.match(main,/aria-labelledby="mer406dTitle mer406dDesc"/);
});
test("Architecture model distinguishes ADC GPIO PWM and watchdog as separate paths",()=>{
 const m=getModel();assert.equal(Object.keys(m.PATHS).length,4);
 assert.match(m.signalPath("digital").path.join(" "),/GPIO/);
 assert.match(m.signalPath("analog").path.join(" "),/ADC/);
 assert.match(m.signalPath("pwm").path.join(" "),/PWM/);
 assert.match(m.signalPath("watchdog").path.join(" "),/Watchdog/);
 assert.equal(m.signalPath("unknown"),null);
 assert.match(m.signalPath("analog").explanation,/24 V/);
});
test("Fictional 3 MCU profiles and 4 scenarios are not real datasheets and satisfy strict hard constraints",()=>{
 const m=getModel();assert.equal(Object.keys(m.PROFILES).length,3);assert.equal(Object.keys(m.PROJECTS).length,4);
 const p8=m.assess("p8","sorter"),p32=m.assess("p32","sorter"),net=m.assess("pnet","sorter");
 assert.equal(p8.requiredPins,12);assert.equal(p8.pass,false);
 close(p8.estimatedMs,9.5);assert.equal(p8.checks.find(c=>c.label==="PWM kanály").ok,false);
 assert.equal(p32.pass,true);close(p32.estimatedMs,7);close(p32.maxWorkMs,8);
 assert.equal(net.pass,false);close(net.estimatedMs,8.5);
 assert.equal(net.checks.find(c=>c.label.includes("rezervy")).ok,false);
 assert.equal(m.assess("p8","minimal").pass,true);
 assert.equal(m.assess("pnet","wireless").pass,true);
 assert.equal(m.assess("p32","wireless").pass,false);
 assert.equal(m.assess("bad","sorter"),null);
 assert.match(p32.note,/fiktivní/);
});
test("Timing model distinguishes project margin miss and real 10ms deadline miss",()=>{
 const m=getModel();
 const a=m.timing("blocking","normal"),b=m.timing("async","normal"),bad=m.timing("async","overflow");
 close(a.total,8.4);close(a.budget,8);
 assert.equal(a.meetsDeadline,true);assert.equal(a.meetsReserve,false);
 close(b.total,5.7);assert.equal(b.meetsDeadline,true);assert.equal(b.meetsReserve,true);
 close(bad.total,11.7);assert.equal(bad.meetsDeadline,false);assert.equal(bad.meetsReserve,false);
 assert.equal(bad.stages.length,6);
 assert.equal(m.timing("unknown","normal"),null);
 assert.equal(m.timing("blocking","bad"),null);
 assert.equal(m.timing("blocking","normal",0),null);
});
test("Safety FSM blocks start before initialization, does not confuse program OFF with safe energy removal",()=>{
 const m=getModel();let s=m.initialState();
 assert.equal(s.mode,"BOOT");assert.equal(m.lamps(s).outputCommand,"OFF");
 assert.equal(m.transition(s,"START").mode,"BOOT");
 s=m.transition(s,"INIT");assert.equal(s.mode,"READY");assert.equal(m.lamps(s).READY,true);
 s=m.transition(s,"START");assert.equal(s.mode,"RUN");assert.equal(m.lamps(s).CHOD,true);
 s=m.transition(s,"STOP");assert.equal(s.mode,"STOPPING");assert.equal(m.lamps(s).outputCommand,"OFF");
 assert.equal(m.transition(s,"START").mode,"STOPPING");
 s=m.transition(s,"ZERO");assert.equal(s.mode,"READY");assert.equal(m.lamps(s).READY,true);
 assert.equal(m.transition(s,"BOGUS"),null);
});
test("Fault, brown-out and watchdog latch; clear+zero+ACK returns READY without restarting",()=>{
 const m=getModel();
 for(const event of ["SENSOR_FAULT","POWER_FAULT","WATCHDOG"]){
  let s=m.initialState();s=m.transition(s,"INIT");s=m.transition(s,"START");s=m.transition(s,event);
  assert.equal(s.mode,"FAULT");assert.equal(s.faultActive,true);
  assert.equal(m.lamps(s).outputCommand,"OFF");
  assert.match(s.last,/neprokazuje bezpečné odpojení energie/);
  assert.equal(m.transition(s,"START").mode,"FAULT");
  assert.equal(m.transition(s,"ACK").mode,"FAULT");
  s=m.transition(s,"CLEAR");assert.equal(m.transition(s,"ACK").mode,"FAULT");
  s=m.transition(s,"ZERO");s=m.transition(s,"ACK");
  assert.equal(s.mode,"READY");assert.equal(s.latched,false);
  assert.equal(m.lamps(s).outputCommand,"OFF");
 }
});
test("Laboratory A-F includes byte-identical four models as main teaching page",()=>{
 const [main,lab]=pages;
 for(const attr of ["data-architecture-model","data-selection-model","data-timing-model","data-safety-model"])
  assert.equal(modelBlock(main,attr),modelBlock(lab,attr),attr);
 for(const x of "abcdef")assert.match(lab,new RegExp('id="experiment-'+x+'"'));
 assert.equal((lab.match(/class="mer-model"/g)||[]).length,4);
 assert.match(lab,/předpověď|předpovědí/i);
 assert.match(lab,/Build|build/);
});
test("Study comprises 12 chapters + 3 extensions, worksheet ten tasks total 50 points, test seven questions + two own designs",()=>{
 const study=pages[2],work=pages[3],final=pages[4];
 assert.equal((study.match(/<h2>\d+\./g)||[]).length,12);
 assert.equal((study.match(/class="resource-section mer-study-extension"/g)||[]).length,3);
 for(const x of ["CPU","RAM","Flash","GPIO","ADC","PWM","UART","8,4 ms","STM32","watchdog","RESET".toLowerCase()])
  assert.ok(study.toLowerCase().includes(x.toLowerCase()),x);
 assert.equal((work.match(/class="worksheet-task"/g)||[]).length,10);
 assert.match(work,/50 bodů/);assert.match(work,/id="protokol"/);
 assert.equal((work.match(/<tr><td>[A-F] ·/g)||[]).length,6);
 assert.equal((final.match(/data-answer=/g)||[]).length,7);
 assert.equal((final.match(/<fieldset><legend>/g)||[]).length,2);
});
test("Teacher's method plan aligns with exact ŠVP U02 U03 V007-V010 and actual IDE/HW requirement",()=>{
 const doc=fs.readFileSync(path.join(__dirname,"../.github/vyuka/VY_4_06_2026_27.md"),"utf8");
 for(const word of ["MER4-U02","MER4-U03","MER4-V007","MER4-V008","MER4-V009","MER4-V010","Dvojhodina 1 (0–90 min)","Dvojhodina 2 (90–180 min)","K REVIZI","watchdog","build"])
  assert.ok(doc.toLowerCase().includes(word.toLowerCase()),word);
 assert.match(doc,/Není-li hardware dostupný, výstup evidujeme jako/);
 assert.match(doc,/bezpečnostní architekturu|bezpečnostní výsledek/);
});
test("No unwarranted claims about real datasheet timing or safety function",()=>{
 const main=pages[0],study=pages[2],teacher=fs.readFileSync(path.join(__dirname,"../.github/vyuka/VY_4_06_2026_27.md"),"utf8");
 for(const h of [main,study,teacher]){
  assert.match(h,/fiktivní|vymyšlené|modelové/);
  assert.match(h,/watchdog/i);
  assert.match(h,/datasheet|dokumentace/);
  assert.match(h,/bezpečnost/i);
 }
 assert.match(main,/Watchdog není bezpečnostní relé/);
 assert.match(study,/Programový OFF/);
 assert.match(teacher,/20 %/);
});
