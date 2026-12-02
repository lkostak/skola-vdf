"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const root=path.join(__dirname,"../mechatronika/vyuka/3-rocnik/07");
const read=file=>fs.readFileSync(path.join(root,file),"utf8");
const views=["index.html","laborator/index.html","studijni-material/index.html","pracovni-list/index.html","test/index.html"];
const pages=views.map(read);
function modelByAttribute(html,attr){
 const start=html.indexOf('<div class="mer-model" '+attr+'>');
 assert.ok(start>=0,"model missing "+attr);
 const regex=/<\/?div\b[^>]*>/g;regex.lastIndex=start;
 let depth=0,match;
 while((match=regex.exec(html))){
  depth+=match[0].startsWith("</")?-1:1;
  if(depth===0)return html.slice(start,regex.lastIndex);
 }
 throw Error("unbalanced model "+attr);
}
test("All five topic 07 views have matching navigation and working internal links",()=>{
 for(let i=0;i<views.length;i++){
  const html=pages[i],ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.match(html,/class="lesson-tabs"/,views[i]);
  for(const name of ["Výklad","Laboratoř","Studijní materiál","Pracovní list","Test"])
   assert.ok(html.includes(name),views[i]+" "+name);
  assert.equal((html.match(/aria-current="page"/g)||[]).length,1,views[i]);
  assert.equal(new Set(ids).size,ids.length,"no duplicate IDs "+views[i]);
  for(const [,anchor] of html.matchAll(/href="#([^"]+)"/g))
   assert.ok(ids.includes(anchor),views[i]+" missing anchor #"+anchor);
  for(const [,url] of html.matchAll(/\bhref="([^"]+)"/g)){
   if(url.startsWith("#")||url.startsWith("http")||url.startsWith("mailto:"))continue;
   const file=url.split("#")[0].split("?")[0];
   if(file)assert.ok(fs.existsSync(path.resolve(root,path.dirname(views[i]),file)),views[i]+" bad href "+url);
  }
  assert.ok(html.includes('data-lesson="7"'));
 }
});
test("Topic 07 preserves topic 05 scaffold, depth and three 45-minute arcs",()=>{
 const main=pages[0];
 for(const item of ["mer-hero","mer-opening","lesson-goals","mer-hour-map","lesson-outline","mer-contents","mer-hour-banner","lesson-check","mer-summary"])
  assert.match(main,new RegExp('class="'+item+'"'));
 const layouts=html=>[...html.matchAll(/<(?:header|section) class="([^"]+)"/g)].map(m=>m[1]);
 const ref=fs.readFileSync(path.join(root,"../05/index.html"),"utf8");
 assert.equal(layouts(main).length,layouts(ref).length,"same number of major pedagogical blocks");
 assert.equal(layouts(main).filter(x=>x==="mer-deep").length,layouts(ref).filter(x=>x==="mer-deep").length);
 for(const scaffold of ["mer-hero","mer-opening","lesson-goals","lesson-outline","mer-hour-banner","lesson-check","mer-summary"]){
   assert.ok(layouts(main).includes(scaffold));
 }
 assert.ok(main.indexOf('id="hodina-1"') < main.indexOf('id="hodina-2"'));
 assert.ok(main.indexOf('id="hodina-2"') < main.indexOf('id="hodina-3"'));
 assert.equal((main.match(/class="outline-answer"/g)||[]).length,7);
 assert.equal((main.match(/class="mer-hour-banner"/g)||[]).length,3);
 assert.equal((main.match(/class="mer-section"/g)||[]).length,7);
 assert.equal((main.match(/data-answer=/g)||[]).length,4);
 for(const id of ["hodina-1","hodina-2","hodina-3","bit","vaha","pozice","prevody","model-prevodu","logika","navrh","diagnostika"])
  assert.match(main,new RegExp('id="'+id+'"'));
 assert.match(main,/135 MINUT/);
 assert.equal((main.match(/<section\b/g)||[]).length,(main.match(/<\/section>/g)||[]).length);
});
test("Numeric conversion, bit flags, truth values and data interpretation are correct",()=>{
 const win={},document={querySelectorAll:()=>[]};
 vm.runInNewContext(read("lesson.js"),{window:win,document},{timeout:2000});
 const m=win.MER3Lesson07Model;assert.ok(m);
 assert.equal(m.toBinary(0,8),"00000000");
 assert.equal(m.toBinary(13,8),"00001101");
 assert.equal(m.toBinary(22,8),"00010110");
 assert.equal(m.toBinary(255,8),"11111111");
 assert.equal(m.toBinary(256,8),null);
 assert.equal(m.toBinary(-1,8),null);
 assert.equal(m.fromBinary("10110"),22);
 assert.equal(m.fromBinary("0"),0);
 assert.equal(m.fromBinary("123"),null);
 assert.equal(m.fromBinary(""),null);
 assert.equal(m.weighted("1101").reduce((n,x)=>n+x.contribution,0),13);
 assert.equal(m.weighted("10110").reduce((n,x)=>n+x.contribution,0),22);
 const flags=m.flags(5);
 assert.equal(flags.present,false);
 assert.equal(flags.quality,true);
 assert.equal(flags.ready,false);
 assert.equal(flags.alarm,true);
 assert.equal(m.flags(16),null);
 assert.equal(m.logic("AND",true,true),true);
 assert.equal(m.logic("AND",true,false),false);
 assert.equal(m.logic("OR",false,true),true);
 assert.equal(m.logic("OR",false,false),false);
 assert.equal(m.logic("NOT",true,false),false);
 assert.equal(m.logic("NOT",false,true),true);
 assert.equal(m.logic("INVALID",true,false),null);
 assert.equal(m.decision(true,true,true),true);
 assert.equal(m.decision(true,true,false),false);
 assert.equal(m.masked(10,8),true);
 assert.equal(m.masked(10,1),false);
 assert.equal(m.masked(7,1),true);
 assert.equal(m.masked(300,8),null);
 assert.equal(m.sensorInput(false,true),true);
 assert.equal(m.sensorInput(false,false),false);
});
test("Main and laboratory reuse teaching models; laboratory adds new diagnostic models",()=>{
 const main=pages[0],lab=pages[1];
 for(const attribute of ["data-binary-model","data-bit-switches","data-logic-model"])
  assert.equal(modelByAttribute(main,attribute),modelByAttribute(lab,attribute),attribute+" reused from main");
 for(const id of ["experiment-a","experiment-b","experiment-c","experiment-d","experiment-e","experiment-f"])
  assert.match(lab,new RegExp('id="'+id+'"'));
 for(const attr of ["data-mask-model","data-sensor-fault-model","data-register-input","data-mask-result","data-sensed-result"])
  assert.ok(lab.includes(attr),"lab missing "+attr);
 assert.ok((lab.match(/class="mer-model"/g)||[]).length>=5);
 assert.match(lab,/předpověď|Předpověď/);
 assert.match(lab,/hypotéz|ověř|diagnost/i);
});
test("Study, worksheet and test cover independent application and three-hour depth",()=>{
 const study=pages[2],work=pages[3],final=pages[4];
 for(const text of ["10110₂","10011₂","0101₂","AND","OR","NOT","přetečení","snímač","Vytisknout"])
  assert.ok(study.includes(text),"study missing "+text);
 assert.match(study,/id="rozsireni-diagnostika"/);
 assert.match(work,/id="protokol"/);
 assert.equal((work.match(/class="worksheet-task"/g)||[]).length,10);
 assert.match(work,/Celkem 50 bodů/);
 assert.equal((final.match(/data-answer=/g)||[]).length,9);
 assert.equal((final.match(/<fieldset><legend>/g)||[]).length,2);
 assert.match(final,/zaseknut|vadně|snímač/i);
});
test("Teacher plan explicitly maps V011 and limits claims to intro of U04",()=>{
 const teacher=fs.readFileSync(path.join(root,"../../../../.github/vyuka/VY_3_07_2026_27.md"),"utf8");
 for(const hour of ["Hodina 1 (0–45 min)","Hodina 2 (45–90 min)","Hodina 3 (90–135 min)"])
  assert.ok(teacher.includes(hour),hour);
 assert.match(teacher,/MER3-V011/);
 assert.match(teacher,/U04/);
 assert.match(teacher,/téma 08|témata 08/);
 assert.match(teacher,/K REVIZI/);
});
