"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const root=path.join(__dirname,"../mechatronika/vyuka/3-rocnik/03");
const main=fs.readFileSync(path.join(root,"index.html"),"utf8");
const script=fs.readFileSync(path.join(root,"learning-path.js"),"utf8");
const style=fs.readFileSync(path.join(root,"learning-path.css"),"utf8");
const teacher=fs.readFileSync(path.join(__dirname,"../.github/vyuka/VY_3_03_2026_27.md"),"utf8");
const worksheet=fs.readFileSync(path.join(root,"pracovni-list/index.html"),"utf8");
test("Three-hour reading path has twelve consecutive, connected and accessible explanation steps",()=>{
 const steps=[...main.matchAll(/data-explain-step="(\d+)"/g)].map(x=>Number(x[1]));
 assert.deepEqual(steps,Array.from({length:12},(_,i)=>i+1));
 assert.equal((main.match(/class="m-hour-banner"/g)||[]).length,3);
 assert.ok((main.match(/class="m-path-bridge"/g)||[]).length>=12);
 assert.equal((main.match(/class="m-legacy"/g)||[]).length,4);
 assert.ok(main.indexOf('id="krok-04"')<main.indexOf('id="hodina-2"'));
 assert.ok(main.indexOf('id="krok-08"')<main.indexOf('id="hodina-3"'));
 for(const id of ["media-demo","force-demo","elektricky-obvod","pneumaticky-rozvadec","hydraulicky-prutok","znacky","navrh","volba-pohonu"]){
  assert.equal((main.match(new RegExp('id="'+id+'"',"g"))||[]).length,1,id);
 }
 for(const tag of ["section","details"]){
  assert.equal((main.match(new RegExp("<"+tag+"\\b","g"))||[]).length,(main.match(new RegExp("</"+tag+">","g"))||[]).length,tag+" balance");
 }
 const ids=[...main.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
 assert.equal(new Set(ids).size,ids.length);
 for(const [,anchor] of main.matchAll(/href="#([^"]+)"/g))assert.ok(ids.includes(anchor),"broken anchor #"+anchor);
});
test("Symbols remain in the main learning path and advanced calculations remain optional",()=>{
 assert.ok(main.indexOf('id="krok-11"')<main.indexOf('id="znacky"'));
 assert.ok(main.indexOf('id="znacky"')<main.indexOf('id="krok-12"'));
 assert.ok(main.includes("5/2"));
 assert.match(main,/483 N/);
 assert.match(main,/6 434 N/);
 assert.match(main,/Čerpadlo dodává průtok|čerpadlo dodává průtok/);
 assert.match(main,/Povel STOP/);
 assert.match(style,/@media\(max-width:700px\)/);
 assert.match(main,/learning-path\.css/);
 assert.match(main,/<script src="lesson\.js"><\/script><script src="learning-path\.js"><\/script>/);
});
test("New energy and directional-valve controls update views and preserve prediction semantics",()=>{
 const handlers={};
 function el(name){return {name,dataset:{},textContent:"",attrs:{},addEventListener(ev,fn){handlers[name+":"+ev]=fn;},setAttribute(k,v){this.attrs[k]=v}};}
 const els={};
 for(const n of ["mer3-energy-title","mer3-energy-signal","mer3-energy-power","mer3-energy-loss",
 "mer3-valve-route","mer3-valve-why","mer3-piston","mer3-rod"])els[n]=el(n);
 const electric=el("electric"),pneumatic=el("pneumatic"),hydraulic=el("hydraulic");
 electric.dataset.energyChoice="electric";pneumatic.dataset.energyChoice="pneumatic";hydraulic.dataset.energyChoice="hydraulic";
 const extend=el("extend"),retract=el("retract");extend.dataset.valvePosition="extend";retract.dataset.valvePosition="retract";
 const document={getElementById:id=>els[id]||null,querySelectorAll:s=>s==="[data-energy-choice]"?[electric,pneumatic,hydraulic]:s==="[data-valve-position]"?[extend,retract]:[]};
 vm.runInNewContext(script,{document},{timeout:1000});
 assert.match(els["mer3-energy-power"].textContent,/motor/);
 handlers["pneumatic:click"]();assert.match(els["mer3-energy-power"].textContent,/vzduchu/);
 handlers["hydraulic:click"]();assert.match(els["mer3-energy-loss"].textContent,/tlak/);
 assert.match(els["mer3-valve-route"].textContent,/P → A/);
 handlers["retract:click"]();assert.match(els["mer3-valve-route"].textContent,/P → B/);
 assert.equal(retract.attrs["aria-pressed"],"true");
 assert.equal(els["mer3-piston"].attrs.x,"305");
 handlers["extend:click"]();assert.equal(els["mer3-piston"].attrs.x,"435");
});
test("Teacher's three-hour script and worksheet present consistent basic tasks",()=>{
 for(const h of ["Hodina 1 (0–45 min)","Hodina 2 (45–90 min)","Hodina 3 (90–135 min)"])assert.ok(teacher.includes(h));
 for(const x of ["MER3-U02","MER3-V005","K REVIZI"])assert.ok(teacher.includes(x));
 assert.match(teacher,/12 navazujících kroků/);
 assert.equal((worksheet.match(/class="worksheet-task"/g)||[]).length,10);
 assert.match(worksheet,/Celkem 50 bodů/);
 assert.match(worksheet,/id="protokol"/);
 for(const x of ["0,10 A","5/2","F = p × (A − Aᵣ)","v = Q/A","300 N"])assert.ok(worksheet.includes(x),x);
});
