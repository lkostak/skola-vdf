"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const root=path.join(__dirname,"../mechatronika/vyuka/3-rocnik/01");
const html=fs.readFileSync(path.join(root,"index.html"),"utf8");
const js=fs.readFileSync(path.join(root,"lesson.js"),"utf8");
function model(){
  const w={};
  const d={querySelectorAll(){return []},getElementById(){return null}};
  vm.runInNewContext(js,{window:w,document:d},{timeout:1000});
  return w.MER3Lesson01Model;
}
test("Lesson presents ten logically connected explanations before a self-application",()=>{
  const marked=[...html.matchAll(/<section[^>]*data-explain-step="(\d+)"[^>]*>/g)].map(m=>({n:Number(m[1]),tag:m[0]}));
  assert.deepEqual(marked.map(x=>x.n),[1,2,3,4,5,6,7,8,9,10]);
  for(const id of ["duvody","urovne","system","algoritmus","zaklad","casti","informace-energie","dopravnik","regulace","modelovani","automatizace","zavora"]){
    assert.match(html,new RegExp('id="'+id+'"'),id);
  }
  for(const phrase of ["Od nástroje přes mechanizaci k automatizaci","Systém můžeme nejprve zkoumat jako černou skříňku","Co znamená řídit proces a co je algoritmus?","Pět stavebních částí","Informace a energie putují různými cestami","Celý systém: třídicí dopravník","Proveď povel, nebo sleduj výsledek?","Co nám říká model a co ještě musíme ověřit?","Kdy má automatizace skutečně smysl?","Rozebereš automatickou závoru?"])
    assert.ok(html.includes(phrase),phrase);
  assert.equal((html.match(/class="m-hour-banner"/g)||[]).length,3);
  assert.ok((html.match(/class="m-bridge"/g)||[]).length>=8);
  assert.ok((html.match(/class="m-optional"/g)||[]).length>=4);
  assert.doesNotMatch(html,/class="topic topic-accordion"/);
});
test("Original portal identity and stable lesson navigation",()=>{
  assert.match(html,/\.\.\/\.\.\/\.\.\/\.\.\/assets\/css\/site\.css/);
  assert.match(html,/href="\.\.\/02\/"/);
  assert.match(html,/href="\.\.\/"/);
  assert.match(html,/data-lesson="1"/);
});
test("Conveyor model exposes consequences of failed sensor",()=>{
  const m=model();
  assert.equal(m.chooseSort("metal",true).destination,"KOV");
  assert.equal(m.chooseSort("metal",true).correct,true);
  assert.equal(m.chooseSort("metal",false).destination,"OSTATNÍ");
  assert.equal(m.chooseSort("metal",false).correct,false);
  assert.equal(m.chooseSort("other",false).correct,true);
  assert.equal(m.chooseSort("other",true).detected,false);
});
test("Thermostat feedback differs from fixed timer",()=>{
  const m=model();
  assert.equal(m.chooseHeat("timer",26).heating,true);
  assert.equal(m.chooseHeat("timer",26).usesFeedback,false);
  assert.equal(m.chooseHeat("thermostat",18).heating,true);
  assert.equal(m.chooseHeat("thermostat",26).heating,false);
  assert.equal(m.chooseHeat("thermostat",22).heating,false);
  assert.equal(m.chooseHeat("thermostat",26).usesFeedback,true);
});
test("Controls are unique and work without network libraries",()=>{
  for(const id of ["sensor-working","room-temperature","conveyor-result","conveyor-feedback","heating-state","heating-feedback","barrier-reveal","barrier-solution"])
    assert.equal((html.match(new RegExp('id="'+id+'"',"g"))||[]).length,1,id);
  assert.equal((html.match(/data-material="/g)||[]).length,2);
  assert.equal((html.match(/data-mode="/g)||[]).length,2);
  assert.doesNotMatch(html,/<script[^>]+src="https?:/);
});

test("Revised first lesson follows the shared learning sequence",()=>{
  for(const id of ["cile","duvody","urovne","system","algoritmus","zaklad","casti","dopravnik","regulace","modelovani","automatizace","zavora","overeni"])
    assert.match(html,new RegExp('id="'+id+'"'),id);
  for(const phrase of ["Co se v této lekci naučíš?","Nejdřív předpověz","Hotovo máš, když:","Ověř si, že rozumíš"])
    assert.ok(html.includes(phrase),phrase);
  assert.equal((html.match(/class="lesson-goals-grid"/g)||[]).length,1);
  assert.equal((html.match(/<fieldset>/g)||[]).length,4);
  assert.equal((html.match(/class="lesson-predict"/g)||[]).length,2);
  assert.match(html,/class="content mechatronika-01 lesson-standard"/);
  assert.match(html,/learning-path\.css/);
  assert.match(html,/learning-path\.js/);
  assert.match(html,/id="m-concept-lab"/);
  assert.equal((html.match(/data-concept-choice="/g)||[]).length,3);
  assert.match(js,/quiz\.addEventListener\("reset"/);
  assert.match(js,/result\.replaceChildren\(\)/);
  assert.match(html,/Časovač je zde právě v zapnutém desetiminutovém intervalu/);
});

test("Information flow arrows have local arrowheads without spurious diagonals",()=>{
  assert.match(html,/d="M242 87 l10 7 -10 7 M453 87 l10 7 -10 7"/);
  assert.doesNotMatch(html,/M453 87 10 7-10 7/);
});

test("Formative self-check evaluates answers and can be reset",()=>{
  const handlers={};
  const answers={"mer3-q1":"b","mer3-q2":"b","mer3-q3":"a","mer3-q4":"c"};
  const result={children:[],replaceChildren(){this.children=[]},appendChild(child){this.children.push(child)}};
  const quiz={
    addEventListener(type,fn){handlers["quiz:"+type]=fn},
    querySelector(selector){
      const match=selector.match(/name="([^"]+)"/);
      return match?{value:answers[match[1]]}:null;
    }
  };
  const button={addEventListener(type,fn){handlers["button:"+type]=fn}};
  const document={
    querySelectorAll(){return []},
    getElementById(id){return ({"lesson-check-form":quiz,"check-answers":button,"quiz-result":result})[id]||null},
    createElement(){return {textContent:"",className:""}}
  };
  vm.runInNewContext(js,{window:{},document},{timeout:1000});
  assert.equal(typeof handlers["button:click"],"function");
  handlers["button:click"]();
  assert.match(result.children[0].textContent,/Správně 4 ze 4/);
  assert.equal(result.children.filter(x=>x.className==="quiz-correct").length,5);
  answers["mer3-q2"]="a";
  handlers["button:click"]();
  assert.match(result.children[0].textContent,/Správně 3 ze 4/);
  assert.ok(result.children.some(x=>x.className==="quiz-wrong"));
  handlers["quiz:reset"]();
  assert.equal(result.children.length,0);
});
