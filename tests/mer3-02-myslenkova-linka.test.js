"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const root=path.join(__dirname,"../mechatronika/vyuka/3-rocnik/02");
const page=fs.readFileSync(path.join(root,"index.html"),"utf8");
const css=fs.readFileSync(path.join(root,"learning-path.css"),"utf8");
const js=fs.readFileSync(path.join(root,"learning-path.js"),"utf8");
const teacher=fs.readFileSync(path.join(__dirname,"../.github/vyuka/VY_3_02_2026_27.md"),"utf8");
const worksheet=fs.readFileSync(path.join(root,"pracovni-list/index.html"),"utf8");
test("Eleven consecutive steps appear in reading order with three hours",()=>{
 const steps=[...page.matchAll(/data-explain-step="(\d+)"/g)].map(x=>Number(x[1]));
 assert.deepEqual(steps,Array.from({length:11},(_,i)=>i+1));
 assert.equal((page.match(/class="m-hour-banner"/g)||[]).length,3);
 assert.equal((page.match(/class="m-legacy"/g)||[]).length,3);
 assert.ok((page.match(/class="m-path-bridge"/g)||[]).length>=11);
 assert.ok(page.indexOf('id="krok-04"')<page.indexOf('id="hodina-2"'));
 assert.ok(page.indexOf('id="krok-07"')<page.indexOf('id="hodina-3"'));
 for(const id of ["system-demo","abs-demo","robotika-v-praxi","cnc-souradnice","abs-prokluz"])
  assert.equal((page.match(new RegExp('id="'+id+'"',"g"))||[]).length,1,id);
 assert.equal((page.match(/<section\b/g)||[]).length,(page.match(/<\/section>/g)||[]).length);
 assert.equal((page.match(/<details\b/g)||[]).length,(page.match(/<\/details>/g)||[]).length);
 const ids=[...page.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(new Set(ids).size,ids.length);
 for(const [,target] of page.matchAll(/href="#([^"]+)"/g))assert.ok(ids.includes(target),"broken anchor #"+target);
});
test("Exercises have explicit controls, accessible results and mobile layout",()=>{
 for(const id of ["mer2-choice-prompt","mer2-choice-next","mer2-choice-result","mer2-coordinate-result","mer2-coordinate-line","mer2-coordinate-dot","mer2-abs-result","mer2-abs-why"]){
  assert.ok(page.includes('id="'+id+'"'),id);
 }
 assert.equal((page.match(/data-coordinate-mode="/g)||[]).length,2);
 assert.equal((page.match(/data-abs-wheel="/g)||[]).length,2);
 assert.equal((page.match(/data-abs-enable="/g)||[]).length,2);
 assert.match(page,/aria-live="polite"/);
 assert.match(page,/learning-path\.css/);
 assert.match(page,/<script src="lesson\.js"><\/script><script src="learning-path\.js"><\/script>/);
 assert.match(css,/@media\(max-width:700px\)/);
});
test("The new UI predicts, corrects and responds to coordinated choices",()=>{
 const handlers={};
 function el(name){return {name,attributes:{},dataset:{},disabled:false,textContent:"",
  addEventListener(ev,fn){handlers[name+":"+ev]=fn;},
  setAttribute(a,v){this.attributes[a]=v;}};}
 const els={};
 for(const name of ["mer2-choice","mer2-choice-prompt","mer2-choice-next","mer2-choice-result",
 "mer2-coordinate-result","mer2-coordinate-line","mer2-coordinate-dot","mer2-abs-result","mer2-abs-why"])els[name]=el(name);
 const p=el("podavac"),r=el("robot");p.dataset.choice="podavac";r.dataset.choice="robot";
 els["mer2-choice"].querySelectorAll=()=>[p,r];
 const g90=el("g90"),g91=el("g91");
 g90.dataset.coordinateMode="G90";g91.dataset.coordinateMode="G91";
 const normal=el("normal"),risk=el("risk"),on=el("on"),off=el("off");
 normal.dataset.absWheel="normal";risk.dataset.absWheel="risk";on.dataset.absEnable="on";off.dataset.absEnable="off";
 const document={getElementById(id){return els[id]||null;},
  querySelectorAll(sel){
   if(sel==="[data-coordinate-mode]")return [g90,g91];
   if(sel==="[data-abs-wheel]")return [normal,risk];
   if(sel==="[data-abs-enable]")return [on,off];
   return [];
  }};
 const window={MER3Lesson02Model:{decide:(a,w)=>({result:a+"-"+w,detail:"Podmínka",feedback:"Zpětná vazba"})}};
 vm.runInNewContext(js,{document,window},{timeout:1000});
 assert.equal(els["mer2-choice-next"].disabled,true);
 handlers["robot:click"]();assert.match(els["mer2-choice-result"].textContent,/Zamysli/);
 handlers["podavac:click"]();assert.equal(els["mer2-choice-next"].disabled,false);
 handlers["mer2-choice-next:click"]();assert.match(els["mer2-choice-prompt"].textContent,/různých místech/);
 handlers["g90:click"]();assert.match(els["mer2-coordinate-result"].textContent,/X−5 Y10/);
 handlers["g91:click"]();assert.match(els["mer2-coordinate-result"].textContent,/X15/);
 assert.equal(els["mer2-coordinate-dot"].attributes.visibility,"visible");
 handlers["risk:click"]();assert.equal(els["mer2-abs-result"].textContent,"on-risk");
 handlers["off:click"]();assert.equal(els["mer2-abs-result"].textContent,"off-risk");
});
test("Teacher's three-hour script and basic worksheet align with 11 steps",()=>{
 for(const h of ["Hodina 1 (0–45 min)","Hodina 2 (45–90 min)","Hodina 3 (90–135 min)"])assert.ok(teacher.includes(h));
 assert.match(teacher,/K REVIZI/);
 assert.match(teacher,/11 navazujících kroků/);
 assert.equal((worksheet.match(/class="worksheet-task"/g)||[]).length,10);
 assert.match(worksheet,/Celkem 50 bodů/);
 assert.match(worksheet,/id="protokol"/);
 assert.match(worksheet,/G90/);
 assert.match(worksheet,/G91/);
 assert.match(worksheet,/500 kusů\/h/);
});