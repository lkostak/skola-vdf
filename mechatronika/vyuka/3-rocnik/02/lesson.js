"use strict";
(function(){
  const systems={
    robot:{title:"Průmyslový robot",purpose:"Přemísťuje díly mezi pracovišti.",sensor:"Snímače polohy os (enkodéry)",controller:"Řadič robota",actuator:"Elektrické servomotory",mechanics:"Klouby, rameno, chapadlo",energy:"Elektrické napájení",feedback:"Měření polohy os umožňuje zpětnovazební řízení pohybu.",limits:"Příklad víceosého elektrického robota; jiné konstrukce mohou používat další snímače a pohony."},
    cnc:{title:"CNC obráběcí stroj",purpose:"Pohybuje nástrojem nebo obrobkem podle programu.",sensor:"Snímače polohy a otáček os",controller:"CNC řídicí systém",actuator:"Motory os a vřetena",mechanics:"Vedení, převody, vřeteno",energy:"Elektrické napájení",feedback:"U běžných servopohonů se skutečná poloha nebo rychlost porovnává s požadovanou.",limits:"Jde o typický příklad CNC se zpětnou vazbou; konkrétní konstrukce se mohou lišit."},
    abs:{title:"Protiblokovací systém ABS",purpose:"Pomáhá omezovat blokování kol při brzdění.",sensor:"Snímače otáček kol",controller:"Řídicí jednotka ABS",actuator:"Hydraulický modulátor (ventily, čerpadlo)",mechanics:"Brzdy a kola vozidla",energy:"Elektrické napájení řízení a tlak v hydraulickém brzdovém okruhu",feedback:"Otáčky kol se opakovaně vyhodnocují a podle potřeby se upravuje brzdný tlak.",limits:"Zjednodušené funkční schéma. ABS samo nezaručuje kratší brzdnou dráhu."},
    door:{title:"Automatické dveře",purpose:"Otevírají průchod při detekci příchodu osoby.",sensor:"Detektor přítomnosti a překážky",controller:"Řídicí jednotka dveří",actuator:"Elektrický motor s převodem",mechanics:"Křídla nebo posuvné dveře",energy:"Elektrické napájení",feedback:"Detekce překážky a podle konstrukce informace o poloze pomáhají řídit bezpečný pohyb.",limits:"Konkrétní ochranné funkce musí odpovídat použití a bezpečnostním požadavkům."}
  };
  const id=name=>document.getElementById(name);
  const buttons=Array.from(document.querySelectorAll("[data-system]"));
  function renderSystem(key){
    const s=systems[key];if(!s||!id("system-title"))return;
    for(const button of buttons)button.setAttribute("aria-pressed",String(button.dataset.system===key));
    for(const [target,prop] of [["system-title","title"],["system-purpose","purpose"],["role-sensor","sensor"],["role-controller","controller"],["role-actuator","actuator"],["role-mechanics","mechanics"],["role-energy","energy"],["role-feedback","feedback"],["role-limits","limits"]])id(target).textContent=s[prop];
  }
  for(const button of buttons)button.addEventListener("click",()=>renderSystem(button.dataset.system));
  const wheelButtons=Array.from(document.querySelectorAll("[data-wheel]"));
  const absButtons=Array.from(document.querySelectorAll("[data-abs]"));
  let wheel="normal",abs="on";
  const decide=(a,w)=>{
    if(a==="off")return {result:"Bez automatické korekce ABS",detail:w==="risk"?"V modelu není aktivní řízení brzdného tlaku podle rizika blokování. Kolo se může zablokovat; model nepředpovídá, zda k tomu skutečně dojde.":"Při normálním otáčení kola ABS nezasahuje. Při vypnutém ABS však není k dispozici ani případná automatická korekce.",feedback:"Vozidlo stále může brzdit běžnou brzdovou soustavou. Tento model nepočítá síly ani dráhu."};
    if(w==="risk")return {result:"ABS: snížit brzdný tlak",detail:"Řídicí jednotka rozpoznala riziko blokování kola a přikazuje modulátoru dočasně snížit tlak v příslušném brzdovém okruhu.",feedback:"Jakmile se kolo znovu vhodně otáčí, tlak se může opět zvýšit. Regulace se opakuje."};
    return {result:"Bez zásahu ABS",detail:"Snímače neukazují riziko zablokování. ABS v tomto zjednodušeném okamžiku nemusí snižovat brzdný tlak.",feedback:"V reálném vozidle se otáčky kol opakovaně vyhodnocují a tlak se podle potřeby moduluje."};
  };
  function renderABS(){
    if(!id("abs-result"))return;
    for(const button of wheelButtons)button.setAttribute("aria-pressed",String(button.dataset.wheel===wheel));
    for(const button of absButtons)button.setAttribute("aria-pressed",String(button.dataset.abs===abs));
    const state=decide(abs,wheel);
    id("abs-result").textContent=state.result;id("abs-detail").textContent=state.detail;id("abs-feedback").textContent=state.feedback;
  }
  for(const button of wheelButtons)button.addEventListener("click",()=>{wheel=button.dataset.wheel;renderABS();});
  for(const button of absButtons)button.addEventListener("click",()=>{abs=button.dataset.abs;renderABS();});
  window.MER3Lesson02Model={systems,decide};
  const form=id("lesson-check-form"),result=id("quiz-result"),check=id("check-answers");
  const questions=[
    {name:"mer3-02-q1",correct:"b",why:"Průmyslový robot bývá programovatelný víceosý manipulátor; nemusí mít lidskou podobu."},
    {name:"mer3-02-q2",correct:"a",why:"CNC program určuje požadované pohyby a technologické operace. Fyzickou práci vykonají pohony a mechanika."},
    {name:"mer3-02-q3",correct:"c",why:"ABS podle informace o otáčení kol upravuje brzdný tlak. Neznamená to trvalé vypnutí brzd."},
    {name:"mer3-02-q4",correct:"a",why:"Pneumatický válec využívá tlak stlačeného vzduchu; datový signál může jen řídit ventil."}
  ];
  if(form&&result&&check){
    check.addEventListener("click",()=>{
      result.replaceChildren();let score=0,unanswered=0;
      const heading=document.createElement("strong");
      for(const [i,q] of questions.entries()){
        const chosen=form.querySelector('input[name="'+q.name+'"]:checked');
        const ok=chosen&&chosen.value===q.correct;if(ok)score++;if(!chosen)unanswered++;
        const p=document.createElement("p");p.className=ok?"quiz-correct":"quiz-wrong";p.textContent="Otázka "+(i+1)+": "+(!chosen?"bez odpovědi. ":ok?"správně. ":"zkus znovu. ")+q.why;result.appendChild(p);
      }
      heading.textContent="Správně "+score+" ze 4"+(unanswered?" · bez odpovědi "+unanswered:"")+".";result.prepend(heading);
    });
    form.addEventListener("reset",()=>result.replaceChildren());
  }
  renderSystem("robot");renderABS();
})();