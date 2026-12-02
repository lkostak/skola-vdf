"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const root=path.join(__dirname,"../mechatronika/vyuka/3-rocnik/05");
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
test("All five topic 05 views exist, cross-link and resolve local links",()=>{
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
test("Topic 05 explanation has seven outline points, both models and formative check",()=>{
  const html=pages[0].html;
  assert.equal((html.match(/<details><summary><span>0[1-7]<\/span>/g)||[]).length,7);
  for(const id of ["cile","kostra","cesta","typy","zesileni","model-zes","proud","napajeni","navrh","overeni","amplifier-demo","loop-demo"])
    assert.match(html,new RegExp('id="'+id+'"'));
  assert.equal((html.match(/class="lesson-predict"/g)||[]).length,2);
  assert.equal((html.match(/class="lesson-criterion"/g)||[]).length,1);
  assert.equal((html.match(/name="mer3-05-q[1-4]"/g)||[]).length,12);
  for(const concept of ["tenzometrický","4–20 mA","Přístrojový","24 V","A/D","saturace"])
    assert.ok(html.toLowerCase().includes(concept.toLowerCase()),"missing concept "+concept);
});
test("Laboratory reuses identical interactive model markup and scripts",()=>{
  const main=pages[0].html,lab=pages[1].html;
  assert.equal((main.match(/class="mer-demo"/g)||[]).length,2);
  assert.equal((lab.match(/class="mer-demo"/g)||[]).length,2);
  for(const id of ["amplifier-demo","loop-demo"])assert.equal(divById(main,id),divById(lab,id),id+" must share markup");
  assert.match(lab,/<script src="\.\.\/lesson\.js"><\/script>/);
  assert.match(lab,/data-preset-amp="100-200"/);
  assert.match(lab,/data-preset-pressure="10"/);
  assert.match(lab,/EXPERIMENT C/);
});
test("Amplifier model computes gain and clipping; 4–20 mA model scales pressure and ADC",()=>{
  const js=fs.readFileSync(path.join(root,"lesson.js"),"utf8");
  const window={},document={getElementById(){return null}};
  vm.runInNewContext(js,{window,document},{timeout:1000});
  const m=window.MER3Lesson05Model;assert.ok(m);
  assert.equal(m.amplifier(20,100).outputV,2);
  assert.equal(m.amplifier(25,100).outputV,2.5);
  assert.equal(m.amplifier(100,200).idealV,20);
  assert.equal(m.amplifier(100,200).outputV,10);
  assert.equal(m.amplifier(100,200).saturated,true);
  assert.equal(m.amplifier(100,100).saturated,false);
  assert.equal(m.amplifier(-1,10),null);
  assert.equal(m.amplifier(10,0),null);
  assert.equal(m.currentLoop(0).currentMa,4);
  assert.equal(m.currentLoop(0).voltageV,1);
  assert.equal(m.currentLoop(0).adcCode,410);
  assert.equal(m.currentLoop(5).currentMa,12);
  assert.equal(m.currentLoop(5).voltageV,3);
  assert.equal(m.currentLoop(5).adcCode,1229);
  assert.equal(m.currentLoop(5).recoveredBar,5);
  assert.equal(m.currentLoop(10).currentMa,20);
  assert.equal(m.currentLoop(10).voltageV,5);
  assert.equal(m.currentLoop(10).adcCode,2048);
  assert.equal(m.currentLoop(10).maxCode,4095);
  assert.equal(m.currentLoop(11),null);
  assert.match(pages[0].html,/Počítáme s kladným stejnosměrným signálem/);
  assert.match(pages[0].html,/Zátěž, napájení smyčky/);
});
test("Study material and 50-point worksheet are printable and cover SVP V007",()=>{
  const study=pages[2].html,worksheet=pages[3].html;
  assert.match(study,/window\.print\(\)/);
  assert.match(worksheet,/window\.print\(\)/);
  for(const concept of ["Přístrojový zesilovač","CMRR","tenzometrický","4–20 mA","250 Ω","A/D","24 V","saturace"])
    assert.ok(study.toLowerCase().includes(concept.toLowerCase()),"missing study topic "+concept);
  assert.match(study,/G = 2 V \/ 0,020 V/);
  assert.match(study,/1229/);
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
test("Course lists topic 05 as draft and preserves 32 topics and future outlines",()=>{
  const js=fs.readFileSync(path.join(root,"../lessons.js"),"utf8");
  const course=JSON.parse(js.split("window.MER3_COURSE=")[1].replace(/;\s*$/,""));
  assert.equal(course.lessons.length,32);
  assert.equal(course.lessons[4].title,"Signály, zesilovače a napájení");
  assert.equal(course.lessons[4].status,"draft");
  assert.equal(course.lessons[6].status,"draft");
  assert.equal(course.lessons[7].status,"draft");
  assert.equal(course.lessons[8].status,"draft");
  assert.equal(course.lessons[9].status,"draft");
  assert.equal(course.lessons[10].status,"draft");
  assert.equal(course.lessons[11].status,"draft");
  assert.equal(course.lessons[12].status,"draft");
  assert.equal(course.lessons[13].status,"outline");
  assert.deepEqual(course.lessons[4].svpOutcomes,[7]);
});
