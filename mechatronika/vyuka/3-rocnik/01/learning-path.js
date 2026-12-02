"use strict";
/* Téma 01: formativní interakce. Bez ukládání a bez externích služeb. */
(function(){
  const root=document.getElementById("m-concept-lab");
  if(!root)return;
  const cases=[
    {text:"Člověk otáčí klikou navijáku a zvedá břemeno.",answer:"tool",ok:"Sílu i rozhodnutí dodává člověk. Nástroj práci umožňuje, ale neřídí ji sám.",hint:"Kdo dodává energii a kdo přímo ovládá pohyb?"},
    {text:"Motor zvedá břemeno, ale člověk musí tlačítko držet a sám poznat, kdy má pohyb zastavit.",answer:"mech",ok:"Stroj převzal fyzickou práci, člověk ale stále řídí začátek i konec pohybu.",hint:"Motor sám o sobě ještě neznamená automatické rozhodování."},
    {text:"Po stisku START motor zvedá břemeno a řídicí obvod jej sám zastaví, když snímač ohlásí dosažení horní polohy.",answer:"auto",ok:"Zařízení používá informaci ze snímače a samo vykoná dílčí řídicí rozhodnutí. Jde o automatizovaný úkon.",hint:"Kdo rozhodne o zastavení podle informace ze snímače?"}
  ];
  const byId=id=>document.getElementById(id);
  const buttons=Array.from(root.querySelectorAll("[data-concept-choice]"));
  const next=byId("m-concept-next"),feedback=byId("m-concept-feedback");
  let index=0,solved=false;
  function show(){
    const item=cases[index];
    byId("m-concept-counter").textContent="Situace "+(index+1)+" ze "+cases.length;
    byId("m-concept-prompt").textContent=item.text;
    feedback.textContent="Vyber odpověď a zkus ji nejprve zdůvodnit.";
    feedback.removeAttribute("data-result");
    solved=false;
    for(const button of buttons)button.setAttribute("aria-pressed","false");
    next.disabled=true;
    next.textContent=index===cases.length-1?"Zopakovat všechny situace ↻":"Další situace →";
  }
  for(const button of buttons)button.addEventListener("click",()=>{
    if(solved)return;
    const item=cases[index],choice=button.dataset.conceptChoice;
    for(const b of buttons)b.setAttribute("aria-pressed",String(b===button));
    if(choice===item.answer){
      feedback.textContent="Správně. "+item.ok;
      feedback.dataset.result="right";
      solved=true;next.disabled=false;
    }else{
      feedback.textContent="Zkus to ještě jednou. "+item.hint;
      feedback.dataset.result="wrong";
    }
  });
  next.addEventListener("click",()=>{if(!solved)return;index=(index+1)%cases.length;show();});
  show();
})();
