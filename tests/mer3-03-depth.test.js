"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const root=path.join(__dirname,"../mechatronika/vyuka/3-rocnik/03");
const read=file=>fs.readFileSync(path.join(root,file),"utf8");
const main=read("index.html"),lab=read("laborator/index.html");
const study=read("studijni-material/index.html"),worksheet=read("pracovni-list/index.html"),final=read("test/index.html");
const near=(a,b,tol=1e-6)=>assert.ok(Math.abs(a-b)<tol,"expected "+a+" ≈ "+b);
function model(){
  const window={},document={getElementById(){return null},querySelectorAll(){return []}};
  vm.runInNewContext(read("laborator/advanced.js"),{window,document},{timeout:1000});
  return window.MER3Lesson03AdvancedModel;
}
test("Three complete 45-minute arcs, three accessible diagrams and original seven-point structure",()=>{
  for(const id of ["hodina-1","hodina-2","hodina-3"]){
    assert.ok(main.includes('id="'+id+'"'),id);
    assert.ok(main.includes('href="#'+id+'"'),id+" link");
  }
  assert.equal((main.match(/class="m-hour-banner"/g)||[]).length,3);
  assert.match(main,/3 × 45 MINUT/);
  assert.equal((main.match(/<details><summary><span>0[1-7]<\/span>/g)||[]).length,7);
  for(const id of ["elektricky-obvod","pneumaticky-rozvadec","hydraulicky-prutok","volba-pohonu"])
    assert.ok(main.includes('id="'+id+'"'),id);
  for(const id of ["elec-path-title","elec-path-desc","pneu-path-title","pneu-path-desc","hyd-path-title","hyd-path-desc"])
    assert.ok(main.includes('id="'+id+'"'),id);
  assert.equal((main.match(/class="m-technical-figure"/g)||[]).length,3);
  for(const x of ["2,4 W","48 W","36 W","5/2","483 N","415 N","6 434 N","82,9 mm/s","2,41 s","533 W","200 mm"])
    assert.ok(main.includes(x),x);
  assert.match(main,/Na konci:/);
  assert.match(main,/nejsou normové|nikoli úplný normový|nikoli elektrický výkres/);
});
test("Laboratory retains original models and adds electric, pneumatic and hydraulic experiments",()=>{
  for(const id of ["electric-lab","pneumatic-lab","hydraulic-lab",
    "electric-command","electric-permit","electric-supply","electric-coil","electric-motor","electric-efficiency",
    "electric-result","pneumatic-pressure","pneumatic-diameter","pneumatic-rod","pneumatic-air",
    "pneumatic-result","pneumatic-chamber-a","pneumatic-chamber-b",
    "hydraulic-pressure","hydraulic-flow","hydraulic-diameter","hydraulic-stroke","hydraulic-result"])
    assert.ok(lab.includes('id="'+id+'"'),id);
  assert.equal((lab.match(/class="mer-demo"/g)||[]).length,2);
  assert.equal((lab.match(/data-electric-preset="/g)||[]).length,4);
  assert.equal((lab.match(/data-pneumatic-preset="/g)||[]).length,4);
  assert.equal((lab.match(/data-pneumatic-direction="/g)||[]).length,2);
  assert.equal((lab.match(/data-hydraulic-preset="/g)||[]).length,4);
  assert.match(lab,/<script src="advanced\.js"><\/script>/);
  assert.match(lab,/nenahrazují bezpečnostní návrh/);
  assert.match(lab,/není bezpečnostní funkcí/);
  assert.match(lab,/neprokazuje bezpečné zastavení|nelze z toho odvozovat bezpečné zastavení/i);
});
test("Electric DC model separates coil and motor power, operating conditions and efficiency",()=>{
  const {calculateElectric}=model();
  const base={voltage:24,coilCurrent:.1,motorCurrent:2,efficiency:.75,
    command:true,permit:true,supply:true};
  const m=calculateElectric(base);
  near(m.coilPower,2.4);near(m.motorPower,48);near(m.shaftPower,36);near(m.actualPower,50.4);
  assert.equal(m.coilOn,true);assert.equal(m.motorOn,true);
  const noSupply=calculateElectric({...base,supply:false});
  assert.equal(noSupply.coilOn,true);assert.equal(noSupply.motorOn,false);near(noSupply.actualPower,2.4);
  const stop=calculateElectric({...base,command:false});
  assert.equal(stop.coilOn,false);assert.equal(stop.motorOn,false);near(stop.actualPower,0);
  const blocked=calculateElectric({...base,permit:false});
  assert.equal(blocked.motorOn,false);
  assert.equal(calculateElectric({...base,efficiency:1.5}),null);
  assert.equal(calculateElectric({...base,voltage:NaN}),null);
});
test("Pneumatic model uses piston annulus on rod side and handles air supply",()=>{
  const {calculatePneumatic}=model();
  const base={pressureBar:6,pistonMm:32,rodMm:12,direction:"extend",airOn:true};
  const m=calculatePneumatic(base);
  near(m.extendForce,482.5486315913922,1e-5);
  near(m.retractForce,414.6902302785954,1e-5);
  near(m.difference,67.8584013127968,1e-5);
  assert.match(m.path,/P → A/);
  const retract=calculatePneumatic({...base,direction:"retract"});
  near(retract.selectedIdealForce,m.retractForce);assert.match(retract.path,/P → B/);
  const largerRod=calculatePneumatic({...base,rodMm:20});
  near(largerRod.extendForce,m.extendForce);near(largerRod.retractForce,294.0530723683274,1e-5);
  const noAir=calculatePneumatic({...base,airOn:false});
  near(noAir.modelAvailableForce,0);
  assert.equal(calculatePneumatic({...base,rodMm:32}),null);
  assert.equal(calculatePneumatic({...base,direction:"hold"}),null);
});
test("Hydraulic model correctly computes force, flow, velocity, stroke and power",()=>{
  const {calculateHydraulic}=model();
  const base={pressureBar:80,flowLpm:4,diameterMm:32,strokeMm:200};
  const m=calculateHydraulic(base);
  near(m.pressurePa,8e6);near(m.flowM3s,4/60000);
  near(m.force,6433.981754551896,1e-5);
  near(m.speed*1000,82.89319952702884,1e-5);
  near(m.time,2.412743157956961,1e-5);
  near(m.power,533.3333333333334,1e-5);
  const twiceFlow=calculateHydraulic({...base,flowLpm:8});
  near(twiceFlow.force,m.force);near(twiceFlow.speed/m.speed,2);near(twiceFlow.time/m.time,.5);
  const twiceDiameter=calculateHydraulic({...base,diameterMm:64});
  near(twiceDiameter.force/m.force,4);near(twiceDiameter.speed/m.speed,.25);
  near(twiceDiameter.time/m.time,4);
  const halfPressure=calculateHydraulic({...base,pressureBar:40});
  near(halfPressure.force/m.force,.5);near(halfPressure.speed/m.speed,1);
  assert.equal(calculateHydraulic({...base,flowLpm:0}),null);
  assert.equal(calculateHydraulic({...base,diameterMm:-1}),null);
});
test("Advanced model UI responds to controls and presets without relying on real hardware",()=>{
  const ids=["electric-command","electric-permit","electric-supply","electric-coil","electric-motor",
    "electric-efficiency","electric-result","electric-coil-label","electric-motor-label",
    "electric-efficiency-label","electric-coil-power","electric-motor-power","electric-shaft-power",
    "electric-actual-power","electric-explanation","pneumatic-pressure","pneumatic-diameter",
    "pneumatic-rod","pneumatic-air","pneumatic-result","pneumatic-pressure-label",
    "pneumatic-diameter-label","pneumatic-rod-label","pneumatic-area","pneumatic-extend-force",
    "pneumatic-retract-force","pneumatic-force-difference","pneumatic-path",
    "pneumatic-explanation","pneumatic-chamber-a","pneumatic-chamber-b",
    "hydraulic-pressure","hydraulic-flow","hydraulic-diameter","hydraulic-stroke",
    "hydraulic-result","hydraulic-pressure-label","hydraulic-flow-label","hydraulic-diameter-label",
    "hydraulic-stroke-label","hydraulic-force","hydraulic-speed","hydraulic-time",
    "hydraulic-power","hydraulic-explanation"];
  const elements=Object.fromEntries(ids.map(id=>[id,{id,value:"",checked:true,textContent:"",
    handlers:{},attrs:{},addEventListener(ev,fn){this.handlers[ev]=fn;},
    setAttribute(k,v){this.attrs[k]=v;}}]));
  const initial={"electric-coil":"0.1","electric-motor":"2","electric-efficiency":"75",
    "pneumatic-pressure":"6","pneumatic-diameter":"32","pneumatic-rod":"12",
    "hydraulic-pressure":"80","hydraulic-flow":"4","hydraulic-diameter":"32","hydraulic-stroke":"200"};
  for(const [id,value] of Object.entries(initial))elements[id].value=value;
  const buttons=(attribute,values)=>values.map(v=>({dataset:{[attribute]:v},handlers:{},attrs:{},
    addEventListener(ev,fn){this.handlers[ev]=fn;},setAttribute(k,v){this.attrs[k]=v;}}));
  const elec=buttons("electricPreset",["run","no-supply","stop","blocked"]);
  const pneu=buttons("pneumaticPreset",["extend","retract","low","off"]);
  const direction=buttons("pneumaticDirection",["extend","retract"]);
  const hyd=buttons("hydraulicPreset",["base","double-flow","double-diameter","half-pressure"]);
  const document={getElementById:id=>elements[id]||null,querySelectorAll:sel=>
    sel==="[data-electric-preset]"?elec:sel==="[data-pneumatic-preset]"?pneu:
    sel==="[data-pneumatic-direction]"?direction:sel==="[data-hydraulic-preset]"?hyd:[]};
  const window={};
  vm.runInNewContext(read("laborator/advanced.js"),{window,document,Intl},{timeout:1000});
  assert.match(elements["electric-result"].textContent,/motor v chodu/);
  assert.match(elements["electric-motor-power"].textContent,/48 W/);
  elec[1].handlers.click();assert.match(elements["electric-result"].textContent,/motor bez napájení/);
  elec[2].handlers.click();assert.match(elements["electric-result"].textContent,/Cívka rozepnutá/);
  pneu[1].handlers.click();assert.match(elements["pneumatic-result"].textContent,/Zasouvání/);
  assert.equal(direction[1].attrs["aria-pressed"],"true");
  elements["pneumatic-rod"].value="20";elements["pneumatic-rod"].handlers.input();
  assert.match(elements["pneumatic-retract-force"].textContent,/294 N/);
  pneu[3].handlers.click();assert.match(elements["pneumatic-result"].textContent,/modelově 0 N/);
  hyd[1].handlers.click();assert.match(elements["hydraulic-speed"].textContent,/165,8 mm\/s/);
  hyd[2].handlers.click();assert.match(elements["hydraulic-force"].textContent,/25\\s736 N/);
});
test("Study material, 50-point worksheet, final test and teacher plan match increased depth",()=>{
  for(const id of ["studium-elektrika","studium-pneumatika","studium-hydraulika","studium-navrh"])
    assert.ok(study.includes('id="'+id+'"'),id);
  for(const x of ["2,4 W","48 W","36 W","415 N","294 N","6 434 N","82,9 mm/s","2,41 s","533 W"])
    assert.ok(study.includes(x),x);
  assert.match(study,/window\.print\(\)/);
  assert.equal((worksheet.match(/class="worksheet-task"/g)||[]).length,10);
  assert.match(worksheet,/Celkem 50 bodů/);
  assert.match(worksheet,/id="protokol"/);
  for(const x of ["0,10 A","5\/2","F = p × (A − Aᵣ)","v = Q\/A","300 N"])assert.ok(worksheet.includes(x),x);
  assert.equal((final.match(/data-correct="[0-2]"/g)||[]).length,7);
  assert.equal((final.match(/<textarea /g)||[]).length,2);
  for(const x of ["2,4 W","415 N","82,9 mm/s","533 W"])assert.ok(final.includes(x),x);
  const teacher=fs.readFileSync(path.join(root,"../../../../.github/vyuka/VY_3_03_2026_27.md"),"utf8");
  const standard=fs.readFileSync(path.join(root,"../../../../.github/vyuka/STRUKTURA_LEKCE_3_ROCNIK.md"),"utf8");
  for(const h of ["Hodina 1 (0–45 min)","Hodina 2 (45–90 min)","Hodina 3 (90–135 min)"])assert.ok(teacher.includes(h));
  for(const x of ["MER3-U02","MER3-V005","K REVIZI"])assert.ok(teacher.includes(x));
  assert.match(standard,/Třetí pilot: téma 03 · po revizi hloubky/);
});
