"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const root=path.join(__dirname,"../mechatronika/vyuka/3-rocnik/08");
const read=name=>fs.readFileSync(path.join(root,name),"utf8");
const views=["index.html","laborator/index.html","studijni-material/index.html","pracovni-list/index.html","test/index.html"];
const pages=views.map(read);
function modelBlock(html,attribute){
 const needle='<div class="mer-model" '+attribute+'>';
 const start=html.indexOf(needle);
 assert.ok(start>=0,"missing "+attribute);
 const matcher=/<\/?div\b[^>]*>/g;matcher.lastIndex=start;
 let depth=0,match;
 while((match=matcher.exec(html))){
  depth+=match[0].startsWith("</")?-1:1;
  if(depth===0)return html.slice(start,matcher.lastIndex);
 }
 throw Error("unbalanced model "+attribute);
}
test("All five topic 08 views are self-contained, cross-linked and have unique IDs",()=>{
 for(let i=0;i<views.length;i++){
  const html=pages[i],ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.match(html,/class="lesson-tabs"/,views[i]);
  for(const name of ["Výklad","Laboratoř","Studijní materiál","Pracovní list","Test"])assert.ok(html.includes(name),views[i]+" "+name);
  assert.equal((html.match(/aria-current="page"/g)||[]).length,1,views[i]);
  assert.equal(ids.length,new Set(ids).size,"duplicate IDs "+views[i]);
  assert.equal((html.match(/<section\b/g)||[]).length,(html.match(/<\/section>/g)||[]).length);
  for(const [,anchor] of html.matchAll(/href="#([^"]+)"/g))assert.ok(ids.includes(anchor),views[i]+" missing #"+anchor);
  for(const [,url] of html.matchAll(/\bhref="([^"]+)"/g)){
   if(url.startsWith("#")||url.startsWith("http")||url.startsWith("mailto:"))continue;
   const file=url.split("#")[0].split("?")[0];
   if(file)assert.ok(fs.existsSync(path.resolve(root,path.dirname(views[i]),file)),views[i]+" bad href "+url);
  }
  assert.ok(html.includes('data-lesson="8"'));
  assert.ok(!html.includes("../lesson-page.js"),"no placeholder loader");
 }
});
test("Topic 08 follows established lesson structure with real 3x45 depth",()=>{
 const main=pages[0];
 for(const item of ["mer-hero","mer-opening","lesson-goals","mer-hour-map","lesson-outline","mer-contents","mer-hour-banner","lesson-check","mer-summary"])
  assert.match(main,new RegExp('class="'+item+'"'));
 const layouts=html=>[...html.matchAll(/<(?:header|section) class="([^"]+)"/g)].map(m=>m[1]);
 const ref=fs.readFileSync(path.join(root,"../07/index.html"),"utf8");
 assert.equal(layouts(main).length,layouts(ref).length);
 assert.equal(layouts(main).filter(x=>x==="mer-deep").length,layouts(ref).filter(x=>x==="mer-deep").length);
 assert.equal((main.match(/class="outline-answer"/g)||[]).length,7);
 assert.equal((main.match(/class="mer-hour-banner"/g)||[]).length,3);
 assert.equal((main.match(/class="mer-section"/g)||[]).length,7);
 assert.equal((main.match(/class="mer-model"/g)||[]).length,4);
 assert.equal((main.match(/data-answer=/g)||[]).length,4);
 assert.ok(main.indexOf('id="hodina-1"')<main.indexOf('id="hodina-2"'));
 assert.ok(main.indexOf('id="hodina-2"')<main.indexOf('id="hodina-3"'));
 for(const a of ["princip","zakladni","negace","xor","schema","navrh","overeni","demorgan","diagnostika","technika"])
  assert.ok(main.includes('id="'+a+'"'),a);
 assert.match(main,/135 MINUT/);
 assert.match(main,/Y = E|Y=E/);
});
test("All truth tables correctly implement seven logic gates",()=>{
 const win={};vm.runInNewContext(read("lesson.js"),{window:win,document:{querySelectorAll:()=>[]}},{timeout:2000});
 const m=win.MER3Lesson08Model;assert.ok(m);
 const expected={
  AND:[0,0,0,1],OR:[0,1,1,1],NAND:[1,1,1,0],
  NOR:[1,0,0,0],XOR:[0,1,1,0],XNOR:[1,0,0,1]};
 for(const [name,values] of Object.entries(expected)){
  assert.deepEqual(Array.from(m.truth(name),v=>v.y),values,name);
  for(let i=0;i<4;i++){const a=i>>1,b=i&1;assert.equal(m.gate(name,a,b),values[i],name+" "+a+b);}
 }
 assert.deepEqual(Array.from(m.truth("NOT"),v=>v.y),[1,0]);
 assert.equal(m.gate("NOT",1,0),0);
 assert.equal(m.gate("NOT",0,1),1);
 assert.equal(m.gate("AND",2,1),null);
 assert.equal(m.gate("unknown",1,0),null);
 assert.equal(m.truth("BAD"),null);
 assert.equal(m.mismatch(1,0),1);
 assert.equal(m.mismatch(1,1),0);
});
test("Two-stage circuits are different and station logic handles all sixteen combinations",()=>{
 const win={};vm.runInNewContext(read("lesson.js"),{window:win,document:{querySelectorAll:()=>[]}},{timeout:2000});
 const m=win.MER3Lesson08Model;
 assert.equal(m.circuit(0,1,1,"left"),1);
 assert.equal(m.circuit(0,1,1,"right"),0);
 assert.equal(m.circuit(1,1,0,"left"),1);
 assert.equal(m.circuit(1,1,0,"right"),1);
 assert.equal(m.circuit(1,1,1,"invalid"),null);
 assert.equal(m.circuit(2,1,1,"left"),null);
 for(const E of [0,1])for(const A of [0,1])for(const P of [0,1])for(const M of [0,1]){
  const expected=Number(Boolean(E && ((A && P)||M)));
  assert.equal(m.station(E,A,P,M),expected,"station "+[E,A,P,M]);
 }
 assert.equal(m.station(0,1,1,1),0);
 assert.equal(m.station(1,1,1,0),1);
 assert.equal(m.station(1,0,0,1),1);
 assert.equal(m.station(1,1,0,0),0);
 assert.equal(m.station(-1,1,1,1),null);
});
test("Fault model detects incorrect grouping and distinguishes false sensor data",()=>{
 const win={};vm.runInNewContext(read("lesson.js"),{window:win,document:{querySelectorAll:()=>[]}},{timeout:2000});
 const m=win.MER3Lesson08Model;
 const good=m.diagnose(0,1,0,1,"correct");
 assert.equal(good.expected,0);assert.equal(good.output,0);assert.equal(good.diff,false);
 const wrong=m.diagnose(0,1,0,1,"wrong-bracket");
 assert.equal(wrong.expected,0);assert.equal(wrong.output,1);assert.equal(wrong.diff,true);
 const stuck=m.diagnose(1,1,0,0,"stuck-sensor");
 assert.equal(stuck.readP,1);assert.equal(stuck.expected,0);assert.equal(stuck.output,1);assert.equal(stuck.diff,true);
 assert.equal(m.diagnose(1,1,1,0,"stuck-sensor").diff,false,"fault may hide for some inputs");
 assert.equal(m.diagnose(1,1,1,1,"invalid"),null);
});
test("Laboratory reuses four working models and adds independent fault simulation",()=>{
 const [main,lab]=pages;
 for(const attr of ["data-gate-model","data-circuit-model","data-mismatch-model","data-station-model"])
  assert.equal(modelBlock(main,attr),modelBlock(lab,attr),"shared markup "+attr);
 assert.ok(modelBlock(lab,"data-fault-model"));
 for(const letter of "abcdef")assert.match(lab,new RegExp('id="experiment-'+letter+'"'));
 assert.equal((lab.match(/class="mer-model"/g)||[]).length,5);
 assert.equal((lab.match(/data-prediction-check/g)||[]).length,2);
 for(const attr of ["data-fault-mode","data-fault-output","data-fault-expected","data-prediction-evaluate"])
  assert.ok(lab.includes(attr),"laboratory missing "+attr);
 assert.match(lab,/předpověď|Předpověď/);
});
test("Study, worksheet and final test use independent application, not only definitions",()=>{
 const [main,lab,study,work,final]=pages;
 for(const needle of ["NAND","NOR","XOR","XNOR","De Morgan","Y=E","závork","pravdivostní","snímač"])
  assert.ok(study.includes(needle),"study "+needle);
 assert.match(study,/id="diagnostika"/);
 assert.match(study,/Vytisknout \/ uložit jako PDF/);
 assert.equal((work.match(/class="worksheet-task"/g)||[]).length,10);
 assert.match(work,/50 bodů/);
 assert.match(work,/id="protokol"/);
 assert.equal((final.match(/data-answer=/g)||[]).length,9);
 assert.equal((final.match(/<fieldset><legend>/g)||[]).length,2);
 assert.match(final,/XOR/);
 assert.match(final,/E=0/);
});
test("Topic 08 is tracked in teacher methodology with partial curriculum mapping",()=>{
 const teacher=fs.readFileSync(path.join(root,"../../../../.github/vyuka/VY_3_08_2026_27.md"),"utf8");
 for(const mark of ["Hodina 1 (0–45 min)","Hodina 2 (45–90 min)","Hodina 3 (90–135 min)"])
  assert.ok(teacher.includes(mark),mark);
 for(const mark of ["V009","V011","V012","U03","U04","K REVIZI"])
  assert.ok(teacher.includes(mark),mark);
 assert.match(teacher,/témat(?:u|a)? 09/);
 assert.match(teacher,/témat(?:u|a)? 10/);
});
