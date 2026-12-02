"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const root=path.join(__dirname,"../mechatronika/vyuka/4-rocnik/05");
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
 assert.ok(win.MER4Lesson05Model);
 return win.MER4Lesson05Model;
}
function close(a,b,t=1e-4){assert.ok(Math.abs(a-b)<t,a+" expected "+b);}
test("Five topic 05 views have the same navigation, active tab, unique IDs, balanced sections and valid local links",()=>{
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
  assert.ok(h.includes('data-lesson="5"'),views[i]);
 }
});
test("Mature structural scaffold: two 90-min arcs, seven chapters, four extensions, seven answers, four models and seven checks",()=>{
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
 for(const item of ["rodiny","most","kroky","menic","reverzace","stavy","projekt"])
  assert.ok(main.includes('id="'+item+'"'),item);
 assert.match(main,/aria-labelledby="mer405dTitle mer405dDesc"/);
});
test("Motor families and required power interfaces reflect distinct physical technologies",()=>{
 const m=getModel();assert.equal(Object.keys(m.MOTORS).length,4);
 assert.match(m.motor("dc").drive,/H-můstek/);
 assert.match(m.motor("stepper").drive,/STEP\/DIR/);
 assert.match(m.motor("bldc").drive,/ESC/);
 assert.match(m.motor("induction").drive,/VFD/);
 assert.equal(m.motor("not-motor"),null);
});
test("Ideal PWM command distinguishes forward/reverse/coast/brake and does not claim measured speed",()=>{
 const m=getModel();
 close(m.pwmModel("forward",60).idealAverageCommandV,14.4);
 close(m.pwmModel("reverse",60).idealAverageCommandV,-14.4);
 close(m.pwmModel("forward",30).idealAverageCommandV,7.2);
 close(m.pwmModel("forward",80).idealAverageCommandV,19.2);
 assert.equal(m.pwmModel("coast",60).idealAverageCommandV,0);
 assert.equal(m.pwmModel("brake",60).idealAverageCommandV,0);
 assert.match(m.pwmModel("brake",60).meaning,/skutečném motoru/);
 assert.match(m.pwmModel("forward",60).meaning,/nikoli naměřené/);
 assert.equal(m.pwmModel("forward",-1),null);
 assert.equal(m.pwmModel("reverse",101),null);
 assert.equal(m.pwmModel("wrong",60),null);
});
test("STEP/DIR examples 200 steps, 1/16 at 1600 pps and 1/8; negative angle and nonintegral positions",()=>{
 const m=getModel(),r=m.stepperPlan(90,200,16,1600);
 assert.equal(r.pulsesPerRev,3200);assert.equal(r.commandedPulses,800);
 close(r.idealRpm,30);close(r.idealDurationS,.5);
 assert.equal(m.stepperPlan(180,200,16,1600).commandedPulses,1600);
 assert.equal(m.stepperPlan(-90,200,16,1600).commandedPulses,-800);
 close(m.stepperPlan(90,200,8,1600).idealRpm,60);
 assert.equal(m.stepperPlan(90,200,16,0),null);
 assert.equal(m.stepperPlan(90,123,16,1600),null);
 const half=m.stepperPlan(45,200,1,1600);
 assert.equal(half.commandedPulses,25);
});
test("FSM blocks immediate reversal, differentiates command, feedback, coast and confirmed stop",()=>{
 const m=getModel();let s=m.initialState();
 assert.equal(m.indicators(s).STOP,true);
 s=m.transition(s,"START_F");assert.equal(s.mode,"CHOD_VPRED");assert.equal(m.indicators(s).CHOD,false);
 s=m.transition(s,"MOVE");assert.equal(m.indicators(s).CHOD,true);
 let reject=m.transition(s,"START_R");assert.equal(reject.mode,"CHOD_VPRED");
 s=m.transition(s,"STOP");assert.equal(s.mode,"DOBEH");assert.equal(m.indicators(s).STOP,false);
 reject=m.transition(s,"START_R");assert.equal(reject.mode,"DOBEH");
 s=m.transition(s,"ZERO");assert.equal(s.mode,"STOP");assert.equal(m.indicators(s).STOP,true);
 s=m.transition(s,"START_R");assert.equal(s.mode,"CHOD_VZAD");assert.equal(s.direction,-1);
 assert.equal(m.transition(s,"ZERO").mode,"CHOD_VZAD");
 assert.equal(m.transition(s,"BAD"),null);
});
test("FSM latches fault until clear, confirmed zero and reset, never auto-restarts",()=>{
 const m=getModel();let s=m.initialState();
 s=m.transition(s,"START_F");s=m.transition(s,"MOVE");
 s=m.transition(s,"FAULT");assert.equal(s.mode,"PORUCHA");assert.equal(m.indicators(s).PORUCHA,true);
 assert.equal(m.transition(s,"START_R").mode,"PORUCHA");
 assert.equal(m.transition(s,"RESET").mode,"PORUCHA");
 s=m.transition(s,"CLEAR");assert.equal(m.transition(s,"RESET").mode,"PORUCHA");
 s=m.transition(s,"ZERO");assert.equal(s.feedbackMoving,false);
 s=m.transition(s,"RESET");assert.equal(s.mode,"STOP");assert.equal(s.direction,0);
 assert.equal(s.faultLatched,false);assert.equal(m.indicators(s).STOP,true);
 assert.equal(m.transition(s,"RESET").mode,"STOP");
 assert.equal(m.transition(s,"START_R").mode,"CHOD_VZAD");
});
test("Same four live models appear byte-identically in main page and laboratory A-F",()=>{
 const [main,lab]=pages;
 for(const attr of ["data-motors-model","data-pwm-model","data-stepper-model","data-fsm-model"])
  assert.equal(modelBlock(main,attr),modelBlock(lab,attr),attr);
 for(const x of "abcdef")assert.match(lab,new RegExp('id="experiment-'+x+'"'));
 assert.equal((lab.match(/class="mer-model"/g)||[]).length,4);
 assert.match(lab,/předpověď|předpovědí/i);
});
test("Study comprises 12 chapters + 3 extensions, worksheet ten tasks total 50 points, test seven questions + two own designs",()=>{
 const study=pages[2],work=pages[3],final=pages[4];
 assert.equal((study.match(/<h2>\d+\./g)||[]).length,12);
 assert.equal((study.match(/class="resource-section mer-study-extension"/g)||[]).length,3);
 for(const x of ["H-můstek","STEP/DIR","BLDC","asynchronní","1500 ot/min","DOBĚH","RESET","skluzu"])
  assert.ok(study.toLowerCase().includes(x.toLowerCase()),x);
 assert.equal((work.match(/class="worksheet-task"/g)||[]).length,10);
 assert.match(work,/50 bodů/);assert.match(work,/id="protokol"/);
 assert.equal((work.match(/<tr><td>[A-F] ·/g)||[]).length,6);
 assert.equal((final.match(/data-answer=/g)||[]).length,7);
 assert.equal((final.match(/<fieldset><legend>/g)||[]).length,2);
});
test("Teacher's method plan matches explicit ŠVP U01 V001 V003 V006 and needs actual HW for V003",()=>{
 const doc=fs.readFileSync(path.join(__dirname,"../.github/vyuka/VY_4_05_2026_27.md"),"utf8");
 for(const word of ["MER4-U01","MER4-V001","MER4-V003","MER4-V006","Dvojhodina 1 (0–90 min)","Dvojhodina 2 (90–180 min)","K REVIZI","RESET","STEP/DIR"])
  assert.ok(doc.includes(word),word);
 assert.match(doc,/K prokázání MER4-V003 nestačí virtuální model/);
 assert.match(doc,/samostatný návrh, validaci/);
});
test("No false claim PWM equals actual speed, reset causes start or software STOP is safe stop",()=>{
 const main=pages[0],study=pages[2],teacher=fs.readFileSync(path.join(__dirname,"../.github/vyuka/VY_4_05_2026_27.md"),"utf8");
 for(const h of [main,study,teacher]){
  assert.match(h,/PWM/);assert.match(h,new RegExp("ot/min"));assert.match(h,/RESET/);
  assert.match(h,/STOP/);assert.match(h,/PORUCHA/);
 }
 assert.match(main,/RESET poruchy nesmí motor sám znovu rozběhnout/);
 assert.match(study,/Provozní logika START\/STOP není bezpečnostní funkce/);
 assert.match(teacher,/bezpečné odpojení/);
});
