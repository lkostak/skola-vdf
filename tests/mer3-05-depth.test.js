"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const root=path.join(__dirname,"../mechatronika/vyuka/3-rocnik/05");
const read=file=>fs.readFileSync(path.join(root,file),"utf8");
const main=read("index.html"),lab=read("laborator/index.html"),study=read("studijni-material/index.html");
const worksheet=read("pracovni-list/index.html"),final=read("test/index.html");
test("Three real lesson arcs each have an outcome and are navigable",()=>{
  for(const id of ["hodina-1","hodina-2","hodina-3"]){
    assert.match(main,new RegExp('id="'+id+'"'));
    assert.match(main,new RegExp('href="#'+id+'"'));
  }
  assert.equal((main.match(/class="mer-hour-banner"/g)||[]).length,3);
  assert.match(main,/135 MINUT/);
  assert.match(main,/Na konci:/);
  assert.match(main,/KROK ZA KROKEM/);
  assert.match(main,/SERVISNÍ PŘÍPADY/);
});
test("Technical depth includes labeled accessible circuit diagrams and nontrivial calculations",()=>{
  for(const id of ["most","diferencni","smycka","diagnostika"])assert.match(main,new RegExp('id="'+id+'"'));
  for(const id of ["bridge-title","bridge-desc","loop-title","loop-desc"])assert.match(main,new RegExp('id="'+id+'"'));
  assert.equal((main.match(/<figure class="mer-figure">/g)||[]).length,2);
  assert.equal((main.match(/<svg /g)||[]).length,3); // hero + bridge + loop
  assert.match(main,/2 mV\/V × 5 V = 10 mV/);
  assert.match(main,/G = 5 \/ 0,010 = 500/);
  assert.match(main,/0,1 mV/);
  assert.match(main,/24 − 5 − 12 = 7 V/);
  assert.match(main,/0,0061 bar/);
  assert.match(main,/12\/20 × 10 = 6 bar/);
  assert.match(main,/0,05 %/);
  assert.equal((main.match(/class="mer-case-grid"/g)||[]).length,1);
});
test("Advanced laboratory adds nonideal measurement and independent service decisions",()=>{
  for(const id of ["experiment-a","experiment-b","experiment-c","experiment-d","experiment-e","error-input","error-gain","error-offset","error-noise","error-output","error-zero","error-range"])
    assert.match(lab,new RegExp('id="'+id+'"'));
  assert.equal((lab.match(/data-error-preset="/g)||[]).length,4);
  assert.match(lab,/Předpověz|předpověz/);
  assert.match(lab,/Servisní rozhodování|SERVISNÍ ROZHODOVÁNÍ/);
  assert.match(lab,/nejsou to skutečné parametry konkrétního výrobku/i);
  assert.match(lab,/<script src="lab\.js"><\/script>/);
});
test("Nonideal measurement model distinguishes offset, noise, saturation and invalid parameters",()=>{
  const window={};
  const document={getElementById(){return null},querySelectorAll(){return []}};
  vm.runInNewContext(read("laborator/lab.js"),{window,document},{timeout:1000});
  const m=window.MER3Lesson05AdvancedModel;
  assert.ok(m&&m.measurement);
  const ideal=m.measurement(5,1000,0,0);
  assert.equal(ideal.idealV,5);assert.equal(ideal.outputV,5);assert.equal(ideal.zeroV,0);
  const offset=m.measurement(5,1000,0.1,0);
  assert.ok(Math.abs(offset.outputV-5.1)<1e-10);
  assert.ok(Math.abs(offset.zeroV-0.1)<1e-10);
  assert.ok(Math.abs(offset.errorV-0.1)<1e-10);
  const noise=m.measurement(5,1000,0,0.05);
  assert.equal(noise.noisePeakV,0.05);
  assert.equal(noise.lowerV,4.95);assert.equal(noise.upperV,5.05);
  const sat=m.measurement(10,1500,0,0);
  assert.equal(sat.idealV,15);assert.equal(sat.outputV,10);assert.equal(sat.saturated,true);
  assert.equal(m.measurement(-1,1000,0,0),null);
  assert.equal(m.measurement(5,0,0,0),null);
  assert.equal(m.measurement(5,1000,0,-0.01),null);
});
test("Study, worksheet and test use more demanding independent transfer problems",()=>{
  for(const id of ["most","rozsireni-smycka","rozsireni-diagnostika"])assert.match(study,new RegExp('id="'+id+'"'));
  assert.match(study,/G = 5 V \/ 0,010 V = 500/);
  assert.match(study,/24 − 5 − 12 =/);
  assert.match(study,/0,0061 bar/);
  assert.match(study,/CMRR/);
  assert.match(worksheet,/id="protokol"/);
  assert.match(worksheet,/Offset 0,10 mV/);
  assert.match(worksheet,/Chybné škálování|škálování 0–20 mA|0–20 mA místo 4–20 mA/i);
  assert.equal((worksheet.match(/class="worksheet-task"/g)||[]).length,10);
  assert.match(worksheet,/Celkem 50 bodů/);
  assert.match(final,/2 mV\/V při jmenovité síle/);
  assert.match(final,/G = 5 \/ 0,010 =/);
  assert.match(final,/6 bar/);
  assert.equal((final.match(/<textarea /g)||[]).length,2);
});
test("Teacher plan and standard require three timed arcs and evidence of real learning",()=>{
  const teacher=fs.readFileSync(path.join(root,"../../../../.github/vyuka/VY_3_05_2026_27.md"),"utf8");
  const standard=fs.readFileSync(path.join(root,"../../../../.github/vyuka/STRUKTURA_LEKCE_3_ROCNIK.md"),"utf8");
  for(const h of ["Hodina 1 (0–45 min)","Hodina 2 (45–90 min)","Hodina 3 (90–135 min)"])assert.ok(teacher.includes(h));
  assert.match(teacher,/MER3-V007/);
  assert.match(teacher,/Výstup V007 není splněn/);
  assert.match(standard,/jedno téma = tři skutečné hodiny/);
  assert.match(standard,/samostatně navrhnout/i);
});
