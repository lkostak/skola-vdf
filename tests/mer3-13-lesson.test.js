"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const root=path.join(__dirname,"../mechatronika/vyuka/3-rocnik/13");
const read=file=>fs.readFileSync(path.join(root,file),"utf8");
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
const model=()=>{
 const win={};vm.runInNewContext(read("lesson.js"),{window:win,document:{querySelectorAll:()=>[]}},{timeout:2000});
 assert.ok(win.MER3Lesson13Model);return win.MER3Lesson13Model;
};
test("All five topic 13 resources have matching tabs, links and no duplicate ids",()=>{
 for(let i=0;i<views.length;i++){
  const html=pages[i],ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.match(html,/class="lesson-tabs"/,views[i]);
  for(const name of ["Výklad","Laboratoř","Studijní materiál","Pracovní list","Test"])
   assert.ok(html.includes(name),views[i]+" "+name);
  assert.equal((html.match(/aria-current="page"/g)||[]).length,1,views[i]);
  assert.equal(new Set(ids).size,ids.length,"no duplicate IDs "+views[i]);
  assert.equal((html.match(/<section\b/g)||[]).length,(html.match(/<\/section>/g)||[]).length,views[i]);
  for(const [,anchor] of html.matchAll(/href="#([^"]+)"/g))
   assert.ok(ids.includes(anchor),views[i]+" missing #"+anchor);
  for(const [,url] of html.matchAll(/\bhref="([^"]+)"/g)){
   if(url.startsWith("#")||url.startsWith("http")||url.startsWith("mailto:"))continue;
   const file=url.split("#")[0].split("?")[0];
   if(file)assert.ok(fs.existsSync(path.resolve(root,path.dirname(views[i]),file)),views[i]+" broken href "+url);
  }
  assert.ok(html.includes('data-lesson="13"'),views[i]);
  assert.ok(!html.includes("../lesson-page.js"),"not the old generic lesson page");
 }
});
test("Topic 13 preserves full 3 x 45 five-view pedagogical scaffold from topics 09–12",()=>{
 const main=pages[0];
 for(const item of ["mer-hero","mer-opening","lesson-goals","mer-hour-map","lesson-outline","mer-contents","mer-hour-banner","lesson-check","mer-summary"])
  assert.match(main,new RegExp('class="'+item+'"'),item);
 const layouts=html=>[...html.matchAll(/<(?:header|section) class="([^"]+)"/g)].map(m=>m[1]);
 const ref=fs.readFileSync(path.join(root,"../12/index.html"),"utf8");
 assert.equal(layouts(main).length,layouts(ref).length);
 assert.equal(layouts(main).filter(x=>x==="mer-deep").length,layouts(ref).filter(x=>x==="mer-deep").length);
 assert.equal((main.match(/class="outline-answer"/g)||[]).length,7);
 assert.equal((main.match(/class="mer-hour-banner"/g)||[]).length,3);
 assert.equal((main.match(/class="mer-section"/g)||[]).length,7);
 assert.equal((main.match(/class="mer-deep"/g)||[]).length,4);
 assert.equal((main.match(/class="mer-model"/g)||[]).length,4);
 assert.equal((main.match(/data-answer=/g)||[]).length,4);
 assert.ok(main.indexOf('id="hodina-1"')<main.indexOf('id="hodina-2"'));
 assert.ok(main.indexOf('id="hodina-2"')<main.indexOf('id="hodina-3"'));
 for(const label of ["hodiny","zdroje","timer","registry","gpio","zakmit","udalosti","nepresnosti","elektricke-hranice","synchronizatory"])
  assert.ok(main.includes('id="'+label+'"'),label);
 assert.match(main,/135 MINUT/);
});
test("Clock source examples are explicitly illustrative; drift ppm calculations are correct",()=>{
 const m=model();
 assert.match(m.source("rc").name,/RC/);
 assert.equal(m.source("rc").examplePpm,10000);
 assert.equal(m.source("crystal").examplePpm,20);
 assert.equal(m.source("external").examplePpm,5);
 assert.equal(m.source("unknown"),null);
 assert.ok(Math.abs(m.drift(10000,24).seconds-864)<1e-8);
 assert.ok(Math.abs(m.drift(20,24).seconds-1.728)<1e-8);
 assert.ok(Math.abs(m.drift(5,24).seconds-0.432)<1e-8);
 assert.equal(m.drift(-1,24),null);
 assert.equal(m.drift(20,0),null);
});
test("CTC timer formula and TOP+1 are correct and reject invalid 8-bit values",()=>{
 const m=model();
 const a=m.timer(16000000,64,249,8);
 assert.equal(a.valid,true);assert.equal(a.counts,250);
 assert.equal(a.tickHz,250000);assert.equal(a.tickMicroseconds,4);
 assert.equal(a.periodMilliseconds,1);
 assert.equal(a.eventsPerSecond,1000);
 assert.equal(m.timer(8000000,64,249,8).periodMilliseconds,2);
 const invalid=m.timer(16000000,64,2499,8);
 assert.equal(invalid.valid,false);assert.equal(invalid.periodMilliseconds,10);
 assert.equal(m.timer(16000000,64,2499,16).valid,true);
 assert.equal(m.timer(16000000,256,62499,16).periodMilliseconds,1000);
 assert.equal(m.timer(16000000,256,62499,8).valid,false);
 assert.equal(m.timer(16000000,64,-1,8),null);
 assert.equal(m.timer(16000000,7,249,8),null);
});
test("Timer period-to-TOP calculator checks actual width, not just arithmetic",()=>{
 const m=model();
 const t=m.timerForPeriod(16000000,64,1,8);
 assert.equal(t.possible,true);assert.equal(t.roundedTop,249);assert.equal(t.errorMs,0);
 const long=m.timerForPeriod(16000000,64,10,8);
 assert.equal(long.possible,false);assert.equal(long.roundedTop,2499);
 assert.equal(m.timerForPeriod(16000000,64,10,16).possible,true);
 assert.equal(m.timerForPeriod(16000000,64,-1,8),null);
});
test("Classic megaAVR GPIO DDR PORT PIN logic supports active-low button and unknown floating input",()=>{
 const m=model();
 const base=m.gpio();
 assert.equal(base.ddrBinary,"10");assert.equal(base.portBinary,"01");
 assert.equal(base.pinBinary,"01");assert.equal(base.pin0,1);
 assert.equal(base.ledOn,false);
 const press=m.gpio({pressed:true,pullup:true,ledLatch:false,ledOutput:true});
 assert.equal(press.pin0,0);assert.equal(press.portBinary,"01");
 const led=m.gpio({pressed:false,pullup:true,ledLatch:true,ledOutput:true});
 assert.equal(led.pinBinary,"11");assert.equal(led.ledOn,true);
 const wrongDirection=m.gpio({pressed:false,pullup:true,ledLatch:true,ledOutput:false});
 assert.equal(wrongDirection.ddrBinary,"00");
 assert.equal(wrongDirection.portBinary,"11");
 assert.equal(wrongDirection.pin1,1,"input with PORT=1 has weak pull-up");
 assert.equal(wrongDirection.ledOn,false);
 const floating=m.gpio({pressed:false,pullup:false,ledLatch:false,ledOutput:true});
 assert.equal(floating.pin0,null);assert.equal(floating.pinBinary,"0?");
 assert.equal(floating.isFloating,true);
 assert.equal(m.gpio({pressed:2,pullup:true,ledLatch:false,ledOutput:true}),null);
});
test("Debounce confirms changes after three consecutive opposite samples only",()=>{
 const m=model();let s=m.debounceInitial();
 const bounce=m.bounce;assert.equal(bounce.length,19);
 const transitions=[];
 for(const raw of bounce){
  const r=m.debounceStep(s,raw);assert.ok(r);
  if(r.transition)transitions.push({t:s.index,state:r.after.stable});
  s=r.after;
 }
 assert.equal(transitions.length,2);
 assert.equal(transitions[0].t,9);assert.equal(transitions[0].state,0);
 assert.equal(transitions[1].t,17);assert.equal(transitions[1].state,1);
 assert.equal(s.events,2);assert.equal(s.stable,1);
 assert.equal(m.debounceStep(s,2),null);
});
test("Polling catches only impulses exactly on reading ticks while ideal edge capture is illustrative",()=>{
 const m=model();
 assert.equal(m.capture(3,4).caughtByPolling,false);
 assert.equal(m.capture(4,4).caughtByPolling,true);
 assert.equal(m.capture(6,2).caughtByPolling,true);
 assert.equal(m.capture(6,4).caughtByPolling,false);
 assert.equal(m.capture(8,8).caughtByPolling,true);
 assert.equal(m.capture(3,4).caughtByIdealEdgeCapture,true);
 assert.equal(m.capture(3,4).reads,4);
 assert.equal(m.capture(3,2).reads,8);
 assert.equal(m.capture(4,7),null);
});
test("Troubleshooting isolates clock error, floating input and output direction fault",()=>{
 const m=model();
 const ok=m.diagnostics({clockPpm:20,pullup:true,ledOutput:true,ledLatch:true,buttonPressed:false});
 assert.ok(Math.abs(ok.clockDriftSec-1.728)<1e-8);
 assert.equal(ok.inputReading,"1");assert.equal(ok.ledOn,true);
 assert.equal(ok.issues.length,0);
 const rc=m.diagnostics({clockPpm:10000,pullup:true,ledOutput:true,ledLatch:true,buttonPressed:false});
 assert.ok(Math.abs(rc.clockDriftSec-864)<1e-8);assert.ok(rc.issues.length>0);
 const floating=m.diagnostics({clockPpm:20,pullup:false,ledOutput:true,ledLatch:true,buttonPressed:false});
 assert.equal(floating.inputReading,"?");assert.ok(floating.issues.length>0);
 const direction=m.diagnostics({clockPpm:20,pullup:true,ledOutput:false,ledLatch:true,buttonPressed:false});
 assert.equal(direction.ledOn,false);assert.ok(direction.issues.length>0);
 assert.equal(m.diagnostics({clockPpm:-1}),null);
});
test("Lab reuses all four main models exactly and adds polling and diagnostic models",()=>{
 const [main,lab]=pages;
 for(const attr of ["data-clock-model","data-timer-model","data-gpio-model","data-debounce-model"])
  assert.equal(modelBlock(main,attr),modelBlock(lab,attr),"shared markup "+attr);
 assert.ok(modelBlock(lab,"data-capture-model"));
 assert.ok(modelBlock(lab,"data-diagnosis-model"));
 for(const letter of "abcdef")assert.match(lab,new RegExp('id="experiment-'+letter+'"'));
 assert.equal((lab.match(/class="mer-model"/g)||[]).length,6);
 assert.equal((lab.match(/data-prediction-check/g)||[]).length,2);
 for(const attr of ["data-gpio-toggle","data-timer-top","data-debounce-step","data-capture-pulse"])
  assert.ok(lab.includes(attr),"missing useful control "+attr);
});
test("Study, 50-point worksheet and final test cover clocks, timer, GPIO and asynchronous inputs",()=>{
 const study=pages[2],work=pages[3],final=pages[4];
 for(const term of ["ppm","RC","krystal","prescaler","CTC","TOP","DDRx","PORTx","PINx","pull-up","debounce","metastabil","polling","IRQ"])
  assert.ok(study.toLowerCase().includes(term.toLowerCase()),term);
 assert.match(study,/Vytisknout \/ uložit jako PDF/);
 assert.equal((work.match(/class="worksheet-task"/g)||[]).length,10);
 assert.match(work,/50 bodů/);assert.match(work,/id="protokol"/);
 assert.equal((final.match(/data-answer=/g)||[]).length,7);
 assert.equal((final.match(/<fieldset><legend>/g)||[]).length,2);
 assert.match(final,/TOP=249/);assert.match(final,/DDR/);
});
test("Teacher's method maps to U06 V018/V019/V020 and reserves software/I-O modes for topic 14+",()=>{
 const teacher=fs.readFileSync(path.join(root,"../../../../.github/vyuka/VY_3_13_2026_27.md"),"utf8");
 for(const mark of ["Hodina 1 (0–45 min)","Hodina 2 (45–90 min)","Hodina 3 (90–135 min)","V018","V019","V020","U06","K REVIZI"])
  assert.ok(teacher.includes(mark),mark);
 assert.match(teacher,/témat(?:u)? 14/i);
 assert.match(teacher,/ŠVP/);
});
