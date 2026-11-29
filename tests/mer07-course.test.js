/* node --test tests/mer07-course.test.js */
"use strict";
const {test}=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const base=path.join(__dirname,"../mechatronika/maturita/07-konstrukce-mikropocitace");
function setup(){
 const elements=new Map(),storage=new Map(),marked=new Map();
 function el(id){
  if(!elements.has(id))elements.set(id,{
   id,innerHTML:"",textContent:"",style:{},handlers:{},scrolls:0,disabled:false,
   addEventListener(name,fn){this.handlers[name]=fn;},
   scrollIntoView(){this.scrolls++;},
   querySelector(selector){
    const m=/^input\[name="q(\d+)"\]:checked$/.exec(selector);
    if(m){const i=Number(m[1]);return marked.has(i)?{value:String(marked.get(i))}:null;}
    return null;
   }
  });
  return elements.get(id);
 }
 const window={confirm(){return true;}};
 const document={getElementById:el};
 const localStorage={getItem(key){return storage.has(key)?storage.get(key):null;},setItem(key,val){storage.set(key,val);}};
 const context={window,document,localStorage,console};vm.createContext(context);
 vm.runInContext(fs.readFileSync(path.join(base,"data.js"),"utf8"),context,{filename:"data.js"});
 vm.runInContext(fs.readFileSync(path.join(base,"app.js"),"utf8"),context,{filename:"app.js"});
 const root=el("rychlokurz");
 return {
  el,root,marked,data:context.window.MER07_DATA,
  nav(i){root.handlers.click({target:{closest(){return {disabled:false,dataset:{nav:String(i)}};}}});},
  click(action,extras={}){root.handlers.click({target:{closest(){return {disabled:false,dataset:{action,...extras}};}}});},
  practice(value){root.handlers.change({target:{matches(s){return s==='input[name="guide-practice"]';},value:String(value)}});},
  submit(){el("finalQuiz").handlers.submit({preventDefault(){}});}
 };
}
test("Otázka 07 má přesně 15 srozumitelných lekcí a odlišný závěrečný test",()=>{
 const a=setup(),d=a.data;
 assert.equal(d.steps.length,15);
 assert.equal(d.finalQuiz.length,15);
 for(const [i,s] of d.steps.entries()){
  assert.ok(s.paragraphs.length>=3,"Krok "+(i+1)+" má mít alespoň tři vysvětlující odstavce");
  assert.equal(s.answers.length,3);
  assert.ok(s.deep.length>=2);
  assert.ok(s.correct>=0&&s.correct<3);
  assert.notEqual(s.question,d.finalQuiz[i].q,"Otázky při výkladu a závěrečný test se nesmějí opakovat doslova");
 }
 const correctCounts=[0,0,0];
 d.finalQuiz.forEach(q=>correctCounts[q.a]++);
 assert.deepEqual(correctCounts,[5,5,5],"Závěrečný test nemá mít předvídatelnou pozici správné odpovědi");
});
test("První krok vysvětluje, ukazuje teplotu a nabízí nezamykající procvičení",()=>{
 const a=setup(),html=a.el("guidedStage").innerHTML;
 assert.match(html,/Kde se vlastně skrývá počítač/);
 assert.match(html,/Malý počítač může být i uvnitř pračky/);
 assert.match(html,/Snímač: 26/);
 assert.match(html,/guide-practice/);
 assert.equal(a.el("guideProgressText").textContent,"Krok 1 z 15");
 a.practice(0);assert.match(a.el("guidedStage").innerHTML,/Ještě ne/);
 a.practice(1);assert.match(a.el("guidedStage").innerHTML,/Správně/);
 a.click("next-step");assert.match(a.el("guidedStage").innerHTML,/Z čeho se mikropočítač skládá/);
});
test("Ukázky nejsou dekorace: krokujeme bloky CPU, instrukci a programový čítač",()=>{
 const a=setup();
 a.nav(1);
 assert.match(a.el("guidedStage").innerHTML,/CPU je výpočetní a řídicí část systému/);
 a.click("next");assert.match(a.el("guidedStage").innerHTML,/Paměť drží instrukce a pracovní data/);
 a.click("next");assert.match(a.el("guidedStage").innerHTML,/I\/O spojuje systém se skutečným světem/);
 a.click("next");assert.match(a.el("guidedStage").innerHTML,/CPU je výpočetní a řídicí část systému/);
 a.nav(4);assert.match(a.el("guidedStage").innerHTML,/Instrukce ADD 5,3 čeká/);
 a.click("next");assert.match(a.el("guidedStage").innerHTML,/FETCH: CPU přečte/);
 a.click("next");assert.match(a.el("guidedStage").innerHTML,/DECODE/);
 a.click("next");assert.match(a.el("guidedStage").innerHTML,/EXECUTE: ALU vypočítá 8/);
 a.nav(5);assert.match(a.el("guidedStage").innerHTML,/PC = <strong>0/);
 a.click("next");assert.match(a.el("guidedStage").innerHTML,/PC = <strong>1/);
});
test("Paměť, adresy a architektury reagují na skutečné kliknutí",()=>{
 const a=setup();
 a.nav(6);assert.match(a.el("guidedStage").innerHTML,/Program: čti snímač/);
 a.click("mode",{value:"1"});assert.match(a.el("guidedStage").innerHTML,/Proměnná teplota = 24/);
 a.click("power");assert.match(a.el("guidedStage").innerHTML,/Pracovní údaj po vypnutí není zachován/);
 a.nav(7);assert.match(a.el("guidedStage").innerHTML,/0x20/);
 a.click("next");assert.match(a.el("guidedStage").innerHTML,/0x21/);
 a.nav(8);assert.match(a.el("guidedStage").innerHTML,/Von Neumann/);
 a.click("next");assert.match(a.el("guidedStage").innerHTML,/Harvard/);
});
test("Řídicí cyklus odlišuje změnu snímače od zpracování CPU",()=>{
 const a=setup();
 a.nav(13);
 assert.match(a.el("guidedStage").innerHTML,/Snímač: 26 °C/);
 a.click("temp-up");a.click("temp-up");
 let h=a.el("guidedStage").innerHTML;
 assert.match(h,/Snímač: 30 °C/);
 assert.match(h,/CPU naposledy přečetla: 26 °C/);
 assert.match(h,/ventilátor: OFF/);
 a.click("process");
 h=a.el("guidedStage").innerHTML;
 assert.match(h,/CPU naposledy přečetla: 30 °C/);
 assert.match(h,/ventilátor: ON/);
});
test("Dobrovolné vysvětlení, odborné podrobnosti a odkazy z ústní osnovy fungují",()=>{
 const a=setup();
 a.click("explain");assert.match(a.el("guidedStage").innerHTML,/Snímač teplotu změří/);
 a.click("details");assert.match(a.el("guidedStage").innerHTML,/V mechatronickém systému rozlišujeme/);
 a.nav(14);assert.match(a.el("guidedStage").innerHTML,/Jak vybrat vhodný mikropočítač/);
 let prevented=false;
 a.el("ustni-priprava").handlers.click({target:{closest(){return {dataset:{guideJump:"3"}};}},preventDefault(){prevented=true;}});
 assert.equal(prevented,true);
 assert.match(a.el("guidedStage").innerHTML,/Co se nachází uvnitř CPU/);
 a.nav(14);a.click("final");assert.equal(a.el("zaverecny-test").scrolls,1);
});
test("Závěrečný test je po výkladu; umí vyhodnotit a resetovat 15 odpovědí",()=>{
 const a=setup();
 const content=a.el("finalQuizQuestions").innerHTML;
 assert.equal((content.match(/class="guide-quiz-question"/g)||[]).length,15);
 a.data.finalQuiz.forEach((q,i)=>a.marked.set(i,q.a));
 a.submit();
 assert.match(a.el("quizSummary").textContent,/Správně 15 z 15/);
 assert.match(a.el("quizFeedback14").textContent,/Správně/);
 a.marked.clear();a.marked.set(0,(a.data.finalQuiz[0].a+1)%3);a.submit();
 assert.match(a.el("quizSummary").textContent,/Správně 0 z 15. Vyplněno 1 z 15/);
 assert.match(a.el("quizFeedback0").textContent,/Ještě ne/);
 assert.match(a.el("quizFeedback1").textContent,/bez odpovědi/);
 a.el("finalQuiz").handlers.reset();
 assert.equal(a.el("quizSummary").textContent,"");
});
test("Samostatná stránka je správně připojená k maturitnímu rozcestníku",()=>{
 const html=fs.readFileSync(path.join(base,"index.html"),"utf8");
 const listing=fs.readFileSync(path.join(base,"..","index.html"),"utf8");
 const css=fs.readFileSync(path.join(base,"lesson.css"),"utf8");
 assert.match(html,/MATURITNÍ OTÁZKA 07/);
 assert.match(html,/src="data.js"><\/script><script src="app.js"/);
 assert.ok(html.indexOf('id="rychlokurz"')<html.indexOf('id="ustni-priprava"'));
 assert.ok(html.indexOf('id="ustni-priprava"')<html.indexOf('id="zaverecny-test"'));
 assert.equal((html.match(/id="finalQuiz"/g)||[]).length,1);
 assert.equal((html.match(/class="oral-outline-card"/g)||[]).length,5);
 assert.match(listing,/class="question active" data-card href="07-konstrukce-mikropocitace\/"/);
 assert.equal((listing.match(/class="question active"/g)||[]).length,7);
 assert.match(css,/\.mer07-flow/);
});

test("Zbývající interaktivní modely reagují: čip, ALU, takt, I/O, sériový přenos a přerušení",()=>{
 const a=setup();
 a.nav(2);a.click("mode",{value:"1"});
 assert.match(a.el("guidedStage").innerHTML,/Mikrořadič:/);
 a.nav(3);a.click("next");a.click("next");
 assert.match(a.el("guidedStage").innerHTML,/ALU: provede 5 \+ 3 = 8/);
 a.nav(9);a.click("next");a.click("next");
 assert.match(a.el("guidedStage").innerHTML,/Hodinové hrany: <strong>2/);
 a.click("reset-demo");
 assert.match(a.el("guidedStage").innerHTML,/Hodinové hrany: <strong>0/);
 a.nav(10);a.click("next");
 assert.match(a.el("guidedStage").innerHTML,/limit překročen/);
 a.nav(11);
 for(let i=0;i<4;i++)a.click("next");
 assert.match(a.el("guidedStage").innerHTML,/Odesláno: <strong>4 \/ 4 bitů/);
 a.nav(12);a.click("sensor-event");
 assert.match(a.el("guidedStage").innerHTML,/čeká na pravidelnou kontrolu/);
 a.click("check-event");
 assert.match(a.el("guidedStage").innerHTML,/Událost byla obsloužena/);
 a.click("interrupt");a.click("sensor-event");
 assert.match(a.el("guidedStage").innerHTML,/Událost byla obsloužena/);
 a.nav(14);a.click("mode",{value:"1"});
 assert.match(a.el("guidedStage").innerHTML,/Výkonnější jednodeskový počítač/);
});
