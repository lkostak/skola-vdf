"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const root=path.join(__dirname,"../mechatronika/vyuka/3-rocnik/02");
const read=file=>fs.readFileSync(path.join(root,file),"utf8");
const main=read("index.html"),lab=read("laborator/index.html");
const study=read("studijni-material/index.html"),worksheet=read("pracovni-list/index.html"),final=read("test/index.html");
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,"expected "+a+" ≈ "+b);
function model(){
  const window={};
  const document={getElementById(){return null},querySelectorAll(){return []}};
  vm.runInNewContext(read("laborator/advanced.js"),{window,document},{timeout:1000});
  return window.MER3Lesson02AdvancedModel;
}
test("Three complete 45-minute lesson arcs and original seven-point structure",()=>{
  for(const id of ["hodina-1","hodina-2","hodina-3"]){
    assert.ok(main.includes('id="'+id+'"'),id);
    assert.ok(main.includes('href="#'+id+'"'),id+" anchor");
  }
  assert.equal((main.match(/class="m-hour-banner"/g)||[]).length,3);
  assert.match(main,/3 × 45 MINUT/);
  assert.match(main,/Na konci:/);
  assert.match(main,/Co bude při obhajobě hodnoceno/);
  assert.equal((main.match(/<details><summary><span>0[1-7]<\/span>/g)||[]).length,7);
});
test("Robot, CNC and ABS each have an accessible technical diagram, worked calculation and prediction",()=>{
  for(const id of ["robotika-v-praxi","cnc-souradnice","abs-prokluz","balici-navrh"])
    assert.ok(main.includes('id="'+id+'"'),id);
  for(const id of ["robot-axes-title","robot-axes-desc","cnc-path-title","cnc-path-desc","abs-loop-title","abs-loop-desc"])
    assert.ok(main.includes('id="'+id+'"'),id);
  assert.equal((main.match(/class="m-technical-figure"/g)||[]).length,3);
  for(const x of ["4,5 s","800 cyklů/h","600 cyklů/h","G90","G91","46,18 mm","9,24 s","10 %","70 %","λ = (v − rω) / v","500 kusů/h"])
    assert.ok(main.includes(x),x);
  assert.match(main,/není to skutečný univerzální práh ABS/i);
  assert.match(main,/nejsou bezpečným programem pro skutečný stroj/i);
});
test("Laboratory adds three advanced experiments while preserving original two",()=>{
  for(const id of ["robot-takt","cnc-lab","abs-slip","cycle-distance","cycle-speed","cycle-grip","cycle-release",
    "cycle-overhead","cycle-util","cycle-result","cnc-mode","cnc-x","cnc-y","cnc-position",
    "cnc-path-line","cnc-path-dot","cnc-history","slip-speed","slip-omega","slip-radius","slip-abs","slip-result"])
    assert.ok(lab.includes('id="'+id+'"'),id);
  assert.equal((lab.match(/data-cycle-preset="/g)||[]).length,3);
  assert.equal((lab.match(/data-cnc-preset="/g)||[]).length,2);
  assert.equal((lab.match(/data-slip-preset="/g)||[]).length,4);
  assert.match(lab,/<script src="advanced\.js"><\/script>/);
  assert.equal((lab.match(/class="mer-demo"/g)||[]).length,2);
  assert.match(lab,/Nejde o spustitelný program obrábění/);
  assert.match(lab,/není zvolena pro konkrétního výrobce|nikoli převzata z konkrétního ABS/);
});
test("Robot cycle model computes takt and throughput, rejects invalid inputs",()=>{
  const {calculateCycle}=model();
  const base=calculateCycle({distance:.6,speed:.4,grip:.7,release:.5,overhead:.3,utilization:75});
  near(base.travel,3);near(base.cycle,4.5);near(base.theoretical,800);near(base.effective,600);
  const slow=calculateCycle({distance:.6,speed:.2,grip:.7,release:.5,overhead:.3,utilization:75});
  near(slow.cycle,7.5);near(slow.theoretical,480);near(slow.effective,360);
  assert.equal(calculateCycle({distance:.6,speed:0,grip:.7,release:.5,overhead:.3,utilization:75}),null);
  assert.equal(calculateCycle({distance:.6,speed:.4,grip:.7,release:.5,overhead:.3,utilization:120}),null);
});
test("CNC G90/G91 interpreter handles coordinate modes, geometry and bounds",()=>{
  const {applyMove}=model();
  let current={x:0,y:0};
  const a=applyMove(current,"G90",20,0);current=a;
  const b=applyMove(current,"G90",20,15);current=b;
  const c=applyMove(current,"G91",-5,10);
  assert.equal(c.accepted,true);assert.equal(c.x,15);assert.equal(c.y,25);
  near(a.length,20);near(b.length,15);near(c.length,Math.sqrt(125));
  near(a.length+b.length+c.length,46.18033988749895);
  const wrong=applyMove(b,"G90",-5,10);
  assert.equal(wrong.x,-5);assert.equal(wrong.y,10);
  const out=applyMove(b,"G91",30,0);
  assert.equal(out.accepted,false);assert.equal(out.x,20);
  assert.equal(applyMove(b,"G80",0,0),null);
  assert.equal(applyMove(b,"G91",Infinity,0),null);
});
test("ABS slip model calculates wheel speed, flags risk and avoids false physical claims",()=>{
  const {calculateSlip}=model();
  const normal=calculateSlip({speed:20,omega:60,radius:.3,absOn:true});
  near(normal.wheelSpeed,18);near(normal.slip,.1);assert.equal(normal.risk,false);
  const risk=calculateSlip({speed:20,omega:20,radius:.3,absOn:true});
  near(risk.wheelSpeed,6);near(risk.slip,.7);assert.equal(risk.risk,true);
  assert.match(risk.decision,/snížit tlak/);
  const off=calculateSlip({speed:20,omega:20,radius:.3,absOn:false});
  assert.equal(off.risk,true);assert.match(off.decision,/Bez korekce ABS/);
  const locked=calculateSlip({speed:20,omega:0,radius:.3,absOn:true});near(locked.slip,1);
  const outside=calculateSlip({speed:10,omega:60,radius:.3,absOn:true});
  assert.equal(outside.outsideBraking,true);assert.match(outside.decision,/Mimo model/);
  assert.equal(calculateSlip({speed:0,omega:0,radius:.3,absOn:true}),null);
});
test("Advanced model UI can render, respond to presets and update CNC path",()=>{
  const ids=["cycle-distance","cycle-speed","cycle-grip","cycle-release","cycle-overhead","cycle-util",
    "cycle-result","cycle-distance-label","cycle-speed-label","cycle-grip-label","cycle-release-label",
    "cycle-overhead-label","cycle-util-label","cycle-travel","cycle-time","cycle-theoretical","cycle-explanation",
    "cnc-mode","cnc-x","cnc-y","cnc-position","cnc-last-length","cnc-total-length","cnc-step-count",
    "cnc-message","cnc-history","cnc-path-line","cnc-path-dot","cnc-execute","cnc-reset",
    "slip-speed","slip-omega","slip-radius","slip-abs","slip-result","slip-speed-label",
    "slip-omega-label","slip-radius-label","slip-wheel-speed","slip-value","slip-decision","slip-explanation"];
  const elements=Object.fromEntries(ids.map(id=>[id,{id,value:"",checked:true,textContent:"",children:[],
    handlers:{},attrs:{},addEventListener(ev,fn){this.handlers[ev]=fn;},
    appendChild(x){this.children.push(x);},removeChild(x){this.children.shift();},
    setAttribute(k,v){this.attrs[k]=v;}}]));
  Object.defineProperty(elements["cnc-history"],"firstElementChild",{get(){return this.children[0]}});
  const initial={"cycle-distance":".6","cycle-speed":".4","cycle-grip":".7","cycle-release":".5",
    "cycle-overhead":".3","cycle-util":"75","cnc-mode":"G90","cnc-x":"20","cnc-y":"0",
    "slip-speed":"20","slip-omega":"60","slip-radius":".3"};
  for(const [id,value] of Object.entries(initial))elements[id].value=value;
  const buttons=(attribute,values)=>values.map(v=>({dataset:{[attribute]:v},handlers:{},addEventListener(ev,fn){this.handlers[ev]=fn;}}));
  const cycle=buttons("cyclePreset",["normal","slow","long"]);
  const cnc=buttons("cncPreset",["correct","wrong"]);
  const slip=buttons("slipPreset",["normal","risk","locked","off"]);
  const document={getElementById:id=>elements[id]||null,createElement:()=>({textContent:""}),
    querySelectorAll:sel=>sel==="[data-cycle-preset]"?cycle:sel==="[data-cnc-preset]"?cnc:sel==="[data-slip-preset]"?slip:[]};
  const window={};
  vm.runInNewContext(read("laborator/advanced.js"),{window,document,Intl},{timeout:1000});
  assert.match(elements["cycle-result"].textContent,/600 kusů\/h/);
  cycle[1].handlers.click();assert.match(elements["cycle-result"].textContent,/360 kusů\/h/);
  cnc[0].handlers.click();assert.match(elements["cnc-position"].textContent,/X15 Y25/);
  assert.equal(elements["cnc-step-count"].textContent,"3");
  assert.ok(elements["cnc-path-line"].attrs.points.split(" ").length===4);
  cnc[1].handlers.click();assert.match(elements["cnc-position"].textContent,/X-5 Y10/);
  slip[1].handlers.click();assert.match(elements["slip-result"].textContent,/70,0 %/);
  slip[3].handlers.click();assert.match(elements["slip-decision"].textContent,/Bez korekce ABS/);
});
test("Printable resources, final test and teacher plan match increased difficulty",()=>{
  for(const id of ["studium-robot","studium-cnc","studium-abs","studium-navrh"])assert.ok(study.includes('id="'+id+'"'));
  for(const x of ["4,5 s","600 kusů/h","46,18 mm","9,24 s","70 %","G90","G91"])assert.ok(study.includes(x),x);
  assert.match(study,/window\.print\(\)/);
  assert.equal((worksheet.match(/class="worksheet-task"/g)||[]).length,10);
  assert.match(worksheet,/Celkem 50 bodů/);
  assert.match(worksheet,/id="protokol"/);
  assert.match(worksheet,/0,30 m/);
  assert.match(worksheet,/G91/);
  assert.match(worksheet,/500 kusů\/h/);
  assert.equal((final.match(/data-correct="[0-2]"/g)||[]).length,7);
  assert.equal((final.match(/<textarea /g)||[]).length,2);
  assert.match(final,/70 %/);
  assert.match(final,/600 kusů\/h/);
  const teacher=fs.readFileSync(path.join(root,"../../../../.github/vyuka/VY_3_02_2026_27.md"),"utf8");
  const standard=fs.readFileSync(path.join(root,"../../../../.github/vyuka/STRUKTURA_LEKCE_3_ROCNIK.md"),"utf8");
  for(const h of ["Hodina 1 (0–45 min)","Hodina 2 (45–90 min)","Hodina 3 (90–135 min)"])assert.ok(teacher.includes(h));
  for(const x of ["MER3-V004","MER3-V005","MER3-V015","MER3-V039"])assert.ok(teacher.includes(x));
  assert.match(teacher,/K REVIZI/);
  assert.match(standard,/Druhý pilot: téma 02 · po revizi hloubky/);
});
