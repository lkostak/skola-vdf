"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const root=path.join(__dirname,"../mechatronika/vyuka/4-rocnik/01");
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
 assert.ok(win.MER4Lesson01Model);
 return win.MER4Lesson01Model;
}
test("All five MER4-01 views include identical learning navigation, unique IDs and valid local links",()=>{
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
  assert.ok(h.includes('data-lesson="1"'),views[i]);
 }
});
test("Topic has two 90-minute units, seven deep chapters and four live models like completed year-three lessons",()=>{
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
 for(const item of ["hranice","toky","rozhrani","stavy","signalizace","diagnostika","rizika"])
  assert.ok(main.includes('id="'+item+'"'),item);
 assert.match(main,/aria-labelledby="mer401flowt mer401flowd"/);
});
test("State machine distinguishes authorization from START and never restarts automatically after FAULT reset",()=>{
 const m=getModel(),ctx=(permit,jam)=>({permit,jam});
 assert.equal(m.transition("STOP","sync",ctx(0,0)),"STOP");
 assert.equal(m.transition("STOP","sync",ctx(1,0)),"READY");
 assert.equal(m.transition("STOP","start",ctx(1,0)),"READY");
 assert.equal(m.transition("READY","start",ctx(1,0)),"RUN");
 assert.equal(m.transition("RUN","sync",ctx(1,0)),"RUN");
 assert.equal(m.transition("RUN","stop",ctx(1,0)),"READY");
 assert.equal(m.transition("RUN","sync",ctx(0,0)),"STOP");
 assert.equal(m.transition("RUN","sync",ctx(1,1)),"FAULT");
 assert.equal(m.transition("FAULT","sync",ctx(1,0)),"FAULT");
 assert.equal(m.transition("FAULT","start",ctx(1,0)),"FAULT");
 assert.equal(m.transition("FAULT","reset",ctx(1,1)),"FAULT");
 assert.equal(m.transition("FAULT","reset",ctx(1,0)),"READY");
 assert.equal(m.transition("FAULT","reset",ctx(0,0)),"STOP");
 assert.equal(m.transition("FAULT","stop",ctx(1,0)),"FAULT");
 assert.equal(m.transition("WRONG","stop",ctx(1,0)),null);
 assert.equal(m.transition("RUN","stop",ctx(2,0)),null);
});
test("Status outputs truthfully distinguish motor request, part sensor and three signal lamps",()=>{
 const m=getModel(),inp={permit:1,jam:0,part:1};
 const states=["STOP","READY","RUN","FAULT"];
 for(const s of states){
  const r=m.statusOutputs(s,inp);
  assert.equal(r.motorCommand,Number(s==="RUN"));
  assert.equal(r.pusherRequest,Number(s==="RUN"));
  assert.equal(r.partSensor,1);
  assert.equal(r.lampGreen,Number(s==="RUN"));
  assert.equal(r.lampAmber,Number(s==="STOP"||s==="READY"));
  assert.equal(r.lampRed,Number(s==="FAULT"));
 }
 assert.equal(m.statusOutputs("RUN",{permit:1,jam:0,part:0}).pusherRequest,0);
 assert.equal(m.statusOutputs("RUN",{permit:1,jam:0,part:2}),null);
});
test("Signal and power are different: output request cannot guarantee physical motor motion or sensor feedback",()=>{
 const m=getModel(),base={command:1,permit:1,supply:1,motorOk:1,feedbackOk:1};
 assert.deepEqual(JSON.parse(JSON.stringify(m.chain(base))).command,1);
 const noPower=m.chain({...base,supply:0});
 assert.equal(noPower.command,1);assert.equal(noPower.electricalDrive,0);
 assert.equal(noPower.physicalMotion,0);assert.equal(noPower.measuredMotion,0);assert.equal(noPower.discrepancy,1);
 const noMotor=m.chain({...base,motorOk:0});
 assert.equal(noMotor.command,1);assert.equal(noMotor.electricalDrive,1);assert.equal(noMotor.physicalMotion,0);
 const sensorFault=m.chain({...base,feedbackOk:0});
 assert.equal(sensorFault.command,1);assert.equal(sensorFault.physicalMotion,1);
 assert.equal(sensorFault.measuredMotion,0);assert.equal(sensorFault.discrepancy,1);
 assert.equal(m.chain({...base,permit:0}).command,0);
 assert.equal(m.chain({...base,supply:2}),null);
});
test("All six system flow links have correct classification information versus energy",()=>{
 const m=getModel();
 for(const k of ["sensor-plc","plc-driver","belt-sensor"]){
  const item=m.flow(k);assert.equal(item.type,"informace",k);assert.ok(item.explain.length>25);
 }
 for(const k of ["supply-driver","driver-motor","motor-belt"]){
  const item=m.flow(k);assert.equal(item.type,"energie",k);assert.ok(item.explain.length>25);
 }
 assert.equal(m.flow("nonexistent"),null);
});
test("Risk model distinguishes injury hazards, restart and diagnostic uncertainty",()=>{
 const m=getModel();
 for(const [k,v] of [["jam","hazard"],["power","restart"],["feedback","diagnose"],["guard","hazard"]]){
  assert.equal(m.checkRisk(k,v).correct,true,k);
  assert.equal(m.checkRisk(k,v==="hazard"?"diagnose":"hazard").correct,false,k);
 }
 assert.equal(m.checkRisk("not-a-risk","diagnose"),null);
 assert.equal(m.checkRisk("jam","not-a-choice"),null);
});
test("Laboratory has six experiments and same four independent interactive models as theory",()=>{
 const [main,lab]=pages;
 for(const a of ["data-state-model","data-chain-model","data-flow-model","data-risk-model"])
  assert.equal(modelBlock(main,a),modelBlock(lab,a),a);
 for(const letter of "abcdef")assert.match(lab,new RegExp('id="experiment-'+letter+'"'));
 assert.equal((lab.match(/class="mer-model"/g)||[]).length,4);
 assert.match(lab,/předpově|Předpově|vlastní.*před/i);
});
test("Study is detailed, worksheet 10 tasks sum to 50 points, test includes 7 answers and 2 designs",()=>{
 const study=pages[2],work=pages[3],final=pages[4];
 assert.equal((study.match(/<h2>\d+\./g)||[]).length,10);
 assert.equal((study.match(/class="resource-section mer-study-extension"/g)||[]).length,3);
 for(const x of ["I/O","STOP","READY","RUN","FAULT","diagnostika","akční člen","bezpečnost"]){
   assert.ok(study.toLowerCase().includes(x.toLowerCase()),x);
 }
 assert.equal((work.match(/class="worksheet-task"/g)||[]).length,10);
 assert.match(work,/50 bodů/);assert.match(work,/id="protokol"/);
 assert.equal((work.match(/<tr><td>[A-F] ·/g)||[]).length,6);
 assert.equal((final.match(/data-answer=/g)||[]).length,7);
 assert.equal((final.match(/<fieldset><legend>/g)||[]).length,2);
});
test("Teaching plan respects exact ŠVP U01 U03 V001 V006 V010, without falsely claiming physical safety certification",()=>{
 const doc=fs.readFileSync(path.join(__dirname,"../.github/vyuka/VY_4_01_2026_27.md"),"utf8");
 for(const word of ["MER4-U01","MER4-U03","MER4-V001","MER4-V006","MER4-V010","Dvojhodina 1 (0–90 min)","Dvojhodina 2 (90–180 min)","K REVIZI"]){
  assert.ok(doc.includes(word),word);
 }
 assert.match(doc,/ani o bezpečnostně ověřený projekt stroje/);
 assert.match(doc,/skutečného akčního členu/);
});
