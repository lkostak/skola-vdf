"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const root=path.join(__dirname,"../mechatronika/vyuka/3-rocnik/04");
const read=file=>fs.readFileSync(path.join(root,file),"utf8");
const main=read("index.html"),lab=read("laborator/index.html"),study=read("studijni-material/index.html"),
  worksheet=read("pracovni-list/index.html"),final=read("test/index.html");
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,"expected "+a+" ≈ "+b);
function model(){
  const window={},document={getElementById:()=>null,querySelectorAll:()=>[]};
  vm.runInNewContext(read("laborator/advanced.js"),{window,document},{timeout:1000});
  return window.MER3Lesson04AdvancedModel;
}
test("Three full 45-minute lesson arcs and original seven-point structure",()=>{
  for(const id of ["hodina-1","hodina-2","hodina-3"]){
    assert.ok(main.includes('id="'+id+'"'),id);
    assert.ok(main.includes('href="#'+id+'"'),id+" anchor");
  }
  assert.equal((main.match(/class="m-hour-banner"/g)||[]).length,3);
  assert.match(main,/3 × 45 MINUT/);
  assert.equal((main.match(/<details><summary><span>0[1-7]<\/span>/g)||[]).length,7);
  assert.equal((main.match(/class="lesson-predict"/g)||[]).length,4);
  assert.equal((main.match(/class="mer-demo"/g)||[]).length,2);
});
test("Sensor engineering depth includes diagrams, calculations, uncertainty and design",()=>{
  for(const id of ["teplotni-mereni","spinaci-vystup","impulzy-a-chyba","diagnostika","tridici-stanice"])
    assert.ok(main.includes('id="'+id+'"'),id);
  for(const id of ["pt100-fig-title","pt100-fig-desc","pnp-title","pnp-desc","pulse-fig-title","pulse-fig-desc"])
    assert.ok(main.includes('id="'+id+'"'),id);
  assert.equal((main.match(/class="m-technical-figure"/g)||[]).length,3);
  for(const x of ["123,10 Ω","127,10 Ω","70,39 °C","+10,39 °C","300 kPa","24 l/min",
    "PNP","hystereze","135 ot/min","148,5 ot/min","15 ot/min","1,5 ot/min","25 mm"])
    assert.ok(main.includes(x),x);
  assert.match(main,/nikoli návod k zapojení konkrétního převodníku/);
  assert.match(main,/Nejde o univerzální hodnoty skutečných indukčních snímačů/);
});
test("Lab preserves two original shared models and adds D/E/F with wired controls",()=>{
  assert.equal((lab.match(/class="mer-demo"/g)||[]).length,2);
  for(const id of ["experiment-a","experiment-b","experiment-c","experiment-d","experiment-e","experiment-f",
    "pt-temperature","pt-lead","pt-wires","pt-result","hyst-distance","hyst-result","hyst-history",
    "pulse-rpm","pulse-ppr","pulse-window","pulse-phase","pulse-missed","pulse-extra","pulse-result"])
    assert.ok(lab.includes('id="'+id+'"'),id);
  assert.equal((lab.match(/data-pt-preset="/g)||[]).length,3);
  assert.equal((lab.match(/data-hyst-preset="/g)||[]).length,3);
  assert.equal((lab.match(/data-pulse-preset="/g)||[]).length,4);
  assert.match(lab,/<script src="advanced\.js"><\/script>/);
  assert.match(lab,/není zvolena|nejsou katalogové parametry/);
});
test("Pt100 linear teaching model computes lead errors and validates range",()=>{
  const {pt100}=model();
  const a=pt100(60,2,"2");near(a.trueResistance,123.1);near(a.measuredResistance,127.1);
  near(a.indicatedTemperature,70.3896103896);near(a.error,10.3896103896);
  const b=pt100(60,2,"4");near(b.indicatedTemperature,60);near(b.error,0);
  const c=pt100(60,.5,"2");near(c.indicatedTemperature,62.5974025974);
  assert.equal(pt100(120,2,"2"),null);
  assert.equal(pt100(60,-1,"2"),null);
  assert.equal(pt100(60,2,"3"),null);
});
test("Hysteresis retains state in deadband and switches at exact thresholds",()=>{
  const {hysteresis}=model();
  let m=hysteresis(false,9);assert.equal(m.next,false);
  m=hysteresis(false,8);assert.equal(m.next,true);
  m=hysteresis(m.next,9);assert.equal(m.next,true);
  m=hysteresis(m.next,10);assert.equal(m.next,false);
  assert.equal(hysteresis(false,7).next,true);
  assert.equal(hysteresis(true,11).next,false);
  assert.equal(hysteresis(true,-1),null);
  assert.equal(hysteresis(false,9,10,8),null);
});
test("Pulse model counts whole edges, phase and missing/false pulses",()=>{
  const {pulses}=model();
  const ideal=pulses(150,20,.2,.5);near(ideal.expected,10);assert.equal(ideal.counted,10);
  near(ideal.estimate,150);near(ideal.resolution,15);
  const lost=pulses(150,20,.2,.5,1,0);assert.equal(lost.counted,9);near(lost.estimate,135);
  const added=pulses(150,20,.2,.5,0,1);near(added.estimate,165);
  const long=pulses(150,20,2,.5,1,0);assert.equal(long.counted,99);
  near(long.estimate,148.5);near(long.resolution,1.5);
  assert.equal(pulses(30,1,1,0).counted,0);
  assert.equal(pulses(30,1,1,.5).counted,1);
  assert.equal(pulses(150,20,0,.5),null);
  assert.equal(pulses(150,20,1,1),null);
  assert.equal(pulses(150,20,1,.5,-1),null);
});
test("Interactive model presets and controls render correctly",()=>{
  const ids=["pt-temperature","pt-lead","pt-wires","pt-temperature-label","pt-lead-label",
    "pt-result","pt-true-resistance","pt-measured-resistance","pt-error","pt-explanation",
    "hyst-distance","hyst-distance-label","hyst-result","hyst-history-state","hyst-explanation","hyst-history","hyst-reset",
    "pulse-rpm","pulse-ppr","pulse-window","pulse-phase","pulse-missed","pulse-extra","pulse-result",
    "pulse-rpm-label","pulse-phase-label","pulse-missed-label","pulse-extra-label","pulse-expected",
    "pulse-count","pulse-resolution","pulse-explanation"];
  const elements=Object.fromEntries(ids.map(id=>[id,{id,value:"",textContent:"",children:[],handlers:{},attrs:{},
    addEventListener(ev,fn){this.handlers[ev]=fn;},appendChild(x){this.children.push(x);},
    removeChild(x){this.children.shift();},setAttribute(k,v){this.attrs[k]=v;}}]));
  Object.defineProperty(elements["hyst-history"],"firstElementChild",{get(){return this.children[0]}});
  const initial={"pt-temperature":"60","pt-lead":"2","pt-wires":"2","hyst-distance":"15",
    "pulse-rpm":"150","pulse-ppr":"20","pulse-window":"0.2","pulse-phase":"0.5",
    "pulse-missed":"0","pulse-extra":"0"};
  for(const [id,value] of Object.entries(initial))elements[id].value=value;
  const buttons=(attribute,values)=>values.map(v=>({dataset:{[attribute]:v},handlers:{},addEventListener(ev,fn){this.handlers[ev]=fn;}}));
  const pt=buttons("ptPreset",["two","four","short"]);
  const hyst=buttons("hystPreset",["off","on","release"]);
  const pulse=buttons("pulsePreset",["ideal","missed","long","low"]);
  const document={getElementById:id=>elements[id]||null,createElement:()=>({textContent:""}),
    querySelectorAll:sel=>sel==="[data-pt-preset]"?pt:sel==="[data-hyst-preset]"?hyst:
      sel==="[data-pulse-preset]"?pulse:[]};
  const window={};
  vm.runInNewContext(read("laborator/advanced.js"),{window,document,Intl},{timeout:1000});
  assert.match(elements["pt-result"].textContent,/70,39 °C/);
  pt[1].handlers.click();assert.match(elements["pt-result"].textContent,/60,00 °C/);
  pt[2].handlers.click();assert.match(elements["pt-result"].textContent,/62,60 °C/);
  hyst[0].handlers.click();assert.match(elements["hyst-result"].textContent,/VYPNUTO/);
  hyst[1].handlers.click();assert.match(elements["hyst-result"].textContent,/SEPNUTO/);
  hyst[2].handlers.click();assert.match(elements["hyst-result"].textContent,/VYPNUTO/);
  assert.match(elements["pulse-result"].textContent,/150,0 ot\/min/);
  pulse[1].handlers.click();assert.match(elements["pulse-result"].textContent,/135,0 ot\/min/);
  pulse[2].handlers.click();assert.match(elements["pulse-result"].textContent,/148,5 ot\/min/);
  pulse[3].handlers.click();assert.match(elements["pulse-count"].textContent,/1/);
});
test("Five-view rigor and teacher standard remain consistent",()=>{
  for(const id of ["studium-pt100","studium-tlak-prutok","studium-pnp","studium-encoder","studium-diagnostika"])
    assert.ok(study.includes('id="'+id+'"'),id);
  assert.match(study,/window\.print\(\)/);
  assert.equal((worksheet.match(/class="worksheet-task"/g)||[]).length,10);
  assert.match(worksheet,/Celkem 50 bodů/);
  assert.match(worksheet,/id="protokol"/);
  assert.equal((final.match(/data-correct="[0-2]"/g)||[]).length,7);
  assert.equal((final.match(/<textarea /g)||[]).length,2);
  for(const x of ["PNP","135 ot/min","15 ot/min","127,10 Ω","70,39 °C"])
    assert.ok(final.includes(x),x);
  const teacher=fs.readFileSync(path.join(root,"../../../../.github/vyuka/VY_3_04_2026_27.md"),"utf8");
  const standard=fs.readFileSync(path.join(root,"../../../../.github/vyuka/STRUKTURA_LEKCE_3_ROCNIK.md"),"utf8");
  for(const h of ["Hodina 1 (0–45 min)","Hodina 2 (45–90 min)","Hodina 3 (90–135 min)"])assert.ok(teacher.includes(h));
  for(const x of ["MER3-U02","MER3-V006"])assert.ok(teacher.includes(x));
  assert.match(teacher,/K REVIZI/);
  assert.match(standard,/Čtvrtý pilot: téma 04 · po revizi hloubky/);
});
