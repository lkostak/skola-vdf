"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const root=path.join(__dirname,"../mechatronika/vyuka/3-rocnik/03");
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
test("All five topic 03 views exist, cross-link and resolve local links",()=>{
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
test("Topic 03 explanation has seven outline points, both models and formative check",()=>{
  const html=pages[0].html;
  assert.equal((html.match(/<details><summary><span>0[1-7]<\/span>/g)||[]).length,7);
  for(const id of ["cile","kostra","princip","elektrika","pneumatika","hydraulika","znacky","sila","navrh","overeni","media-demo","force-demo"])
    assert.match(html,new RegExp('id="'+id+'"'));
  assert.ok((html.match(/class="lesson-predict"/g)||[]).length>=7,"original four predictions and three new engineering predictions");
  assert.equal((html.match(/class="lesson-criterion"/g)||[]).length,1);
  assert.equal((html.match(/name="mer3-03-q[1-4]"/g)||[]).length,12);
  assert.match(html,/Schematická značka/);
  assert.match(html,/Povel STOP/);
});
test("Laboratory reuses identical interactive model markup and scripts",()=>{
  const main=pages[0].html,lab=pages[1].html;
  assert.equal((main.match(/class="mer-demo"/g)||[]).length,2);
  assert.equal((lab.match(/class="mer-demo"/g)||[]).length,2);
  for(const id of ["media-demo","force-demo"])assert.equal(divById(main,id),divById(lab,id),id+" must share markup");
  assert.match(lab,/<script src="\.\.\/lesson\.js"><\/script>/);
  assert.match(lab,/data-preset-media="hydraulic-on"/);
  assert.match(lab,/data-preset-force="pneumatic-64"/);
  assert.equal((lab.match(/<article><svg /g)||[]).length,5);
});
test("Energy medium and ideal cylinder force models are correct and limited",()=>{
  const js=fs.readFileSync(path.join(root,"lesson.js"),"utf8");
  const window={},document={querySelectorAll(){return []},getElementById(){return null}};
  vm.runInNewContext(js,{window,document},{timeout:1000});
  const m=window.MER3Lesson03Model;assert.ok(m);
  assert.deepEqual(Object.keys(m.media),["electric","pneumatic","hydraulic"]);
  assert.match(m.media.pneumatic.energy,/Stlačený vzduch/);
  assert.match(m.media.hydraulic.energy,/kapalina/);
  assert.match(m.mediaState("pneumatic","off").detail,/závisí na zapojení/);
  const pneu=m.idealForce(6,32).forceN;
  const hydraulic=m.idealForce(80,32).forceN;
  assert.ok(Math.abs(pneu-482.55)<0.2,"6 bar d32 ~483 N");
  assert.ok(Math.abs(hydraulic-6433.98)<0.2,"80 bar d32 ~6434 N");
  assert.ok(Math.abs(m.idealForce(6,64).forceN/pneu-4)<1e-10,"double diameter quadruples area and force");
  assert.equal(m.presets.pneumatic.pressure,6);
  assert.equal(m.presets.hydraulic.pressure,80);
  assert.match(pages[0].html,/Nezahrnuje tření, protitlak/);
  assert.match(pages[1].html,/nenahrazují bezpečnostní návrh/);
});
test("Study material and 50-point worksheet are printable and explain correct units",()=>{
  const study=pages[2].html,worksheet=pages[3].html;
  assert.match(study,/window\.print\(\)/);
  assert.match(worksheet,/window\.print\(\)/);
  assert.match(study,/1 bar = 100 000 Pa/);
  assert.match(study,/483 N/);
  assert.match(study,/6 434 N/);
  assert.match(study,/Čerpadlo dodává průtok/);
  assert.match(study,/schematické značky/);
  assert.equal((worksheet.match(/class="worksheet-task"/g)||[]).length,10);
  assert.match(worksheet,/Celkem 50 bodů/);
  const css=fs.readFileSync(path.join(root,"../01/resource.css"),"utf8");
  assert.match(css,/@media print/);
  assert.match(css,/@page\{size:A4/);
});
test("Final test has seven closed questions, two open tasks and functioning scoring",()=>{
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
test("Course lists topic 03 as draft while preserving 32 topics and future outlines",()=>{
  const js=fs.readFileSync(path.join(root,"../lessons.js"),"utf8");
  const course=JSON.parse(js.split("window.MER3_COURSE=")[1].replace(/;\s*$/,""));
  assert.equal(course.lessons.length,32);
  assert.equal(course.lessons[2].title,"Elektrické, pneumatické a hydraulické systémy");
  assert.equal(course.lessons[2].status,"draft");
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
  assert.deepEqual(course.lessons[2].svpOutcomes,[5]);
});
