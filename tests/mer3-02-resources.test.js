"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const root=path.join(__dirname,"../mechatronika/vyuka/3-rocnik/02");
const views=[
  ["Výklad","index.html"],
  ["Laboratoř","laborator/index.html"],
  ["Studijní materiál","studijni-material/index.html"],
  ["Pracovní list","pracovni-list/index.html"],
  ["Test","test/index.html"]
];
const pages=views.map(([name,file])=>({name,file,html:fs.readFileSync(path.join(root,file),"utf8")}));
function divBlock(html,cls){
  const start=html.indexOf('<div class="'+cls);
  assert.notEqual(start,-1,cls+" must exist");
  const tags=/<\/?div\b[^>]*>/g;tags.lastIndex=start;
  let depth=0,match;
  while((match=tags.exec(html))){
    depth+=match[0].startsWith("</")?-1:1;
    if(depth===0)return html.slice(start,tags.lastIndex);
  }
  throw Error("unbalanced div "+cls);
}
test("All five topic 02 learning views exist, cross-link and have valid local paths",()=>{
  for(const page of pages){
    assert.match(page.html,/class="lesson-tabs"/,page.name);
    for(const [name] of views)assert.ok(page.html.includes(name),page.name+" should show "+name);
    assert.equal((page.html.match(/aria-current="page"/g)||[]).length,1,page.name+" must have one active tab");
    const ids=[...page.html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
    assert.equal(new Set(ids).size,ids.length,page.name+" duplicate IDs");
    const hrefs=[...page.html.matchAll(/\bhref="([^"]+)"/g)].map(x=>x[1]);
    for(const href of hrefs){
      if(href.startsWith("#")){assert.ok(ids.includes(href.slice(1)),page.name+" broken anchor "+href);continue;}
      if(href.startsWith("http")||href.startsWith("mailto:"))continue;
      const clean=href.split("#")[0].split("?")[0];
      if(clean)assert.ok(fs.existsSync(path.resolve(root,path.dirname(page.file),clean)),page.name+": missing relative path "+href);
    }
  }
});
test("Topic 02 has the seven-point outline, two demonstrations and formative quiz",()=>{
  const html=pages[0].html;
  assert.equal((html.match(/<details><summary><span>0[1-7]<\/span>/g)||[]).length,7);
  for(const id of ["cile","kostra","prehled","robot","cnc","abs","media","rozbor","ukol","overeni"])
    assert.match(html,new RegExp('id="'+id+'"'));
  assert.equal((html.match(/class="lesson-predict"/g)||[]).length,4);
  assert.equal((html.match(/class="lesson-criterion"/g)||[]).length,1);
  assert.equal((html.match(/name="mer3-02-q[1-4]"/g)||[]).length,12);
});
test("Laboratory reuses exactly the same two simulation markups",()=>{
  const main=pages[0].html,lab=pages[1].html;
  for(const cls of ["mer-demo"]){
    const re=/<div class="mer-demo"/g;
    assert.equal((main.match(re)||[]).length,2);
    assert.equal((lab.match(re)||[]).length,2);
  }
  for(const id of ["system-demo","abs-demo"]){
    const startMain=main.indexOf('id="'+id+'"'),startLab=lab.indexOf('id="'+id+'"');
    assert.ok(startMain>0&&startLab>0,id);
    const cls="mer-demo";
    function blocks(html){const all=[];let offset=0;while(true){const i=html.indexOf('<div class="'+cls,offset);if(i<0)break;const fragment=divBlock(html.slice(i),cls);all.push(fragment);offset=i+fragment.length;}return all;}
    const get=html=>blocks(html).find(x=>x.includes('id="'+id+'"'));
    assert.equal(get(main),get(lab),id+" must share markup");
  }
  assert.match(lab,/<script src="\.\.\/lesson\.js"><\/script>/);
  assert.match(lab,/data-preset-system="cnc"/);
  assert.match(lab,/data-preset-abs="on-risk"/);
});
test("ABS decision model is explicit about feedback and physical limitations",()=>{
  const js=fs.readFileSync(path.join(root,"lesson.js"),"utf8");
  const window={};
  const document={querySelectorAll(){return []},getElementById(){return null}};
  vm.runInNewContext(js,{window,document},{timeout:1000});
  const m=window.MER3Lesson02Model;
  assert.ok(m);
  assert.equal(Object.keys(m.systems).length,4);
  assert.match(m.decide("on","risk").result,/snížit brzdný tlak/);
  assert.match(m.decide("off","risk").result,/Bez automatické korekce/);
  assert.match(m.decide("on","normal").result,/Bez zásahu/);
  assert.match(m.decide("off","normal").result,/Bez automatické korekce/);
  assert.match(pages[0].html,/ABS nemusí na každém povrchu zkrátit brzdnou dráhu/);
  assert.match(pages[1].html,/nenahrazují fyzikální simulaci/);
});
test("Study material and worksheet are print-ready and worksheet has 50 points",()=>{
  const study=pages[2].html,worksheet=pages[3].html;
  assert.match(study,/window\.print\(\)/);
  assert.match(worksheet,/window\.print\(\)/);
  assert.match(study,/Robot a manipulátor/);
  assert.match(study,/CNC: řízení pohybu/);
  assert.match(study,/ABS: zpětná vazba/);
  assert.match(study,/Řešený návrh: balicí stanice/);
  assert.equal((worksheet.match(/class="worksheet-task"/g)||[]).length,10);
  assert.match(worksheet,/Celkem 50 bodů/);
  const css=fs.readFileSync(path.join(root,"../01/resource.css"),"utf8");
  assert.match(css,/@media print/);
  assert.match(css,/@page\{size:A4/);
});
test("Final test has seven closed and two open questions, scoring and reset",()=>{
  const html=pages[4].html;
  assert.equal((html.match(/data-correct="[0-2]"/g)||[]).length,7);
  assert.equal((html.match(/<textarea /g)||[]).length,2);
  assert.equal((html.match(/class="feedback"/g)||[]).length,7);
  assert.match(html,/Výsledek se nikam neodesílá ani neukládá/);
  const handlers={};
  const items=Array.from({length:7},(_,i)=>{
    const feedback={hidden:true,textContent:""};
    const answer={value:String(i%3)};
    return {dataset:{correct:answer.value,explanation:"Vysvětlení "+i},feedback,answer,
      querySelector(selector){return selector.includes("radio")?this.answer:this.feedback}};
  });
  const form={
    querySelectorAll(selector){assert.equal(selector,"fieldset[data-correct]");return items},
    addEventListener(event,fn){handlers["form:"+event]=fn}
  };
  const button={addEventListener(event,fn){handlers["button:"+event]=fn}};
  const score={hidden:true,textContent:""};
  const document={getElementById(id){return ({"final-test":form,"evaluate-test":button,"final-score":score})[id]||null}};
  vm.runInNewContext(fs.readFileSync(path.join(root,"test/test.js"),"utf8"),{document},{timeout:1000});
  handlers["button:click"]();
  assert.match(score.textContent,/Správně 7 ze 7/);
  items[2].answer.value="9";
  handlers["button:click"]();
  assert.match(score.textContent,/Správně 6 ze 7/);
  assert.match(items[2].feedback.textContent,/Zkus to promyslet znovu/);
  handlers["form:reset"]();
  assert.equal(score.hidden,true);
  assert.ok(items.every(item=>item.feedback.hidden===true));
});
test("Course lists topic 02 as draft and preserves all 32 topics",()=>{
  const js=fs.readFileSync(path.join(root,"../lessons.js"),"utf8");
  const course=JSON.parse(js.split("window.MER3_COURSE=")[1].replace(/;\s*$/,""));
  assert.equal(course.lessons.length,32);
  assert.equal(course.lessons[1].title,"Mechatronika a robotika kolem nás");
  assert.equal(course.lessons[1].status,"draft");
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
});
