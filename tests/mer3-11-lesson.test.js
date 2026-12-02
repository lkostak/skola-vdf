"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const root=path.join(__dirname,"../mechatronika/vyuka/3-rocnik/11");
const read=file=>fs.readFileSync(path.join(root,file),"utf8");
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
const model=()=>{
 const win={};vm.runInNewContext(read("lesson.js"),{window:win,document:{querySelectorAll:()=>[]}},{timeout:2000});
 assert.ok(win.MER3Lesson11Model);return win.MER3Lesson11Model;
};
test("All five topic 11 pages are real self-contained resources with consistent navigation",()=>{
 for(let i=0;i<views.length;i++){
  const html=pages[i],ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.match(html,/class="lesson-tabs"/,views[i]);
  for(const name of ["Výklad","Laboratoř","Studijní materiál","Pracovní list","Test"])
   assert.ok(html.includes(name),views[i]+" "+name);
  assert.equal((html.match(/aria-current="page"/g)||[]).length,1,views[i]);
  assert.equal(new Set(ids).size,ids.length,"no duplicate IDs "+views[i]);
  assert.equal((html.match(/<section\b/g)||[]).length,(html.match(/<\/section>/g)||[]).length);
  for(const [,anchor] of html.matchAll(/href="#([^"]+)"/g))
   assert.ok(ids.includes(anchor),views[i]+" missing #"+anchor);
  for(const [,url] of html.matchAll(/\bhref="([^"]+)"/g)){
   if(url.startsWith("#")||url.startsWith("http")||url.startsWith("mailto:"))continue;
   const file=url.split("#")[0].split("?")[0];
   if(file)assert.ok(fs.existsSync(path.resolve(root,path.dirname(views[i]),file)),views[i]+" broken href "+url);
  }
  assert.ok(html.includes('data-lesson="11"'),views[i]);
  assert.ok(!html.includes("../lesson-page.js"),"no old generic outline");
 }
});
test("Topic 11 retains full 3 x 45 min five-view detailed pedagogical scaffold",()=>{
 const main=pages[0];
 for(const item of ["mer-hero","mer-opening","lesson-goals","mer-hour-map","lesson-outline","mer-contents","mer-hour-banner","lesson-check","mer-summary"])
  assert.match(main,new RegExp('class="'+item+'"'),item);
 const layouts=html=>[...html.matchAll(/<(?:header|section) class="([^"]+)"/g)].map(m=>m[1]);
 const ref=fs.readFileSync(path.join(root,"../10/index.html"),"utf8");
 assert.ok(layouts(ref).length>=layouts(main).length,'other lessons may contain additional textbook sections without changing topic 11');
 assert.equal(layouts(main).filter(x=>x==="mer-deep").length,layouts(ref).filter(x=>x==="mer-deep").length);
 assert.equal((main.match(/class="outline-answer"/g)||[]).length,7);
 assert.equal((main.match(/class="mer-hour-banner"/g)||[]).length,3);
 assert.equal((main.match(/class="mer-section"/g)||[]).length,7);
 assert.equal((main.match(/class="mer-deep"/g)||[]).length,4);
 assert.equal((main.match(/class="mer-model"/g)||[]).length,4);
 assert.equal((main.match(/data-answer=/g)||[]).length,4);
 assert.ok(main.indexOf('id="hodina-1"')<main.indexOf('id="hodina-2"'));
 assert.ok(main.indexOf('id="hodina-2"')<main.indexOf('id="hodina-3"'));
 for(const label of ["struktura","rozdil","instrukce","podpora","adc","casovani","navrh","vyvoj","diagnostika"])
  assert.ok(main.includes('id="'+label+'"'),label);
 assert.match(main,/135 MINUT/);
});
test("Toy CPU advances exact pseudoinstruction state; changed sensor is not sampled before READ",()=>{
 const m=model();let cpu=m.initialCpu();
 assert.equal(cpu.pc,0);assert.equal(cpu.acc,0);assert.equal(cpu.out,0);
 let step=m.cpuStep(cpu,0);assert.equal(step.opcode,"READ");cpu=step.after;
 assert.equal(cpu.acc,0);assert.equal(cpu.pc,1);
 step=m.cpuStep(cpu,1);assert.equal(step.opcode,"TEST");cpu=step.after;
 assert.equal(cpu.flag,0);assert.equal(cpu.acc,0);
 step=m.cpuStep(cpu,1);assert.equal(step.opcode,"WRITE");cpu=step.after;
 assert.equal(cpu.out,0);
 step=m.cpuStep(cpu,1);assert.equal(step.opcode,"JUMP");cpu=step.after;
 assert.equal(cpu.pc,0);
 cpu=m.cpuStep(cpu,1).after;assert.equal(cpu.acc,1);
 cpu=m.cpuStep(cpu,1).after;assert.equal(cpu.flag,1);
 cpu=m.cpuStep(cpu,1).after;assert.equal(cpu.out,1);assert.equal(cpu.steps,7);
 assert.equal(m.cpuStep({...cpu,pc:4},1),null);
 assert.equal(m.cpuStep(cpu,2),null);
});
test("Platform profiles preserve actual Uno Rev3 / original RP2040 Pico differences",()=>{
 const m=model(),uno=m.getPlatform("uno"),pico=m.getPlatform("pico"),pi=m.getPlatform("pi");
 assert.equal(uno.ram,2048);assert.match(uno.chip,/ATmega328P/);
 assert.match(uno.logic,/5 V/);assert.match(uno.flash,/32 KB/);
 assert.equal(pico.ram,264*1024);assert.match(pico.chip,/Cortex-M0/);
 assert.match(pico.logic,/3,3 V/);assert.match(pico.flash,/externí Flash/);
 assert.match(pi.kind,/SBC/);assert.match(pi.system,/Linux/);
 assert.equal(m.getPlatform("unknown"),null);
 assert.equal(m.choosePlatform("light").id,"uno");
 assert.equal(m.choosePlatform("capture").id,"pico");
 assert.equal(m.choosePlatform("vision").id,"pi");
 assert.equal(m.choosePlatform("invalid"),null);
});
test("10-bit Uno ADC cutoff is inclusive; PWM 75 percent has 15 of 20 time slots",()=>{
 const m=model();
 assert.equal(m.adcControl(599).active,false);assert.equal(m.adcControl(599).duty,0);
 assert.equal(m.adcControl(600).active,true);assert.equal(m.adcControl(600).duty,75);
 assert.equal(m.adcControl(0).volts,0);assert.equal(m.adcControl(1023).volts,5);
 assert.equal(m.adcControl(600).pwm.filter(Boolean).length,15);
 assert.equal(m.adcControl(400).pwm.filter(Boolean).length,0);
 assert.equal(m.adcControl(-1),null);assert.equal(m.adcControl(1024),null);
 assert.equal(m.adcControl(600,1024),null);
});
test("Polling samples only at t=0,3,6; ideal capture can see other pulses",()=>{
 const m=model();
 for(let t=0;t<=8;t++){
  const r=m.capturePulse(t);
  assert.equal(r.pollCaptured,[0,3,6].includes(t));
  assert.equal(r.interruptCaptured,true);
  assert.equal(r.samples.length,9);
  assert.equal(r.samples.filter(x=>x.pulse===1).length,1);
 }
 assert.equal(m.capturePulse(2).pollCaptured,false);
 assert.equal(m.capturePulse(3).pollCaptured,true);
 assert.equal(m.capturePulse(-1),null);
});
test("SRAM budget computes exact bytes and distinguishes raw buffer fit from program safety",()=>{
 const m=model();
 assert.equal(m.memoryBudget("uno",100).used,200);
 assert.equal(m.memoryBudget("uno",600).used,1200);
 assert.equal(m.memoryBudget("uno",1200).used,2400);
 assert.equal(m.memoryBudget("uno",1200).rawFits,false);
 assert.equal(m.memoryBudget("uno",600).remaining,848);
 assert.equal(m.memoryBudget("pico",1200).rawFits,true);
 assert.equal(m.memoryBudget("pico",1200).capacity,270336);
 assert.equal(m.memoryBudget("pi",600),null);
 assert.equal(m.memoryBudget("uno",-1),null);
});
test("Fault diagnosis distinguishes wrong input from disconnected output driver",()=>{
 const m=model();
 const high=m.diagnose(400,"stuck-high");
 assert.equal(high.wanted,false);assert.equal(high.observedRaw,900);
 assert.equal(high.command,true);assert.equal(high.decisionMismatch,true);
 const low=m.diagnose(700,"stuck-low");
 assert.equal(low.wanted,true);assert.equal(low.command,false);assert.equal(low.decisionMismatch,true);
 const open=m.diagnose(700,"driver-open");
 assert.equal(open.wanted,true);assert.equal(open.command,true);
 assert.equal(open.actuatorRunning,false);assert.equal(open.physicalMismatch,true);
 assert.equal(m.diagnose(400,"ok").command,false);
 assert.equal(m.diagnose(1100,"ok"),null);
});
test("Six experiments reuse four main models exactly and add capacity/diagnostic models",()=>{
 const [main,lab]=pages;
 for(const attr of ["data-cpu-model","data-platform-model","data-adc-model","data-capture-model"])
  assert.equal(modelBlock(main,attr),modelBlock(lab,attr),"shared markup "+attr);
 assert.ok(modelBlock(lab,"data-memory-model"));
 assert.ok(modelBlock(lab,"data-fault-model"));
 for(const letter of "abcdef")assert.match(lab,new RegExp('id="experiment-'+letter+'"'));
 assert.equal((lab.match(/class="mer-model"/g)||[]).length,6);
 assert.equal((lab.match(/data-prediction-check/g)||[]).length,2);
 assert.match(lab,/senzor|snímač/i);
});
test("Study, 50-point worksheet and test cover V014 V015 V016 design and board facts",()=>{
 const study=pages[2],work=pages[3],final=pages[4];
 for(const term of ["ALU","PC","GPIO","ADC","PWM","IRQ","SRAM","Flash","RP2040","ATmega328P","watchdog"])
  assert.ok(study.toLowerCase().includes(term.toLowerCase()),term);
 assert.match(study,/Vytisknout \/ uložit jako PDF/);
 assert.equal((work.match(/class="worksheet-task"/g)||[]).length,10);
 assert.match(work,/50 bodů/);assert.match(work,/id="protokol"/);
 assert.equal((final.match(/data-answer=/g)||[]).length,7);
 assert.equal((final.match(/<fieldset><legend>/g)||[]).length,2);
 assert.match(final,/ADC/);assert.match(final,/SRAM/);
});
test("Teacher's method maps to U04 U05 and V014 V015 V016, and leaves detailed architecture to topic 12",()=>{
 const teacher=fs.readFileSync(path.join(root,"../../../../.github/vyuka/VY_3_11_2026_27.md"),"utf8");
 for(const mark of ["Hodina 1 (0–45 min)","Hodina 2 (45–90 min)","Hodina 3 (90–135 min)","V014","V015","V016","U04","U05","K REVIZI"])
  assert.ok(teacher.includes(mark),mark);
 assert.match(teacher,/Téma 12/);
 assert.match(teacher,/ŠVP/);
});
