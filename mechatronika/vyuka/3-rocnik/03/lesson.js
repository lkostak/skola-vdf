"use strict";
(function(){
  const media={
    electric:{
      title:"Elektrický pohon dopravníku",
      purpose:"Motor pohybuje pásem.",
      source:"Elektrická síť / zdroj",
      control:"Stykač nebo motorový měnič",
      actuator:"Elektromotor",
      mechanics:"Dopravní pás",
      information:"Elektrický povel z řídicí jednotky ovládá výkonový prvek.",
      energy:"Elektrická energie.",
      limits:"Funkční blokové schéma, nikoli návod k zapojení. Skutečné bezpečné zastavení vyžaduje samostatný návrh."
    },
    pneumatic:{
      title:"Pneumatický podavač",
      purpose:"Válec posouvá výrobek mezi dvěma polohami.",
      source:"Kompresor, úprava vzduchu a rozvod",
      control:"Směrový rozváděč",
      actuator:"Pneumatický válec",
      mechanics:"Podavač dílu",
      information:"Například elektrický povel z PLC ovládá elektromagnet rozváděče; pilotní ovládání může být i pneumatické.",
      energy:"Stlačený vzduch.",
      limits:"Výukové schéma nezobrazuje výfuk, všechny porty ani bezpečnostní odvětrání. Skutečný pohyb po změně povelu závisí na zapojení rozváděče."
    },
    hydraulic:{
      title:"Hydraulický zdvih plošiny",
      purpose:"Válec přenáší sílu na zvedací mechanismus.",
      source:"Nádrž, čerpadlo a ochranné prvky",
      control:"Hydraulický rozváděč",
      actuator:"Hydraulický válec",
      mechanics:"Zvedací plošina",
      information:"Například elektrický povel z PLC ovládá elektromagnet rozváděče; pilotní řízení může být i hydraulické.",
      energy:"Hydraulická kapalina pod tlakem; čerpadlo dodává průtok.",
      limits:"Výukové schéma neobsahuje všechny větve návratu, pojistný ventil ani ochranu proti pádu. Nejde o návrh zdvihacího zařízení."
    }
  };
  const id=name=>document.getElementById(name);
  const mediaButtons=Array.from(document.querySelectorAll("[data-media]"));
  const commandButtons=Array.from(document.querySelectorAll("[data-command]"));
  let selected="electric",command="off";
  function mediaState(kind,signal){
    if(signal==="on")return {
      title:"Povel PRACUJ",
      detail:kind==="electric"?"Výkonový prvek může přivést nebo řídit elektrickou energii motoru. Motor vykonává práci.":"Rozváděč v tomto modelu směruje pracovní médium k pohonu. Válec může vykonávat pohyb, pokud jsou splněny provozní podmínky."
    };
    return {
      title:"Povel STOP",
      detail:"Řízení nevydává povel k pracovnímu pohybu. Skutečné zastavení, doběh nebo poloha válce závisí na zapojení, zatížení a bezpečnostních funkcích."
    };
  }
  function renderMedia(){
    const m=media[selected];if(!m||!id("media-title"))return;
    for(const button of mediaButtons)button.setAttribute("aria-pressed",String(button.dataset.media===selected));
    for(const button of commandButtons)button.setAttribute("aria-pressed",String(button.dataset.command===command));
    for(const [target,key] of [
      ["media-title","title"],["media-purpose","purpose"],["media-source","source"],
      ["media-control","control"],["media-actuator","actuator"],["media-mechanics","mechanics"],
      ["media-information","information"],["media-energy","energy"],["media-limits","limits"]
    ])id(target).textContent=m[key];
    const state=mediaState(selected,command);
    id("media-state").textContent=state.title;
    id("media-state-detail").textContent=state.detail;
  }
  for(const button of mediaButtons)button.addEventListener("click",()=>{selected=button.dataset.media;renderMedia();});
  for(const button of commandButtons)button.addEventListener("click",()=>{command=button.dataset.command;renderMedia();});

  const forceButtons=Array.from(document.querySelectorAll("[data-force-media]"));
  const p=id("force-pressure"),d=id("force-diameter"),reset=id("force-reset");
  const presets={
    pneumatic:{pressure:6,min:1,max:8,step:1},
    hydraulic:{pressure:80,min:20,max:160,step:5}
  };
  let forceMedium="pneumatic";
  function idealForce(pressureBar,diameterMm){
    const pressurePa=Number(pressureBar)*100000;
    const diameterM=Number(diameterMm)/1000;
    const area=Math.PI*diameterM*diameterM/4;
    return {pressurePa,diameterM,area,forceN:pressurePa*area};
  }
  function formatNumber(value,maximumFractionDigits=0){
    return new Intl.NumberFormat("cs-CZ",{maximumFractionDigits}).format(value);
  }
  function renderForce(){
    if(!p||!d||!id("force-value"))return;
    for(const button of forceButtons)button.setAttribute("aria-pressed",String(button.dataset.forceMedia===forceMedium));
    const result=idealForce(p.value,d.value);
    id("force-pressure-label").textContent=formatNumber(Number(p.value))+" bar";
    id("force-diameter-label").textContent=formatNumber(Number(d.value))+" mm";
    id("force-value").textContent=formatNumber(Math.round(result.forceN))+" N";
    id("force-kilo").textContent="Přibližně "+formatNumber(result.forceN/1000,2)+" kN";
    id("force-calculation").textContent="p = "+formatNumber(result.pressurePa)+" Pa; d = "+formatNumber(result.diameterM,3)+" m; A ≈ "+formatNumber(result.area,6)+" m².";
  }
  function selectForceMedium(next){
    const preset=presets[next];if(!preset||!p||!d)return;
    forceMedium=next;
    p.min=String(preset.min);p.max=String(preset.max);p.step=String(preset.step);
    p.value=String(preset.pressure);
    renderForce();
  }
  for(const button of forceButtons)button.addEventListener("click",()=>selectForceMedium(button.dataset.forceMedia));
  if(p)p.addEventListener("input",renderForce);
  if(d)d.addEventListener("input",renderForce);
  if(reset)reset.addEventListener("click",()=>{if(d)d.value="32";selectForceMedium(forceMedium);});
  window.MER3Lesson03Model={media,mediaState,idealForce,presets};

  const form=id("lesson-check-form"),result=id("quiz-result"),check=id("check-answers");
  const questions=[
    {name:"mer3-03-q1",correct:"b",why:"Pneumatický válec využívá energii stlačeného vzduchu; signál PLC může jen řídit ventil."},
    {name:"mer3-03-q2",correct:"a",why:"Plocha kruhu roste s druhou mocninou průměru. Dvojnásobný průměr znamená čtyřnásobnou plochu a ideální sílu."},
    {name:"mer3-03-q3",correct:"c",why:"Čerpadlo vytváří průtok; tlak závisí na odporu a zatížení. Ochranné prvky omezují přetlak."},
    {name:"mer3-03-q4",correct:"a",why:"Elektromagnetický ventil může přijímat elektrický povel, zatímco pneumatický válec získává energii ze vzduchu."}
  ];
  if(form&&result&&check){
    check.addEventListener("click",()=>{
      result.replaceChildren();let score=0,unanswered=0;
      const heading=document.createElement("strong");
      for(const [i,q] of questions.entries()){
        const chosen=form.querySelector('input[name="'+q.name+'"]:checked');
        const ok=chosen&&chosen.value===q.correct;if(ok)score++;if(!chosen)unanswered++;
        const feedback=document.createElement("p");
        feedback.className=ok?"quiz-correct":"quiz-wrong";
        feedback.textContent="Otázka "+(i+1)+": "+(!chosen?"bez odpovědi. ":ok?"správně. ":"zkus znovu. ")+q.why;
        result.appendChild(feedback);
      }
      heading.textContent="Správně "+score+" ze 4"+(unanswered?" · bez odpovědi "+unanswered:"")+".";
      result.prepend(heading);
    });
    form.addEventListener("reset",()=>result.replaceChildren());
  }
  renderMedia();renderForce();
})();