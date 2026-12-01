"use strict";
/* Výklad vychází z prezentace Téma 01. Interakce ukazují změnu vstupu a rozhodnutí. */
(function(){
  const model={
    chooseSort(material,sensorWorking){
      const detected=material==="metal"&&sensorWorking;
      const destination=detected?"KOV":"OSTATNÍ";
      return {material,sensorWorking,detected,destination,correct:(material==="metal")===detected};
    },
    chooseHeat(mode,temperature,setpoint=22){
      return {mode,temperature,setpoint,heating:mode==="timer"||temperature<setpoint,usesFeedback:mode==="thermostat"};
    }
  };
  window.MER3Lesson01Model=model;
  const materialButtons=Array.from(document.querySelectorAll("[data-material]"));
  const modeButtons=Array.from(document.querySelectorAll("[data-mode]"));
  const sensorWorking=document.getElementById("sensor-working");
  const roomTemperature=document.getElementById("room-temperature");
  let material="metal",mode="timer";
  const byId=id=>document.getElementById(id);
  function setSelection(buttons,name,key){
    for(const button of buttons)button.setAttribute("aria-pressed",String(button.dataset[name]===key));
  }
  function renderSort(){
    if(!sensorWorking)return;
    const state=model.chooseSort(material,sensorWorking.checked);
    setSelection(materialButtons,"material",material);
    byId("part-body").setAttribute("fill",material==="metal"?"#c4d2d8":"#35a9c7");
    byId("part-text").textContent=material==="metal"?"KOV":"NEKOV";
    byId("sensor-led").setAttribute("fill",sensorWorking.checked?"#a6ce39":"#ef8c80");
    byId("metal-route").setAttribute("opacity",state.detected?"1":"0.18");
    byId("other-route").setAttribute("opacity",state.detected?"0.18":"1");
    byId("metal-bin").setAttribute("stroke",state.detected?"#a6ce39":"#638ba0");
    byId("other-bin").setAttribute("stroke",state.detected?"#638ba0":"#41d7ff");
    byId("sensor-state").textContent=!state.sensorWorking?"Bez spolehlivé detekce":state.detected?"Kov rozpoznán":"Kov nezjištěn";
    byId("controller-state").textContent=state.detected?"Aktivovat pohon":"Nechat pokračovat";
    byId("conveyor-result").textContent=(state.correct?"Správně":"Chyba")+": "+state.destination;
    const feedback=byId("conveyor-feedback");
    if(!state.sensorWorking&&material==="metal"){
      feedback.textContent="Snímač kov nerozpoznal. PLC postupovalo podle svého pravidla, ale kovový díl skončil v zásobníku OSTATNÍ. Chyba začala na vstupu.";
    }else if(!state.sensorWorking){
      feedback.textContent="Nekovový díl projel do OSTATNÍ. Výsledek je správný, ale porucha snímače přesto trvá. Některé závady se neprojeví u každého výrobku.";
    }else if(state.detected){
      feedback.textContent="Snímač rozpoznal kov, řídicí jednotka aktivovala vyřazovací pohon a díl skončil ve správném zásobníku.";
    }else{
      feedback.textContent="Snímač kov nezjistil, řídicí jednotka neaktivovala vyřazovací pohon a nekovový díl pokračoval rovně.";
    }
    feedback.classList.toggle("is-warning",!state.correct);
  }
  for(const button of materialButtons)button.addEventListener("click",()=>{material=button.dataset.material;renderSort();});
  if(sensorWorking)sensorWorking.addEventListener("change",renderSort);
  function renderHeat(){
    if(!roomTemperature)return;
    const t=Number(roomTemperature.value);
    const state=model.chooseHeat(mode,t);
    setSelection(modeButtons,"mode",mode);
    byId("room-temperature-value").textContent=t+" °C";
    byId("heating-temperature").textContent=t+" °C";
    byId("heating-controller").textContent=state.usesFeedback?"Termostat":"Časovač";
    byId("heating-controller-detail").textContent=state.usesFeedback?"Požadováno 22 °C":"Povel na 10 minut";
    byId("heating-state").textContent=state.heating?"Zapnuto":"Vypnuto";
    byId("feedback-line").hidden=!state.usesFeedback;
    byId("heating-feedback").textContent=state.usesFeedback?
      (state.heating?"Naměřená teplota je nižší než 22 °C. Termostat požádal o topení.":"Naměřená teplota dosáhla nebo překročila 22 °C. Termostat topení vypíná."):
      "Časovač zapne topení na deset minut, i kdyby už v místnosti bylo "+t+" °C. Skutečnou teplotu nevyhodnocuje.";
  }
  for(const button of modeButtons)button.addEventListener("click",()=>{mode=button.dataset.mode;renderHeat();});
  if(roomTemperature)roomTemperature.addEventListener("input",renderHeat);
  const reveal=byId("barrier-reveal"),solution=byId("barrier-solution");
  if(reveal&&solution)reveal.addEventListener("click",()=>{
    const open=solution.hidden;
    solution.hidden=!open;
    reveal.setAttribute("aria-expanded",String(open));
    reveal.textContent=open?"Skrýt možné řešení ↑":"Zobrazit možné řešení ↓";
  });

  // Formativní kontrola: bez ukládání výsledků a bez odesílání dat.
  const quiz=byId("lesson-check-form");
  if(quiz){
    const questions=[
      {name:"mer3-q1",correct:"b",why:"Snímač poskytuje informaci o dílu; řídicí jednotka ji vyhodnocuje a akční člen vykonává povel."},
      {name:"mer3-q2",correct:"b",why:"PLC se rozhoduje podle signálů, které dostane. Vadný snímač může způsobit chybné třídění i při správném programu."},
      {name:"mer3-q3",correct:"a",why:"Regulace používá zpětnou vazbu o skutečném stavu; automatické ovládání se bez ní může obejít."},
      {name:"mer3-q4",correct:"c",why:"Před nasazením automatizace posuzujeme přínos, bezpečnost, celkové náklady i údržbu."}
    ];
    const result=byId("quiz-result");
    const addLine=(message,cls)=>{
      const p=document.createElement("p");
      p.textContent=message;
      if(cls)p.className=cls;
      result.appendChild(p);
    };
    const check=byId("check-answers");
    if(check&&result)check.addEventListener("click",()=>{
      result.replaceChildren();
      let score=0,unanswered=0;
      const details=[];
      questions.forEach((question,i)=>{
        const chosen=quiz.querySelector('input[name="'+question.name+'"]:checked');
        if(!chosen){unanswered++;details.push({ok:false,message:"Otázka "+(i+1)+": zatím bez odpovědi. "+question.why});return;}
        const ok=chosen.value===question.correct;
        if(ok)score++;
        details.push({ok,message:"Otázka "+(i+1)+": "+(ok?"správně. ":"zkus ji promyslet znovu. ")+question.why});
      });
      const heading=document.createElement("strong");
      heading.textContent="Správně "+score+" ze 4"+(unanswered?" · nezodpovězeno "+unanswered:"")+".";
      result.appendChild(heading);
      details.forEach(item=>addLine(item.message,item.ok?"quiz-correct":"quiz-wrong"));
      if(score===4)addLine("Výborně. Teď zkus princip vysvětlit na vlastní technické situaci.","quiz-correct");
    });
    quiz.addEventListener("reset",()=>{if(result)result.replaceChildren();});
  }
  renderSort();renderHeat();
})();