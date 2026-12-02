"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const root=path.join(__dirname,"../mechatronika/vyuka/3-rocnik/01");
const lecture=fs.readFileSync(path.join(root,"index.html"),"utf8");
const lab=fs.readFileSync(path.join(root,"laborator/index.html"),"utf8");
const css=fs.readFileSync(path.join(root,"learning-path.css"),"utf8");
const js=fs.readFileSync(path.join(root,"learning-path.js"),"utf8");

test("Ten explanations form one walkable learning path, with advanced work optional",()=>{
  const seq=[...lecture.matchAll(/<section\b[^>]*data-explain-step="(\d+)"[^>]*>/g)].map(m=>Number(m[1]));
  assert.deepEqual(seq,[1,2,3,4,5,6,7,8,9,10]);
  assert.equal((lecture.match(/class="m-hour-banner"/g)||[]).length,3);
  assert.ok((lecture.match(/class="m-bridge"/g)||[]).length>=8);
  assert.ok((lecture.match(/class="m-optional"/g)||[]).length>=4);
  assert.match(lecture,/str\. 11–23/);
  assert.match(lecture,/černou skříňku/);
  assert.match(lecture,/algoritmus řízení/);
  assert.match(lecture,/mechanizaci/);
  assert.match(lecture,/Kdy má automatizace skutečně smysl/);
});

test("Existing simulations and the final check still have unique element IDs",()=>{
  for(const id of ["sensor-working","room-temperature","conveyor-result","conveyor-feedback","heating-state","heating-feedback","barrier-reveal","barrier-solution","lesson-check-form","quiz-result"]){
    assert.equal((lecture.match(new RegExp('id="'+id+'"',"g"))||[]).length,1,id);
  }
  assert.equal((lecture.match(/data-material="/g)||[]).length,2);
  assert.equal((lecture.match(/data-mode="/g)||[]).length,2);
  assert.equal((lecture.match(/<section\b/g)||[]).length,(lecture.match(/<\/section>/g)||[]).length);
  assert.equal((lecture.match(/<details\b/g)||[]).length,(lecture.match(/<\/details>/g)||[]).length);
  for(const n of ["conveyor-lab","room-temperature"])assert.ok(lab.includes(n=== "conveyor-lab" ? "Třídicí dopravník":"room-temperature"),n);
  assert.match(css,/@media\(max-width:850px\)/);
});

test("Mechanization activity withholds next case until correct decision and resets",()=>{
  const handlers={};
  function el(name){return {name,attributes:{},textContent:"",disabled:false,dataset:{},addEventListener(e,fn){handlers[name+":"+e]=fn},setAttribute(n,v){this.attributes[n]=v},removeAttribute(n){delete this.attributes[n]}};}
  const els={
    "m-concept-lab":el("root"),"m-concept-counter":el("counter"),"m-concept-prompt":el("prompt"),
    "m-concept-feedback":el("feedback"),"m-concept-next":el("next")
  };
  const b1=el("tool"),b2=el("mech"),b3=el("auto");
  b1.dataset.conceptChoice="tool";b2.dataset.conceptChoice="mech";b3.dataset.conceptChoice="auto";
  els["m-concept-lab"].querySelectorAll=()=>[b1,b2,b3];
  const document={getElementById(id){return els[id]||null}};
  vm.runInNewContext(js,{document},{timeout:1000});
  assert.equal(els["m-concept-next"].disabled,true);
  handlers["mech:click"]();
  assert.match(els["m-concept-feedback"].textContent,/Zkus to ještě jednou/);
  assert.equal(els["m-concept-next"].disabled,true);
  handlers["tool:click"]();
  assert.match(els["m-concept-feedback"].textContent,/Správně/);
  assert.equal(els["m-concept-next"].disabled,false);
  handlers["next:click"]();
  assert.match(els["m-concept-counter"].textContent,/2 ze 3/);
  assert.equal(els["m-concept-next"].disabled,true);
  handlers["mech:click"]();
  handlers["next:click"]();
  handlers["auto:click"]();
  handlers["next:click"]();
  assert.match(els["m-concept-counter"].textContent,/1 ze 3/);
});
