"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const root=path.join(__dirname,"../mechatronika/vyuka/3-rocnik/12");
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
 assert.ok(win.MER3Lesson12Model);return win.MER3Lesson12Model;
};
test("All five topic 12 pages have real resources, navigation, unique IDs and no broken relative links",()=>{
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
  assert.ok(html.includes('data-lesson="12"'),views[i]);
  assert.ok(!html.includes("../lesson-page.js"),"not the old generic lesson page");
 }
});
test("Topic 12 preserves the five-view and 3x45 pedagogical scaffold from topics 09–11",()=>{
 const main=pages[0];
 for(const item of ["mer-hero","mer-opening","lesson-goals","mer-hour-map","lesson-outline","mer-contents","mer-hour-banner","lesson-check","mer-summary"])
  assert.match(main,new RegExp('class="'+item+'"'),item);
 const layouts=html=>[...html.matchAll(/<(?:header|section) class="([^"]+)"/g)].map(m=>m[1]);
 const ref=fs.readFileSync(path.join(root,"../11/index.html"),"utf8");
 assert.equal(layouts(main).length,layouts(ref).length);
 assert.equal(layouts(main).filter(x=>x==="mer-deep").length,layouts(ref).filter(x=>x==="mer-deep").length);
 assert.equal((main.match(/class="outline-answer"/g)||[]).length,7);
 assert.equal((main.match(/class="mer-hour-banner"/g)||[]).length,3);
 assert.equal((main.match(/class="mer-section"/g)||[]).length,7);
 assert.equal((main.match(/class="mer-deep"/g)||[]).length,4);
 assert.equal((main.match(/class="mer-model"/g)||[]).length,4);
 assert.equal((main.match(/data-answer=/g)||[]).length,4);
 assert.ok(main.indexOf('id="hodina-1"')<main.indexOf('id="hodina-2"'));
 assert.ok(main.indexOf('id="hodina-2"')<main.indexOf('id="hodina-3"'));
 for(const label of ["bloky","architektury","sbernice","registry","instrukcni-cyklus","alu","pameti","sirky","stack","diagnostika"])
  assert.ok(main.includes('id="'+label+'"'),label);
 assert.match(main,/135 MINUT/);
});
test("Architecture models distinguish shared and separate program/data spaces",()=>{
 const m=model();
 assert.match(m.architecture("unified").program,/společně/);
 assert.match(m.architecture("harvard").program,/oddělené/);
 assert.match(m.architecture("harvard").example,/adresa 3/);
 assert.equal(m.architecture("invalid"),null);
 assert.equal(m.bin(5,4),"0101");assert.equal(m.bin(42,8),"00101010");
 assert.equal(m.bin(99,8),"01100011");
 assert.equal(m.bin(16,4),null);
 assert.equal(m.bin(-1,4),null);
});
test("Address bus READ and WRITE operate on exact RAM cells, never on wrong cell",()=>{
 const m=model(),mem=m.freshMemory();
 assert.equal(mem.length,16);assert.equal(mem[5],42);assert.equal(mem[7],19);
 const read=m.busRead(mem,5);assert.equal(read.value,42);
 assert.equal(read.addressBits,"0101");assert.equal(read.dataBits,"00101010");
 assert.equal(read.direction,"READ");assert.equal(mem[5],42);
 const written=m.busWrite(mem,5,99);assert.equal(written.memory[5],99);
 assert.equal(written.dataBits,"01100011");
 assert.equal(mem[5],42);assert.equal(written.memory[7],19);
 assert.equal(m.busRead(written.memory,5).value,99);
 assert.equal(m.busRead(mem,16),null);
 assert.equal(m.busWrite(mem,5,256),null);
 assert.equal(m.busRead([42],5),null);
});
test("Instruction cycle tracks PC IR MAR MDR ACC and STORE 14 on separate 3-phase steps",()=>{
 const m=model();
 let state=m.initialMachine();
 assert.equal(state.pc,0);assert.equal(state.memory[12],3);
 assert.equal(state.memory[13],5);assert.equal(state.memory[14],0);
 let r=m.machineStep(state);assert.equal(r.event,"fetch");state=r.after;
 assert.equal(state.pc,1);assert.equal(state.ir,"LOAD 12");
 assert.equal(state.mar,0);assert.equal(state.mdr,"LOAD 12");assert.equal(state.acc,0);
 r=m.machineStep(state);assert.equal(r.event,"decode");state=r.after;
 assert.equal(state.acc,0);assert.equal(state.phase,"execute");
 r=m.machineStep(state);assert.equal(r.event,"execute");state=r.after;
 assert.equal(state.acc,3);assert.equal(state.mar,12);assert.equal(state.mdr,3);
 assert.equal(state.pc,1);assert.equal(state.memory[14],0);
 r=m.machineStep(state);assert.equal(r.after.ir,"ADD 13");state=r.after;
 state=m.machineStep(state).after;state=m.machineStep(state).after;
 assert.equal(state.acc,8);assert.equal(state.mar,13);assert.equal(state.mdr,5);
 assert.equal(state.memory[14],0);
 state=m.machineStep(state).after;state=m.machineStep(state).after;
 assert.equal(state.memory[14],0);
 state=m.machineStep(state).after;
 assert.equal(state.memory[14],8);assert.equal(state.acc,8);
 assert.equal(state.bus.kind,"WRITE · DATA");assert.equal(state.bus.address,14);
 assert.equal(state.instructions,3);assert.equal(state.steps,9);
 state=m.machineStep(state).after;state=m.machineStep(state).after;state=m.machineStep(state).after;
 assert.equal(state.halted,true);assert.equal(state.instructions,4);assert.equal(state.steps,12);
 const again=m.machineStep(state);assert.equal(again.event,"halted");
 assert.equal(again.after.steps,12);
 assert.equal(m.machineStep({...state,pc:99}),null);
});
test("Carry and zero scenarios have precise 8-bit arithmetic results and flags",()=>{
 const m=model();
 for(const [name,left,right,expected,c,z] of [
  ["basic",3,5,8,0,0],["carry",250,10,4,1,0],["zero",255,1,0,1,1]
 ]){
  let state=m.initialMachine(name);
  assert.equal(state.memory[12],left);assert.equal(state.memory[13],right);
  for(let i=0;i<9;i++)state=m.machineStep(state).after;
  assert.equal(state.acc,expected,name+" ACC");
  assert.equal(state.memory[14],expected,name+" RAM[14]");
  assert.equal(state.c,c,name+" C");
  assert.equal(state.z,z,name+" Z");
 }
 assert.equal(m.initialMachine("invalid"),null);
});
test("ALU ADD is modulo 256 with correct Z,C; AND computes bitwise result",()=>{
 const m=model();
 for(const [a,b,result,carry,zero] of [[3,5,8,0,0],[250,10,4,1,0],[255,1,0,1,1],[0,0,0,0,1]]){
  const r=m.alu(a,b,"ADD");assert.equal(r.result,result);
  assert.equal(r.carry,carry);assert.equal(r.zero,zero);
 }
 const and=m.alu(250,10,"AND",1);assert.equal(and.result,10);
 assert.equal(and.carry,1,"AND in toy ISA preserves earlier carry");
 assert.equal(and.zero,0);
 assert.equal(m.alu(2,3,"DIV"),null);
 assert.equal(m.alu(256,0,"ADD"),null);
});
test("Stack is LIFO and SP moves through 4,3,2,3,4; overflow and underflow are safe",()=>{
 const m=model();
 let state=m.initialStack();
 assert.equal(state.sp,4);
 state=m.push(state,12).state;assert.equal(state.sp,3);assert.equal(state.slots[3],12);
 state=m.push(state,99).state;assert.equal(state.sp,2);assert.equal(state.slots[2],99);
 let result=m.pop(state);assert.equal(result.value,99);state=result.state;
 assert.equal(state.sp,3);
 result=m.pop(state);assert.equal(result.value,12);state=result.state;assert.equal(state.sp,4);
 assert.equal(m.pop(state).error,"underflow");
 for(const v of [10,20,30,40])state=m.push(state,v).state;
 assert.equal(state.sp,0);
 assert.equal(m.push(state,50).error,"overflow");
 assert.equal(m.push(state,256),null);
});
test("Read faults distinguish MAR/address increment from bit-zero corruption",()=>{
 const m=model(),memory=m.freshMemory();
 const good=m.faultRead(memory,5,"ok");
 assert.equal(good.expectedValue,42);assert.equal(good.actualValue,42);
 assert.equal(good.mismatch,false);
 const address=m.faultRead(memory,5,"address-plus-one");
 assert.equal(address.expectedAddress,5);assert.equal(address.actualAddress,6);
 assert.equal(address.actualValue,99);assert.equal(address.mismatch,true);
 const bit=m.faultRead(memory,5,"data-bit-zero-flip");
 assert.equal(bit.actualAddress,5);assert.equal(bit.actualValue,43);
 assert.equal(bit.actualBits,"00101011");assert.equal(bit.mismatch,true);
 assert.equal(m.faultRead(memory,5,"unknown"),null);
});
test("Laboratory reuses four full interactive models and adds stack and address fault models",()=>{
 const [main,lab]=pages;
 for(const attr of ["data-architecture-model","data-bus-model","data-machine-model","data-alu-model"])
  assert.equal(modelBlock(main,attr),modelBlock(lab,attr),"shared markup "+attr);
 assert.ok(modelBlock(lab,"data-stack-model"));
 assert.ok(modelBlock(lab,"data-fault-model"));
 for(const letter of "abcdef")assert.match(lab,new RegExp('id="experiment-'+letter+'"'));
 assert.equal((lab.match(/class="mer-model"/g)||[]).length,6);
 assert.equal((lab.match(/data-prediction-check/g)||[]).length,2);
 for(const attr of ["data-bus-read","data-bus-write","data-machine-step","data-stack-push","data-stack-pop"])
  assert.ok(lab.includes(attr),"missing useful control "+attr);
});
test("Study, 50-point worksheet and final test cover architecture and common register roles",()=>{
 const study=pages[2],work=pages[3],final=pages[4];
 for(const term of ["Von Neumann","Harvard","MAR","MDR","ACC","PC","IR","SP","READ","WRITE","FLAGS","ALU","RAM"])
  assert.ok(study.toLowerCase().includes(term.toLowerCase()),term);
 assert.match(study,/Vytisknout \/ uložit jako PDF/);
 assert.equal((work.match(/class="worksheet-task"/g)||[]).length,10);
 assert.match(work,/50 bodů/);assert.match(work,/id="protokol"/);
 assert.equal((final.match(/data-answer=/g)||[]).length,7);
 assert.equal((final.match(/<fieldset><legend>/g)||[]).length,2);
 assert.match(final,/255\+1/);assert.match(final,/FETCH/);
});
test("Teacher's method maps to U04 V014 and U06 V017/V018, reserves I/O clocks for 13",()=>{
 const teacher=fs.readFileSync(path.join(root,"../../../../.github/vyuka/VY_3_12_2026_27.md"),"utf8");
 for(const mark of ["Hodina 1 (0–45 min)","Hodina 2 (45–90 min)","Hodina 3 (90–135 min)","V014","V017","V018","U04","U06","K REVIZI"])
  assert.ok(teacher.includes(mark),mark);
 assert.match(teacher,/téma(?:tu)? 13/i);
 assert.match(teacher,/ŠVP/);
});
