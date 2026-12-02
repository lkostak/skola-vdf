"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const root=path.join(__dirname,"../mechatronika/vyuka/3-rocnik/01");
const read=file=>fs.readFileSync(path.join(root,file),"utf8");
const main=read("index.html"),lab=read("laborator/index.html"),study=read("studijni-material/index.html");
const worksheet=read("pracovni-list/index.html"),final=read("test/index.html");
const approx=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,"expected "+a+" ≈ "+b);
test("Three full 45-minute arcs with goals and independent design task",()=>{
  for(const id of ["hodina-1","hodina-2","hodina-3"]){
    assert.ok(main.includes('id="'+id+'"'));
    assert.ok(main.includes('href="#'+id+'"'));
  }
  assert.equal((main.match(/class="m-hour-banner"/g)||[]).length,3);
  assert.match(main,/3 × 45 MINUT/);
  assert.match(main,/Na konci:/);
  assert.match(main,/Co bude při obhajobě hodnoceno/);
});
test("Technical depth includes accessible information-energy, timing and feedback diagrams",()=>{
  for(const id of ["informace-energie","casovani","zpetna-vazba","ekonomika","bezpecnost"])
    assert.ok(main.includes('id="'+id+'"'));
  for(const id of ["mech-block-title","mech-block-desc","timing-title","timing-desc","feedback-title","feedback-desc"])
    assert.ok(main.includes('id="'+id+'"'));
  assert.equal((main.match(/class="m-technical-figure"/g)||[]).length,3);
  assert.match(main,/24 × 2 = 48 W/);
  assert.match(main,/0,8\/0,4 = 2,00 s/);
  assert.match(main,/0,32 s/);
  assert.match(main,/1,68 s/);
  assert.match(main,/−0,053 s/);
  assert.match(main,/21,5 °C/);
  assert.match(main,/40 týdnů/);
  assert.match(main,/běžný program PLC/);
});
test("Advanced laboratory has two new experiments, inputs and model limitations",()=>{
  for(const id of ["casovani","zavora-stavy","timing-distance","timing-speed","timing-actuator",
    "timing-material","timing-sensor-working","timing-result","barrier-state","barrier-obstacle","barrier-history"])
    assert.ok(lab.includes('id="'+id+'"'),"missing "+id);
  assert.equal((lab.match(/data-timing-preset="/g)||[]).length,4);
  assert.equal((lab.match(/data-barrier-event="/g)||[]).length,8);
  assert.match(lab,/<script src="advanced\.js"><\/script>/);
  assert.match(lab,/není bezpečnostním|bezpečnost skutečných zařízení/i);
  assert.match(lab,/ne skutečné řízení pohybu/);
});
test("Timing model calculates travel, reaction, margin, missed sorting and hidden sensor failure",()=>{
  const window={};
  const document={getElementById(){return null},querySelectorAll(){return []}};
  vm.runInNewContext(read("laborator/advanced.js"),{window,document},{timeout:1000});
  const m=window.MER3Lesson01AdvancedModel;
  assert.ok(m&&m.evaluateTiming&&m.transition);
  const base=m.evaluateTiming({distance:0.8,speed:0.4,actuatorDelay:0.25});
  approx(base.travel,2);approx(base.reaction,0.32);approx(base.margin,1.68);
  assert.equal(base.correct,true);assert.equal(base.destination,"KOV");
  const fast=m.evaluateTiming({distance:0.8,speed:3,actuatorDelay:0.25});
  assert.equal(fast.hasTime,false);assert.equal(fast.destination,"OSTATNÍ");assert.equal(fast.correct,false);
  const broken=m.evaluateTiming({distance:0.8,speed:0.4,actuatorDelay:0.25,sensorWorking:false});
  assert.equal(broken.detected,false);assert.equal(broken.correct,false);
  const other=m.evaluateTiming({distance:0.8,speed:3,actuatorDelay:0.25,material:"other",sensorWorking:false});
  assert.equal(other.correct,true);assert.equal(other.destination,"OSTATNÍ");
  assert.equal(m.evaluateTiming({distance:0.8,speed:0,actuatorDelay:0.25}),null);
  assert.equal(m.evaluateTiming({distance:0.8,speed:1,actuatorDelay:-1}),null);
});
test("Barrier model guards closing on obstacle, handles mid-motion obstacle and fault",()=>{
  const window={};const document={getElementById(){return null},querySelectorAll(){return []}};
  vm.runInNewContext(read("laborator/advanced.js"),{window,document},{timeout:1000});
  const {transition,INITIAL}=window.MER3Lesson01AdvancedModel;
  const step=(state,event)=>{const x=transition(state,event);assert.ok(x);return x;};
  let x=step(INITIAL,"OPEN_REQUEST");assert.equal(x.state,"OTEVÍRÁ");
  x=step(x,"OPEN_LIMIT");assert.equal(x.state,"OTEVŘENO");
  x=step(x,"OBSTACLE_ON");assert.equal(x.obstacle,true);
  x=step(x,"CLOSE_REQUEST");assert.equal(x.accepted,false);assert.equal(x.state,"OTEVŘENO");
  x=step(x,"OBSTACLE_OFF");x=step(x,"CLOSE_REQUEST");assert.equal(x.state,"ZAVÍRÁ");
  x=step(x,"OBSTACLE_ON");assert.equal(x.state,"OTEVÍRÁ");
  x=step(x,"FAULT");assert.equal(x.state,"PORUCHA");
  x=step(x,"OPEN_REQUEST");assert.equal(x.accepted,false);
  x=step(x,"SERVICE_RESET");assert.equal(x.accepted,false);
  x=step(x,"OBSTACLE_OFF");x=step(x,"SERVICE_RESET");assert.equal(x.state,"ZAVŘENO");
  assert.equal(transition(INITIAL,"UNKNOWN"),null);
});
test("Printable study, worksheet and test require transfer rather than just definitions",()=>{
  for(const id of ["rozsireni-a","rozsireni-b","rozsireni-c","rozsireni-d"])assert.ok(study.includes('id="'+id+'"'));
  for(const phrase of ["48 W","1,68 s","−0,053 s","21,5 °C","40 týdnů","PORUCHA"])assert.ok(study.includes(phrase),phrase);
  assert.match(study,/window\.print\(\)/);
  assert.equal((worksheet.match(/class="worksheet-task"/g)||[]).length,10);
  assert.match(worksheet,/Celkem <strong>50 bodů<\/strong>/);
  assert.match(worksheet,/id="protokol"/);
  assert.match(worksheet,/0,8 m/);
  assert.match(worksheet,/hysterezi|21,5 °C/);
  assert.match(worksheet,/návratnost/);
  assert.equal((final.match(/data-correct="[0-2]"/g)||[]).length,7);
  assert.equal((final.match(/<textarea /g)||[]).length,2);
  assert.match(final,/0,6 m/);
  assert.match(final,/−0,12 s/);
  assert.match(final,/PORUCHA/);
});
test("Teacher plan explicitly teaches three arcs and maps original ŠVP outcomes",()=>{
  const teacher=fs.readFileSync(path.join(root,"../../../../.github/vyuka/VY_3_01_2026_27.md"),"utf8");
  const standard=fs.readFileSync(path.join(root,"../../../../.github/vyuka/STRUKTURA_LEKCE_3_ROCNIK.md"),"utf8");
  for(const h of ["Hodina 1 (0–45 min)","Hodina 2 (45–90 min)","Hodina 3 (90–135 min)"])assert.ok(teacher.includes(h));
  for(const id of ["MER3-V001","V002","V003","V004","V015"])assert.ok(teacher.includes(id));
  assert.match(teacher,/K REVIZI/);
  assert.match(standard,/jedno téma = tři skutečné hodiny/);
});

test("Worksheet follows basic reasoning before optional protocol, with a demonstrated example",()=>{
  const titles=[
    "Proč automatizujeme?","Nástroj, mechanizace a automatizace",
    "Systém jako černá skříňka","Algoritmus řízení",
    "Pět funkcí mechatronického systému","Signál a energie nejsou totéž",
    "Předpověz a ověř třídění","Časovač, nebo termostat?",
    "Co model dokáže a co ne?","Navrhni parkovací závoru"
  ];
  let last=-1;
  for(const name of titles){
    const i=worksheet.indexOf(name);
    assert.ok(i>last,"order or missing: "+name);
    last=i;
  }
  assert.equal((worksheet.match(/class="worksheet-task"/g)||[]).length,10);
  const pts=[...worksheet.matchAll(/<article class="worksheet-task"><h3>.*?\((\d+) (?:body|bodů)\)/g)].map(x=>Number(x[1]));
  assert.equal(pts.length,10);
  assert.equal(pts.reduce((a,b)=>a+b,0),50);
  assert.match(worksheet,/id="protokol"/);
  assert.match(worksheet,/class="optional-protocol"/);
  assert.match(worksheet,/mimo povinný scénář|není to povinný úkol/i);
  assert.match(worksheet,/Běžná linka/);
  assert.match(worksheet,/Příliš rychlý pás/);
  assert.match(worksheet,/Pomalý pohon/);
  assert.match(worksheet,/Porucha snímače/);
  assert.match(worksheet,/0,8 ÷ 0,4 = 2,00 s/);
  assert.match(worksheet,/2,00 − 0,32 = \+1,68 s/);
  assert.match(worksheet,/naše? časový model nesimuluje/i);
  assert.match(worksheet,/Požadavek otevřít/);
  assert.equal((worksheet.match(/<section\b/g)||[]).length,(worksheet.match(/<\/section>/g)||[]).length);
  assert.equal((worksheet.match(/<details\b/g)||[]).length,(worksheet.match(/<\/details>/g)||[]).length);
});
