"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const root=path.join(__dirname,"../mechatronika/vyuka/4-rocnik/02");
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
 assert.ok(win.MER4Lesson02Model);
 return win.MER4Lesson02Model;
}
function close(a,b,t=1e-4){assert.ok(Math.abs(a-b)<t,a+" expected "+b);}
test("Five MER4-02 pages have identical navigation style, IDs and all relative links resolve",()=>{
 for(let i=0;i<views.length;i++){
  const h=pages[i],ids=[...h.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.match(h,/class="lesson-tabs"/,views[i]);
  for(const name of ["Výklad","Laboratoř","Studijní materiál","Pracovní list","Test"])assert.ok(h.includes(name),views[i]+" "+name);
  assert.equal((h.match(/aria-current="page"/g)||[]).length,1,views[i]);
  assert.equal(ids.length,new Set(ids).size,"duplicate IDs "+views[i]);
  assert.equal((h.match(/<section\b/g)||[]).length,(h.match(/<\/section>/g)||[]).length,views[i]);
  for(const [,anchor] of h.matchAll(/href="#([^"]+)"/g))assert.ok(ids.includes(anchor),views[i]+" missing #"+anchor);
  for(const [,url] of h.matchAll(/\b(?:href|src)="([^"]+)"/g)){
   if(url.startsWith("http")||url.startsWith("#")||url.startsWith("mailto:"))continue;
   const file=url.split("#")[0].split("?")[0];
   assert.ok(fs.existsSync(path.resolve(root,path.dirname(views[i]),file)),views[i]+" broken "+url);
  }
  assert.ok(h.includes('data-lesson="2"'),views[i]);
 }
});
test("Teaching scaffold matches third-year mature format across two 90-min arcs",()=>{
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
 for(const item of ["princip","elektricke","neelektricke","vystupy","parametry","omez","vyber"])
  assert.ok(main.includes('id="'+item+'"'),item);
 assert.match(main,/aria-labelledby="mer402flowtitle mer402flowdesc"/);
});
test("Sensor model uses correct units and physical relationships for all six sensor families",()=>{
 const m=getModel();
 assert.equal(Object.keys(m.SENSOR_INFO).length,6);
 close(m.sampleSensor("voltage",30).output,3);
 close(m.sampleSensor("current",5).output,50);
 assert.match(m.sampleSensor("current",5).explanation,/0,25 W/);
 close(m.sampleSensor("temperature",25).output,10);
 close(m.sampleSensor("temperature",50).output,3.5882,0.02);
 close(m.sampleSensor("pressure",5).output,12);
 close(m.sampleSensor("position",40).output,2);
 close(m.sampleSensor("speed",90).output,30);
 assert.equal(m.sampleSensor("pressure",11),null);
 assert.equal(m.sampleSensor("bad",5),null);
 assert.equal(m.sampleSensor("current",NaN),null);
});
test("Pressure 0-10 bar converts to 0-10 V and 4-20 mA and ADC numbers",()=>{
 const m=getModel();
 for(const [p,i] of [[0,4],[2.5,8],[5,12],[7.5,16],[10,20]]){
   const r=m.analogPressure(p);close(r.voltage,p);close(r.current,i);
 }
 assert.equal(m.analogPressure(-1),null);
 assert.equal(m.analogPressure(11),null);
 assert.equal(m.analogPressure(0).adcCode,0);
 assert.equal(m.analogPressure(10).adcCode,1023);
 assert.equal(m.quantize(5,10).code,512);
 assert.equal(m.quantize(-1,10).clipped,true);
 assert.equal(m.quantize(11,10).clipped,true);
 assert.equal(m.quantize(5,1),null);
});
test("Hysteresis retains state between upper and lower threshold with correct boundaries",()=>{
 const m=getModel();let state=0;
 for(const [p,expected] of [[0,0],[5.5,0],[6,1],[5.5,1],[5,0]]){
   state=m.hysteresis(state,p);assert.equal(state,expected,p);
 }
 assert.equal(m.hysteresis(0,5.99),0);
 assert.equal(m.hysteresis(1,5.01),1);
 assert.equal(m.hysteresis(2,5),null);
 assert.equal(m.hysteresis(1,5,4,5),null);
});
test("Quantization step uses 2^bits-1 end codes and differs from accuracy %FS",()=>{
 const m=getModel();
 close(m.quantize(5,8).step,10/255,2e-6);
 close(m.quantize(5,10).step,10/1023,2e-6);
 close(m.quantize(5,12).step,10/4095,2e-6);
 const u=m.uncertainty(5,10,1);
 close(u.accuracyBar,0.1);
 close(u.illustrativeSum,0.1+10/1023/2,2e-6);
 assert.ok(u.accuracyBar>u.resolutionBar);
 assert.equal(m.uncertainty(11,10,1).input,11);
 assert.equal(m.uncertainty(5,10,-1),null);
});
test("Each of six selection exercises requires both appropriate sensing principle and requested output",()=>{
 const m=getModel();
 assert.equal(Object.keys(m.TASKS).length,6);
 for(const [id,t] of Object.entries(m.TASKS)){
  const good=m.evaluateChoice(id,t.correct,t.output);assert.equal(good.correct,true,id);
  const wrongSensor=t.correct==="voltage"?"current":"voltage";
  assert.equal(m.evaluateChoice(id,wrongSensor,t.output).correct,false,id);
  const wrongOut=t.output==="analog"?"pulse":"analog";
  assert.equal(m.evaluateChoice(id,t.correct,wrongOut).correct,false,id);
 }
 assert.equal(m.evaluateChoice("unknown","voltage","analog"),null);
});
test("Lab has A-F experiments with identical four live model blocks as main explanation",()=>{
 const [main,lab]=pages;
 for(const attr of ["data-sensor-model","data-output-model","data-limit-model","data-select-model"])
  assert.equal(modelBlock(main,attr),modelBlock(lab,attr),attr);
 for(const x of "abcdef")assert.match(lab,new RegExp('id="experiment-'+x+'"'));
 assert.equal((lab.match(/class="mer-model"/g)||[]).length,4);
 assert.match(lab,/předpověď|předpovědí|Předpověď/);
});
test("Study comprises 12 chapters and 3 extensions, worksheet 10 graded tasks, test 7 questions + 2 designs",()=>{
 const study=pages[2],work=pages[3],final=pages[4];
 assert.equal((study.match(/<h2>\d+\./g)||[]).length,12);
 assert.equal((study.match(/class="resource-section mer-study-extension"/g)||[]).length,3);
 for(const key of ["NTC","piezorezistivní","Hall","4–20 mA","hystereze","rozlišení","přesnost","enkodér"])assert.ok(study.toLowerCase().includes(key.toLowerCase()),key);
 assert.equal((work.match(/class="worksheet-task"/g)||[]).length,10);
 assert.match(work,/50 bodů/);assert.match(work,/id="protokol"/);
 assert.equal((work.match(/<tr><td>[A-F] ·/g)||[]).length,6);
 assert.equal((final.match(/data-answer=/g)||[]).length,7);
 assert.equal((final.match(/<fieldset><legend>/g)||[]).length,2);
});
test("Teacher's method plan directly respects source ŠVP U04 and outcomes V011-V013 without claiming V014 completed",()=>{
 const doc=fs.readFileSync(path.join(__dirname,"../.github/vyuka/VY_4_02_2026_27.md"),"utf8");
 for(const word of ["MER4-U04","MER4-V011","MER4-V012","MER4-V013","MER4-V014","Dvojhodina 1 (0–90 min)","Dvojhodina 2 (90–180 min)","K REVIZI"]){
  assert.ok(doc.includes(word),word);
 }
 assert.match(doc,/se v tématu 02 samostatně neprokazuje/);
 assert.match(doc,/není.*kalibrovaná|nejsou kalibrovaná/i);
});
