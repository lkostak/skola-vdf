"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const root=path.join(__dirname,"../mechatronika/vyuka/3-rocnik/04");
const views=[
  ["Výklad","index.html"],
  ["Laboratoř","laborator/index.html"],
  ["Studijní materiál","studijni-material/index.html"],
  ["Pracovní list","pracovni-list/index.html"],
  ["Test","test/index.html"]
];
const pages=views.map(([name,file])=>({name,file,html:fs.readFileSync(path.join(root,file),"utf8")}));
function divById(html,id){
  const at=html.indexOf('id="'+id+'"');assert.ok(at>0,"missing "+id);
  const start=html.lastIndexOf("<div",at);
  const tags=/<\/?div\b[^>]*>/g;tags.lastIndex=start;
  let depth=0,match;
  while((match=tags.exec(html))){
    depth+=match[0].startsWith("</")?-1:1;
    if(depth===0)return html.slice(start,tags.lastIndex);
  }
  throw Error("unbalanced div "+id);
}
test("All five topic 04 views exist, cross-link and resolve local links",()=>{
  for(const page of pages){
    assert.match(page.html,/class="lesson-tabs"/,page.name);
    for(const [name] of views)assert.ok(page.html.includes(name),page.name+" should show "+name);
    assert.equal((page.html.match(/aria-current="page"/g)||[]).length,1,page.name+" one active tab");
    const ids=[...page.html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
    assert.equal(new Set(ids).size,ids.length,page.name+" duplicate IDs");
    const hrefs=[...page.html.matchAll(/\bhref="([^"]+)"/g)].map(x=>x[1]);
    for(const href of hrefs){
      if(href.startsWith("#")){assert.ok(ids.includes(href.slice(1)),page.name+" missing anchor "+href);continue;}
      if(href.startsWith("http")||href.startsWith("mailto:"))continue;
      const clean=href.split("#")[0].split("?")[0];
      if(clean)assert.ok(fs.existsSync(path.resolve(root,path.dirname(page.file),clean)),page.name+": missing relative path "+href);
    }
  }
});
test("Topic 04 explanation has seven outline points, both models and formative check",()=>{
  const html=pages[0].html;
  assert.equal((html.match(/<details><summary><span>0[1-7]<\/span>/g)||[]).length,7);
  for(const id of ["cile","kostra","princip","prostredi","prutok","poloha","otacky","spolehlivost","navrh","overeni","detector-demo","rpm-demo"])
    assert.match(html,new RegExp('id="'+id+'"'));
  assert.equal((html.match(/class="lesson-predict"/g)||[]).length,4);
  assert.equal((html.match(/class="lesson-criterion"/g)||[]).length,1);
  assert.equal((html.match(/name="mer3-04-q[1-4]"/g)||[]).length,12);
  for(const concept of ["Pt100","NTC","Termočlánek","piezorezistivní","vlhkosti","Průtok","pH","Hallův","Enkodér"])
    assert.ok(html.includes(concept),"missing sensor concept "+concept);
});
test("Laboratory reuses identical interactive model markup and scripts",()=>{
  const main=pages[0].html,lab=pages[1].html;
  assert.equal((main.match(/class="mer-demo"/g)||[]).length,2);
  assert.equal((lab.match(/class="mer-demo"/g)||[]).length,2);
  for(const id of ["detector-demo","rpm-demo"])assert.equal(divById(main,id),divById(lab,id),id+" must share markup");
  assert.match(lab,/<script src="\.\.\/lesson\.js"><\/script>/);
  assert.match(lab,/data-preset-detector="inductive-plastic-4"/);
  assert.match(lab,/data-preset-rpm="135-20-1"/);
  assert.match(lab,/EXPERIMENT C/);
});
test("Detector model distinguishes steel/plastic, range and touch; RPM mathematics is correct",()=>{
  const js=fs.readFileSync(path.join(root,"lesson.js"),"utf8");
  const window={},document={querySelectorAll(){return []},getElementById(){return null}};
  vm.runInNewContext(js,{window,document},{timeout:1000});
  const m=window.MER3Lesson04Model;assert.ok(m);
  assert.deepEqual(Object.keys(m.detectors),["inductive","capacitive","optical","mechanical"]);
  assert.equal(m.detect("inductive","steel",4).detected,true);
  assert.equal(m.detect("inductive","plastic",4).detected,false);
  assert.equal(m.detect("inductive","steel",12).detected,false);
  assert.equal(m.detect("capacitive","plastic",6).detected,true);
  assert.equal(m.detect("optical","plastic",30).detected,true);
  assert.equal(m.detect("mechanical","steel",0).detected,true);
  assert.equal(m.detect("mechanical","steel",4).detected,false);
  assert.equal(m.detect("optical","steel",-2),null);
  assert.equal(m.countPulses(135,1,1),2);
  assert.equal(m.rpmFromPulses(2,1,1),120);
  assert.equal(m.countPulses(135,20,1),45);
  assert.equal(m.rpmFromPulses(45,20,1),135);
  assert.equal(m.rpmFromPulses(100,20,2),150);
  assert.equal(m.rpmFromPulses(1,1,5),12);
  assert.equal(m.rpmFromPulses(1,0,1),null);
  assert.match(pages[0].html,/Nejde o univerzální technické parametry/);
  assert.match(pages[0].html,/skutečný počet závisí také na okamžiku začátku okna/);
});
test("Study material and 50-point worksheet are printable and cover SVP sensor range",()=>{
  const study=pages[2].html,worksheet=pages[3].html;
  assert.match(study,/window\.print\(\)/);
  assert.match(worksheet,/window\.print\(\)/);
  for(const concept of ["Pt100","NTC","Termočlánek","tlak","vlhkost","Průtok","pH","otáčky","úhel"])
    assert.ok(study.toLowerCase().includes(concept.toLowerCase()),"missing study topic "+concept);
  assert.match(study,/n = 60 × N \/ \(P × t\)/);
  assert.match(study,/150 ot\/min/);
  assert.match(study,/Rozlišení/);
  assert.equal((worksheet.match(/class="worksheet-task"/g)||[]).length,10);
  assert.match(worksheet,/Celkem 50 bodů/);
  const css=fs.readFileSync(path.join(root,"../01/resource.css"),"utf8");
  assert.match(css,/@media print/);
  assert.match(css,/@page\{size:A4/);
});
test("Final test has seven closed questions, two open tasks and working scoring",()=>{
  const html=pages[4].html;
  assert.equal((html.match(/data-correct="[0-2]"/g)||[]).length,7);
  assert.equal((html.match(/<textarea /g)||[]).length,2);
  assert.equal((html.match(/class="feedback"/g)||[]).length,7);
  assert.match(html,/Výsledek se nikam neodesílá ani neukládá/);
  const handlers={};
  const items=Array.from({length:7},(_,i)=>{
    const feedback={hidden:true,textContent:""},answer={value:String(i%3)};
    return {dataset:{correct:answer.value,explanation:"Vysvětlení "+i},feedback,answer,
      querySelector(selector){return selector.includes("radio")?this.answer:this.feedback}};
  });
  const form={querySelectorAll(selector){assert.equal(selector,"fieldset[data-correct]");return items},
    addEventListener(event,fn){handlers["form:"+event]=fn}};
  const button={addEventListener(event,fn){handlers["button:"+event]=fn}};
  const score={hidden:true,textContent:""};
  const document={getElementById(id){return ({"final-test":form,"evaluate-test":button,"final-score":score})[id]||null}};
  vm.runInNewContext(fs.readFileSync(path.join(root,"test/test.js"),"utf8"),{document},{timeout:1000});
  handlers["button:click"]();assert.match(score.textContent,/Správně 7 ze 7/);
  items[2].answer.value="9";handlers["button:click"]();assert.match(score.textContent,/Správně 6 ze 7/);
  assert.match(items[2].feedback.textContent,/Zkus to promyslet znovu/);
  handlers["form:reset"]();assert.equal(score.hidden,true);
  assert.ok(items.every(item=>item.feedback.hidden===true));
});
test("Course lists topic 04 as draft and preserves 32 topics and future outlines",()=>{
  const js=fs.readFileSync(path.join(root,"../lessons.js"),"utf8");
  const course=JSON.parse(js.split("window.MER3_COURSE=")[1].replace(/;\s*$/,""));
  assert.equal(course.lessons.length,32);
  assert.equal(course.lessons[3].title,"Snímače a měření veličin");
  assert.equal(course.lessons[3].status,"draft");
  assert.equal(course.lessons[4].status,"draft");
  assert.equal(course.lessons[6].status,"draft");
  assert.equal(course.lessons[7].status,"draft");
  assert.equal(course.lessons[8].status,"draft");
  assert.equal(course.lessons[9].status,"draft");
  assert.equal(course.lessons[10].status,"draft");
  assert.equal(course.lessons[11].status,"draft");
  assert.equal(course.lessons[12].status,"draft");
  assert.equal(course.lessons[13].status,"outline");
  assert.deepEqual(course.lessons[3].svpOutcomes,[6]);
});
