"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const root=path.join(__dirname,"../mechatronika/vyuka/4-rocnik/10");
const read=p=>fs.readFileSync(path.join(root,p),"utf8");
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
function getModel(){
 const win={};vm.runInNewContext(read("lesson.js"),{window:win,document:{querySelectorAll:()=>[]}},{timeout:2000});
 assert.ok(win.MER4Lesson10Model);
 return win.MER4Lesson10Model;
}
test("All five MER4-10 views use the established tabs and have unique IDs and real local links",()=>{
 for(let i=0;i<views.length;i++){
  const h=pages[i],ids=[...h.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.match(h,/class="lesson-tabs"/,views[i]);
  for(const name of ["Výklad","Laboratoř","Studijní materiál","Pracovní list","Test"])assert.ok(h.includes(name),views[i]+" "+name);
  assert.equal((h.match(/aria-current="page"/g)||[]).length,1,views[i]);
  assert.equal(ids.length,new Set(ids).size,"duplicate IDs "+views[i]);
  assert.equal((h.match(/<section\b/g)||[]).length,(h.match(/<\/section>/g)||[]).length,views[i]);
  for(const [,anchor] of h.matchAll(/href="#([^"]+)"/g))
   assert.ok(ids.includes(anchor),views[i]+" missing #"+anchor);
  for(const [,url] of h.matchAll(/\b(?:href|src)="([^"]+)"/g)){
   if(url.startsWith("http")||url.startsWith("#")||url.startsWith("mailto:"))continue;
   const file=url.split("#")[0].split("?")[0];
   assert.ok(fs.existsSync(path.resolve(root,path.dirname(views[i]),file)),views[i]+" broken "+url);
  }
  assert.ok(h.includes('data-lesson="10"'),views[i]);
 }
});
test("Teaching scaffold matches third-year lesson: two 90-min arcs, seven chapters and four deep sections",()=>{
 const main=pages[0];
 for(const item of ["mer-hero","mer-opening","lesson-goals","mer-hour-map","lesson-outline","mer-contents","mer-hour-banner","lesson-check","mer-summary"])
  assert.match(main,new RegExp('class="'+item+'"'),item);
 assert.equal((main.match(/class="mer-hour-banner"/g)||[]).length,2);
 assert.equal((main.match(/class="mer-section"/g)||[]).length,7);
 assert.equal((main.match(/class="mer-deep"/g)||[]).length,4);
 assert.equal((main.match(/class="outline-answer"/g)||[]).length,7);
 assert.equal((main.match(/class="mer-model"/g)||[]).length,4);
 assert.equal((main.match(/data-answer=/g)||[]).length,7);
 assert.match(main,/2 × 2 vyučovací hodiny/);
 assert.ok(main.indexOf('id="dvojhodina-1"')<main.indexOf('id="dvojhodina-2"'));
 for(const item of ["zadani","lad","fbd","mnemo","rovnocennost","diagnostika","cyklus"])
  assert.ok(main.includes('id="'+item+'"'),item);
 assert.match(main,/aria-labelledby="lad10outerTitle lad10outerDesc"/);
 assert.match(main,/aria-labelledby="fbd10outerTitle fbd10outerDesc"/);
});
test("Four binary inputs yield exactly sixteen rows, precisely three ones and equal results for all three languages",()=>{
 const m=getModel(),rows=m.truth();
 assert.equal(rows.length,16);
 assert.equal(rows.filter(row=>row.expected===1).length,3);
 assert.deepEqual(JSON.parse(JSON.stringify(rows.filter(row=>row.expected===1).map(row=>[row.e,row.a,row.m,row.f]))),[[1,0,1,0],[1,1,0,0],[1,1,1,0]]);
 for(const row of rows){
  const x={e:row.e,a:row.a,m:row.m,f:row.f};
  const expect=Number(Boolean(x.e&&(x.a||x.m)&&!x.f));
  assert.equal(row.expected,expect,JSON.stringify(x));
  assert.equal(m.lad(x),expect);assert.equal(m.fbd(x),expect);
  assert.equal(m.mnemo(x).y,expect);
 }
 assert.equal(m.evaluate({e:2,a:0,m:0,f:0}),null);
 assert.equal(m.lad({e:0,a:0,m:0,f:-1}),null);
 assert.equal(m.mnemo({e:0,a:0,m:0,f:null}),null);
});
test("MNEMO intermediate accumulator is correct in both a permitted and faulty state",()=>{
 const m=getModel();
 const ok=m.mnemo({e:1,a:0,m:1,f:0});
 assert.deepEqual(JSON.parse(JSON.stringify(ok.trace.map(r=>r.acc))),[0,1,1,1,1]);
 assert.equal(ok.y,1);
 const bad=m.mnemo({e:1,a:1,m:0,f:1});
 assert.deepEqual(JSON.parse(JSON.stringify(bad.trace.map(r=>r.acc))),[1,1,1,0,0]);
 assert.equal(bad.y,0);
 assert.deepEqual(JSON.parse(JSON.stringify(m.instructions)),[["LD","A"],["OR","M"],["AND","E"],["ANDN","F"],["ST","Y"]]);
});
test("Each faulty version is rejected with a concrete counterexample, including missing enable and negation",()=>{
 const m=getModel(),expected={"no-negation":6,"series-branches":2,"missing-enable":3,"missing-manual":1};
 for(const [kind,count] of Object.entries(expected)){
  const rows=m.differences(kind);
  assert.equal(rows.length,count,kind);
  for(const row of rows){
   assert.notEqual(row.expected,row.actual);
   assert.equal(m.faulty(row,kind),row.actual);
  }
 }
 assert.equal(m.differences("not-a-fault"),null);
 assert.equal(m.faulty({e:1,a:1,m:0,f:0},"not-a-fault"),null);
});
test("Simplified scan holds output until run cycle and then captures same modelled logic",()=>{
 const m=getModel();
 const on={e:1,a:1,m:0,f:0},off={e:0,a:1,m:0,f:0};
 assert.equal(m.scanNext(0,on,false),0);
 assert.equal(m.scanNext(0,on,true),1);
 assert.equal(m.scanNext(1,off,false),1);
 assert.equal(m.scanNext(1,off,true),0);
 assert.equal(m.scanNext(1,off,"yes"),null);
});
test("Laboratory has A–F experiments and shares the exact four live models from main teaching",()=>{
 const [main,lab]=pages;
 for(const a of ["data-plc-model","data-fault-model","data-design-model","data-scan-model"])
  assert.equal(modelBlock(main,a),modelBlock(lab,a),a);
 for(const letter of "abcdef")assert.match(lab,new RegExp('id="experiment-'+letter+'"'));
 assert.equal((lab.match(/class="mer-model"/g)||[]).length,4);
 assert.match(lab,/id="spolecny-model"/);
 assert.match(lab,/Předpověď|předpověď/);
});
test("Study has complete truth table, three extensions and worked examples; 10-task worksheet sums 50 points",()=>{
 const study=pages[2],work=pages[3];
 assert.equal((study.match(/<tr><td>[01]<\/td><td>[01]<\/td><td>[01]<\/td><td>[01]<\/td><td>[01]<\/td><\/tr>/g)||[]).length,16);
 assert.equal((study.match(/class="resource-section mer-study-extension"/g)||[]).length,3);
 for(const term of ["IEC 61131-3:2025","MNEMO","LAD","FBD","NOR","protipříklad","vstupní obraz"])
  if(term!=="NOR"&&term!=="vstupní obraz")assert.ok(study.toLowerCase().includes(term.toLowerCase()),term);
 assert.equal((work.match(/class="worksheet-task"/g)||[]).length,10);
 assert.match(work,/50 bodů/);
 assert.match(work,/id="protokol"/);
 assert.equal((work.match(/<tr><td>[A-F] ·/g)||[]).length,6);
});
test("Final test checks 7 decisions and two independent design tasks, teacher plan respects ŠVP",()=>{
 const final=pages[4],teacher=fs.readFileSync(path.join(__dirname,"../.github/vyuka/VY_4_10_2026_27.md"),"utf8");
 assert.equal((final.match(/data-answer=/g)||[]).length,7);
 assert.equal((final.match(/<fieldset><legend>/g)||[]).length,2);
 for(const text of ["LAD","FBD","MNEMO","protipříklad"])assert.ok(final.includes(text),text);
 for(const text of ["MER4-V019","MER4-V020","MER4-V021","MER4-V037","MER4-U06","MER4-U07","MER4-U16","1. dvojhodina (0–90 min)","2. dvojhodina (90–180 min)","K REVIZI"])
  assert.ok(teacher.includes(text),text);
 assert.match(teacher,/není přímo spustitelný|není přímo spustitelný|není přímo spustitelný/i);
});
