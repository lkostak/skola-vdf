"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const root=path.join(__dirname,"../mechatronika/vyuka/3-rocnik/04");
const main=fs.readFileSync(path.join(root,"index.html"),"utf8");
const script=fs.readFileSync(path.join(root,"learning-path.js"),"utf8");
const style=fs.readFileSync(path.join(root,"learning-path.css"),"utf8");
const teacher=fs.readFileSync(path.join(__dirname,"../.github/vyuka/VY_3_04_2026_27.md"),"utf8");
const worksheet=fs.readFileSync(path.join(root,"pracovni-list/index.html"),"utf8");
test("Three-hour reading path has thirteen consecutive explanation steps and preserved models",()=>{
 const steps=[...main.matchAll(/data-explain-step="(\d+)"/g)].map(x=>Number(x[1]));
 assert.deepEqual(steps,Array.from({length:13},(_,i)=>i+1));
 assert.equal((main.match(/class="m-hour-banner"/g)||[]).length,3);
 assert.ok((main.match(/class="m-path-bridge"/g)||[]).length>=13);
 assert.equal((main.match(/class="m-legacy"/g)||[]).length,3);
 assert.ok(main.indexOf('id="krok-04"')<main.indexOf('id="hodina-2"'));
 assert.ok(main.indexOf('id="krok-09"')<main.indexOf('id="hodina-3"'));
 for(const id of ["detector-demo","rpm-demo","teplotni-mereni","spinaci-vystup",
  "impulzy-a-chyba","diagnostika","tridici-stanice","overeni"]){
  assert.equal((main.match(new RegExp('id="'+id+'"',"g"))||[]).length,1,id);
 }
 for(const tag of ["section","details"]){
  assert.equal((main.match(new RegExp("<"+tag+"\\b","g"))||[]).length,
    (main.match(new RegExp("</"+tag+">","g"))||[]).length,tag+" balance");
 }
 const ids=[...main.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
 assert.equal(new Set(ids).size,ids.length);
 for(const [,anchor] of main.matchAll(/href="#([^"]+)"/g))assert.ok(ids.includes(anchor),"broken anchor #"+anchor);
});
test("All ŠVP sensor types are taught before final diagnosis and advanced values remain optional",()=>{
 for(const x of ["Pt100","NTC","Termočlánek","piezorezistivní","relativní vlhkost",
  "Průtok","pH","Hallův","Enkodér","PNP","NPN","hystereze",
  "123,10 Ω","127,10 Ω","70,39 °C","150 ot/min"])
  assert.ok(main.toLowerCase().includes(x.toLowerCase()),x);
 assert.match(main,/learning-path\.css/);
 assert.match(main,/<script src="lesson\.js"><\/script><script src="learning-path\.js"><\/script>/);
 assert.match(style,/@media\(max-width:700px\)/);
 assert.ok(main.indexOf('id="krok-01"')<main.indexOf('id="krok-13"'));
});
test("Choice and diagnostic interactions require a student response and offer grounded feedback",()=>{
 const handlers={},elements={};
 function el(name){return {name,dataset:{},value:"",textContent:"",attrs:{},addEventListener(ev,fn){handlers[name+":"+ev]=fn;},setAttribute(k,v){this.attrs[k]=v}};}
 for(const n of ["mer4-choice-situation","mer4-choice-answer","mer4-choice-feedback","mer4-choice-check",
 "mer4-diagnosis-question","mer4-diagnosis-answer","mer4-diagnosis-feedback","mer4-diagnosis-check"])elements[n]=el(n);
 const choices=["steel","mixed","piston"].map(key=>{const b=el("choice-"+key);b.dataset.choiceCase=key;return b;});
 const diagnoses=["plastic","plc","pt"].map(key=>{const b=el("diag-"+key);b.dataset.diagnosisCase=key;return b;});
 const document={getElementById:name=>elements[name]||null,querySelectorAll:s=>
  s==="[data-choice-case]"?choices:s==="[data-diagnosis-case]"?diagnoses:[]};
 vm.runInNewContext(script,{document},{timeout:1000});
 assert.match(elements["mer4-choice-situation"].textContent,/Ocelová/);
 elements["mer4-choice-answer"].value="inductive";
 handlers["mer4-choice-check:click"]();assert.match(elements["mer4-choice-feedback"].textContent,/vhodný/);
 handlers["choice-mixed:click"]();
 assert.equal(elements["mer4-choice-answer"].value,"");
 elements["mer4-choice-answer"].value="inductive";
 handlers["mer4-choice-check:click"]();assert.match(elements["mer4-choice-feedback"].textContent,/plast/);
 elements["mer4-choice-answer"].value="optical";
 handlers["mer4-choice-check:click"]();assert.match(elements["mer4-choice-feedback"].textContent,/Správný/);
 handlers["choice-piston:click"]();
 elements["mer4-choice-answer"].value="hall";
 handlers["mer4-choice-check:click"]();assert.match(elements["mer4-choice-feedback"].textContent,/Hallův/);
 assert.equal(choices[2].attrs["aria-pressed"],"true");
 elements["mer4-diagnosis-answer"].value="physics";
 handlers["mer4-diagnosis-check:click"]();assert.match(elements["mer4-diagnosis-feedback"].textContent,/fyzikálním/);
 handlers["diag-plc:click"]();
 elements["mer4-diagnosis-answer"].value="wiring";
 handlers["mer4-diagnosis-check:click"]();assert.match(elements["mer4-diagnosis-feedback"].textContent,/PNP\/NPN/);
 handlers["diag-pt:click"]();
 elements["mer4-diagnosis-answer"].value="leads";
 handlers["mer4-diagnosis-check:click"]();assert.match(elements["mer4-diagnosis-feedback"].textContent,/přívodů/);
});
test("Teacher's three-hour script and worksheet match the basic didactic path",()=>{
 for(const h of ["Hodina 1 (0–45 min)","Hodina 2 (45–90 min)","Hodina 3 (90–135 min)"])assert.ok(teacher.includes(h));
 for(const x of ["MER3-U02","MER3-V006","K REVIZI","13 navazujících kroků"])assert.ok(teacher.includes(x),x);
 assert.equal((worksheet.match(/class="worksheet-task"/g)||[]).length,10);
 assert.match(worksheet,/Celkem 50 bodů/);
 assert.match(worksheet,/id="protokol"/);
 for(const x of ["0,00385T","5","Hallův","20","100","PNP","Pt100"])assert.ok(worksheet.includes(x),x);
});
