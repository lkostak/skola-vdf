"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const root=path.join(__dirname,"../mechatronika/vyuka/3-rocnik/09");
const read=file=>fs.readFileSync(path.join(root,file),"utf8");
const views=["index.html","laborator/index.html","studijni-material/index.html","pracovni-list/index.html","test/index.html"];
const pages=views.map(read);
function modelBlock(html,attribute){
 const needle='<div class="mer-model" '+attribute+'>';
 const start=html.indexOf(needle);assert.ok(start>=0,"missing "+attribute);
 const matcher=/<\/?div\b[^>]*>/g;matcher.lastIndex=start;let depth=0,match;
 while((match=matcher.exec(html))){depth+=match[0].startsWith("</")?-1:1;if(depth===0)return html.slice(start,matcher.lastIndex);}
 throw Error("unbalanced model "+attribute);
}
test("All five topic 09 views have accessible navigation, local links and unique IDs",()=>{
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
  assert.ok(html.includes('data-lesson="9"'));
  assert.ok(!html.includes("../lesson-page.js"),"no placeholder loader");
 }
});
test("Topic 09 follows the prior detailed five-part method with three real 45-minute arcs",()=>{
 const main=pages[0];
 for(const item of ["mer-hero","mer-opening","lesson-goals","mer-hour-map","lesson-outline","mer-contents","mer-hour-banner","lesson-check","mer-summary"])
  assert.match(main,new RegExp('class="'+item+'"'));
 const layouts=html=>[...html.matchAll(/<(?:header|section) class="([^"]+)"/g)].map(m=>m[1]);
 const ref=fs.readFileSync(path.join(root,"../08/index.html"),"utf8");
 assert.equal(layouts(main).length,layouts(ref).length);
 assert.equal(layouts(main).filter(x=>x==="mer-deep").length,layouts(ref).filter(x=>x==="mer-deep").length);
 assert.equal((main.match(/class="outline-answer"/g)||[]).length,7);
 assert.equal((main.match(/class="mer-hour-banner"/g)||[]).length,3);
 assert.equal((main.match(/class="mer-section"/g)||[]).length,7);
 assert.equal((main.match(/class="mer-model"/g)||[]).length,4);
 assert.equal((main.match(/data-answer=/g)||[]).length,4);
 assert.ok(main.indexOf('id="hodina-1"')<main.indexOf('id="hodina-2"'));
 assert.ok(main.indexOf('id="hodina-2"')<main.indexOf('id="hodina-3"'));
 for(const label of ["kombinacni","postup","rovnice","poloscitacka","uplna","dekoder","navrh","prenos","diagnostika"])
  assert.ok(main.includes('id="'+label+'"'));
 assert.match(main,/135 MINUT/);
});
test("Sorter complete eight-row truth table respects the fault negation",()=>{
 const win={};vm.runInNewContext(read("lesson.js"),{window:win,document:{querySelectorAll:()=>[]}},{timeout:2000});
 const m=win.MER3Lesson09Model;assert.ok(m);
 const rows=m.truthSorter();assert.equal(rows.length,8);
 for(const p of [0,1])for(const q of [0,1])for(const r of [0,1]){
  const y=Number(Boolean(p&&q&&!r));
  assert.equal(m.sorter(p,q,r).y,y,[p,q,r].join(""));
 }
 assert.equal(rows.reduce((n,r)=>n+r.y,0),1);
 assert.equal(m.sorter(1,1,0).y,1);
 assert.equal(m.sorter(1,1,1).y,0);
 assert.equal(m.sorter(2,1,0),null);
});
test("Half-adder and full-adder produce correct sum and carry for every combination",()=>{
 const win={};vm.runInNewContext(read("lesson.js"),{window:win,document:{querySelectorAll:()=>[]}},{timeout:2000});
 const m=win.MER3Lesson09Model;
 assert.equal(m.truthHalf().length,4);assert.equal(m.truthFull().length,8);
 for(const a of [0,1])for(const b of [0,1]){
  const h=m.halfAdder(a,b);
  assert.equal(2*h.carry+h.sum,a+b);
  assert.equal(h.sum,a^b);assert.equal(h.carry,a&b);
  for(const cin of [0,1]){
   const f=m.fullAdder(a,b,cin);
   assert.equal(2*f.carry+f.sum,a+b+cin,[a,b,cin].join(""));
   assert.equal(f.sum,a^b^cin);assert.equal(f.carry,Number(a+b+cin>=2));
  }
 }
 assert.equal(m.halfAdder(1,1).sum,0);
 assert.equal(m.halfAdder(1,1).carry,1);
 assert.equal(m.fullAdder(1,1,1).sum,1);
 assert.equal(m.fullAdder(1,1,1).carry,1);
 assert.equal(m.fullAdder(1,0,1).sum,0);
 assert.equal(m.fullAdder(1,0,1).carry,1);
 assert.equal(m.halfAdder(-1,1),null);assert.equal(m.fullAdder(1,1,2),null);
});
test("Decoder selects one active-high output and enable zero blocks all outputs",()=>{
 const win={};vm.runInNewContext(read("lesson.js"),{window:win,document:{querySelectorAll:()=>[]}},{timeout:2000});
 const m=win.MER3Lesson09Model;
 for(const e of [0,1])for(const a of [0,1])for(const b of [0,1]){
  const d=m.decoder(e,a,b);const expected=Array.from({length:4},(_,i)=>Number(Boolean(e&&(i===2*a+b))));
  assert.deepEqual(Array.from(d.outputs),expected);
  assert.equal(d.outputs.reduce((n,x)=>n+x,0),e);
 }
 assert.equal(m.decoder(1,1,0).index,2);
 assert.equal(m.decoder(1,1,0).outputs[2],1);
 assert.equal(m.decoder(0,1,1).outputs.join(""),"0000");
 assert.equal(m.decoder(2,1,0),null);
});
test("Comparator and faulty address model distinguish hidden and visible failures",()=>{
 const win={};vm.runInNewContext(read("lesson.js"),{window:win,document:{querySelectorAll:()=>[]}},{timeout:2000});
 const m=win.MER3Lesson09Model;
 for(let a=0;a<4;a++)for(let b=0;b<4;b++){
  const r=m.comparator(a>>1,a&1,b>>1,b&1);
  assert.equal(r.greater,Number(a>b));assert.equal(r.equal,Number(a===b));assert.equal(r.less,Number(a<b));
  assert.equal(r.greater+r.equal+r.less,1);
 }
 const bad=m.faultyDecoder(1,0,1,"a-stuck-1");
 assert.equal(bad.readA,1);assert.equal(bad.readB,1);
 assert.equal(bad.expected.outputs.join(""),"0100");
 assert.equal(bad.actual.outputs.join(""),"0001");
 assert.equal(bad.mismatch,true);
 const hidden=m.faultyDecoder(0,0,1,"a-stuck-1");
 assert.equal(hidden.mismatch,false);
 const also=m.faultyDecoder(1,1,1,"b-stuck-0");
 assert.equal(also.expected.index,3);assert.equal(also.actual.index,2);assert.equal(also.mismatch,true);
 assert.equal(m.faultyDecoder(1,0,1,"bad"),null);
});
test("Lab reuses all four main models and adds two advanced diagnostic exercises",()=>{
 const main=pages[0],lab=pages[1];
 for(const attr of ["data-sorter-model","data-half-model","data-full-model","data-decoder-model"])
  assert.equal(modelBlock(main,attr),modelBlock(lab,attr),"shared markup "+attr);
 assert.ok(modelBlock(lab,"data-compare-model"));assert.ok(modelBlock(lab,"data-fault-model"));
 for(const letter of "abcdef")assert.match(lab,new RegExp('id="experiment-'+letter+'"'));
 assert.equal((lab.match(/class="mer-model"/g)||[]).length,6);
 assert.equal((lab.match(/data-prediction-check/g)||[]).length,2);
 assert.match(lab,/předpověď|Předpověď/);
});
test("Study, 50-point worksheet and final test require independent design",()=>{
 const study=pages[2],work=pages[3],final=pages[4];
 for(const term of ["polosčítač","úplná","dekodér","přenos","minterm","komparátor","¬R","Cin","Cout"])
  assert.ok(study.toLowerCase().includes(term.toLowerCase()),term);
 assert.match(study,/Vytisknout \/ uložit jako PDF/);
 assert.equal((work.match(/class="worksheet-task"/g)||[]).length,10);
 assert.match(work,/50 bodů/);assert.match(work,/id="protokol"/);
 assert.equal((final.match(/data-answer=/g)||[]).length,7);
 assert.equal((final.match(/<fieldset><legend>/g)||[]).length,2);
 assert.match(final,/kombinací|kombinační/);
});
test("Teacher plan maps exactly the combinational part of U04 / V012",()=>{
 const teacher=fs.readFileSync(path.join(root,"../../../../.github/vyuka/VY_3_09_2026_27.md"),"utf8");
 for(const mark of ["Hodina 1 (0–45 min)","Hodina 2 (45–90 min)","Hodina 3 (90–135 min)","V012","U04","K REVIZI"])
  assert.ok(teacher.includes(mark),mark);
 assert.match(teacher,/tématu 10/);
 assert.match(teacher,/ŠVP/);
});
