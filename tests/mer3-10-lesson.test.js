"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const root=path.join(__dirname,"../mechatronika/vyuka/3-rocnik/10");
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
 assert.ok(win.MER3Lesson10Model);
 return win.MER3Lesson10Model;
};
test("All five topic 10 views have correct navigation, unique IDs and real linked resources",()=>{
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
  assert.ok(html.includes('data-lesson="10"'),views[i]);
  assert.ok(!html.includes("../lesson-page.js"));
 }
});
test("Topic 10 preserves pedagogical scaffold, 3 x 45 min and seven detailed chapters",()=>{
 const main=pages[0];
 for(const item of ["mer-hero","mer-opening","lesson-goals","mer-hour-map","lesson-outline","mer-contents","mer-hour-banner","lesson-check","mer-summary"])
  assert.match(main,new RegExp('class="'+item+'"'),item);
 const layouts=html=>[...html.matchAll(/<(?:header|section) class="([^"]+)"/g)].map(m=>m[1]);
 const ref=fs.readFileSync(path.join(root,"../09/index.html"),"utf8");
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
 for(const label of ["princip","rs","clock","d","registr","citac","pameti","jk","casovani","navrh"])
  assert.ok(main.includes('id="'+label+'"'),label);
 assert.match(main,/135 MINUT/);
});
test("RS latch correctly remembers old Q, rejects forbidden combination, and resolves unknown",()=>{
 const m=model();
 assert.equal(m.rsNext(0,0,0).q,0);
 assert.equal(m.rsNext(1,0,0).q,1);
 assert.equal(m.rsNext(0,1,0).q,1);
 assert.equal(m.rsNext(1,0,1).q,0);
 assert.equal(m.rsNext(1,1,1).invalid,true);
 assert.equal(m.rsNext(0,1,1).q,null);
 assert.equal(m.rsNext(null,0,0).unknown,true);
 assert.equal(m.rsNext(null,0,0).q,null);
 assert.equal(m.rsNext(null,1,0).q,1);
 assert.equal(m.rsNext(null,0,1).q,0);
 assert.equal(m.rsNext(2,0,0),null);
 assert.equal(m.rsNext(1,2,0),null);
});
test("STOP-priority START/STOP state always gives priority to stop, holds after release",()=>{
 const m=model();
 for(const q of [0,1])for(const s of [0,1])for(const stop of [0,1]){
  const expected=stop?0:s?1:q;
  assert.equal(m.stopFirst(q,s,stop),expected,[q,s,stop].join(""));
 }
 assert.equal(m.stopFirst(0,1,0),1);
 assert.equal(m.stopFirst(1,0,0),1);
 assert.equal(m.stopFirst(1,0,1),0);
 assert.equal(m.stopFirst(1,1,1),0);
 assert.equal(m.stopFirst(5,1,1),null);
});
test("D and JK flip-flops update Q on edge only; JK 11 toggles on successive edges",()=>{
 const m=model();
 for(const q of [0,1])for(const d of [0,1]){
  assert.equal(m.dNext(q,d,false),q);
  assert.equal(m.dNext(q,d,true),d);
 }
 assert.equal(m.dNext(1,0,"yes"),null);
 for(const q of [0,1])for(const j of [0,1])for(const k of [0,1]){
  const expected=j===0&&k===0?q:j===0&&k===1?0:j===1&&k===0?1:1-q;
  assert.equal(m.jkNext(q,j,k,false),q,[q,j,k,"no edge"].join(""));
  assert.equal(m.jkNext(q,j,k,true),expected,[q,j,k,"edge"].join(""));
 }
 assert.equal(m.jkNext(m.jkNext(0,1,1,true),1,1,true),0);
 assert.equal(m.jkNext(0,1,1,"edge"),null);
});
test("Four-bit register captures whole word in parallel, never on a data-only change",()=>{
 const m=model();
 assert.equal(m.registerNext("0000","1010",false),"0000");
 assert.equal(m.registerNext("0000","1010",true),"1010");
 assert.equal(m.registerNext("1010","0101",false),"1010");
 assert.equal(m.registerNext("1010","0101",true),"0101");
 assert.equal(m.registerNext("1010","101",true),null);
 assert.equal(m.registerNext("1010","1010","edge"),null);
});
test("Three-bit modulo-eight counter wraps, holds when disabled and resets even without pulse",()=>{
 const m=model();
 for(let n=0;n<8;n++){
  assert.equal(m.counterNext(n,{pulse:true,enable:1,width:3}),(n+1)%8);
  assert.equal(m.counterNext(n,{pulse:true,enable:0,width:3}),n);
  assert.equal(m.counterNext(n,{pulse:false,enable:1,width:3}),n);
  assert.equal(m.counterNext(n,{pulse:false,enable:0,reset:true,width:3}),0);
  assert.equal(m.format(n,3),n.toString(2).padStart(3,"0"));
 }
 let state=0;for(let i=0;i<10;i++)state=m.counterNext(state,{pulse:true,enable:1});
 assert.equal(state,2);
 assert.equal(m.counterNext(7,{pulse:true,enable:1}),0);
 assert.equal(m.counterNext(8,{pulse:true,enable:1}),null);
 assert.equal(m.counterNext(1,{pulse:true,enable:2}),null);
 assert.equal(m.counterNext(1,{pulse:true,enable:1,width:0}),null);
});
test("Laboratory reuses four full interactive models and adds explicit STOP and JK clock",()=>{
 const [main,lab]=pages;
 for(const attr of ["data-rs-model","data-d-model","data-register-model","data-counter-model"])
  assert.equal(modelBlock(main,attr),modelBlock(lab,attr),"shared markup "+attr);
 assert.ok(modelBlock(lab,"data-jk-model"));
 assert.ok(modelBlock(lab,"data-startstop-model"));
 for(const letter of "abcdef")assert.match(lab,new RegExp('id="experiment-'+letter+'"'));
 assert.equal((lab.match(/class="mer-model"/g)||[]).length,6);
 assert.equal((lab.match(/data-prediction-check/g)||[]).length,2);
 for(const attr of ["data-startstop-start","data-startstop-stop","mer-stop-button","data-jk-clock","data-counter-pulse"])
  assert.ok(lab.includes(attr),"missing meaningful control "+attr);
 assert.match(lab,/STOP má prioritu|priorit[ou] STOP|prioritou STOP/);
});
test("Study, 50-point worksheet and final test cover memory categories and independent design",()=>{
 const study=pages[2],work=pages[3],final=pages[4];
 for(const term of ["RS","D flip-flop","JK","SRAM","DRAM","flash","refresh","registr","čítač","metastabil","STOP"])
  assert.ok(study.toLowerCase().includes(term.toLowerCase()),term);
 assert.match(study,/Vytisknout \/ uložit jako PDF/);
 assert.equal((work.match(/class="worksheet-task"/g)||[]).length,10);
 assert.match(work,/50 bodů/);assert.match(work,/id="protokol"/);
 assert.equal((final.match(/data-answer=/g)||[]).length,7);
 assert.equal((final.match(/<fieldset><legend>/g)||[]).length,2);
 assert.match(final,/restart|návratu|obnovení/i);
 assert.match(final,/DRAM/);
});
test("Teacher's method maps to U04 V012 V013 and reserves next topic for processors",()=>{
 const teacher=fs.readFileSync(path.join(root,"../../../../.github/vyuka/VY_3_10_2026_27.md"),"utf8");
 for(const mark of ["Hodina 1 (0–45 min)","Hodina 2 (45–90 min)","Hodina 3 (90–135 min)","V012","V013","U04","K REVIZI"])
  assert.ok(teacher.includes(mark),mark);
 assert.match(teacher,/Téma 11/);
 assert.match(teacher,/ŠVP/);
});
