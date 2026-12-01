"use strict";
(function(){
  const $=id=>document.getElementById(id);
  const detectors={
    inductive:{name:"Indukční snímač",limit:8,materials:["steel"],
      principle:"Změna elektromagnetického pole působením kovu.",
      limits:"Dosah závisí na konkrétním snímači, druhu kovu a montáži.",
      rejected:"Indukční snímač v tomto modelu nerozpoznává plastový díl.",
      accepted:"Ocelový díl je v nastaveném dosahu 8 mm."},
    capacitive:{name:"Kapacitní snímač",limit:10,materials:["steel","plastic"],
      principle:"Změna elektrické kapacity v blízkosti citlivé plochy.",
      limits:"Skutečný dosah ovlivňuje dielektrická konstanta materiálu, vlhkost, montáž a nastavení.",
      rejected:"Tento zjednodušený model předpokládá jen ocel a matný plast.",
      accepted:"Zvolený materiál je v modelovém dosahu 10 mm."},
    optical:{name:"Optický reflexní snímač",limit:60,materials:["steel","plastic"],
      principle:"Vyhodnocení světla odraženého od vhodného neprůhledného povrchu.",
      limits:"Odrazivost, barva, lesk, prach, okolní světlo a nastavení mohou změnit skutečný dosah.",
      rejected:"Tento model předpokládá matný neprůhledný cíl a čistou optiku.",
      accepted:"Zvolený matný neprůhledný díl je v modelovém dosahu 60 mm."},
    mechanical:{name:"Mechanický koncový spínač",limit:0,materials:["steel","plastic"],
      principle:"Přímý dotyk dílu mechanicky sepne kontakt.",
      limits:"Vyžaduje fyzický kontakt a vhodnou montáž; dochází k mechanickému opotřebení.",
      rejected:"Pro sepnutí je nutný fyzický dotyk.",
      accepted:"Díl se dotýká spínače (vzdálenost 0 mm)."}
  };
  function detect(kind,material,distanceMm){
    const d=detectors[kind];
    if(!d||!Number.isFinite(Number(distanceMm))||Number(distanceMm)<0)return null;
    const compatible=d.materials.includes(material);
    const inRange=Number(distanceMm)<=d.limit;
    const detected=compatible&&inRange;
    let explanation;
    if(!compatible)explanation=d.rejected;
    else if(!inRange)explanation="Díl je ve vzdálenosti "+distanceMm+" mm, mimo modelový dosah "+d.limit+" mm.";
    else explanation=d.accepted;
    return {detected,compatible,inRange,explanation,principle:d.principle,limits:d.limits};
  }
  let sensor="inductive";
  const sensorButtons=Array.from(document.querySelectorAll("[data-sensor]"));
  const material=$("detector-material"),distance=$("detector-distance");
  function renderDetector(){
    if(!material||!distance||!$("detector-state"))return;
    const result=detect(sensor,material.value,Number(distance.value));
    if(!result)return;
    for(const button of sensorButtons)button.setAttribute("aria-pressed",String(button.dataset.sensor===sensor));
    $("detector-distance-label").textContent=distance.value+" mm";
    $("detector-gap").textContent=distance.value+" mm";
    $("detector-object").textContent=material.value==="steel"?"OCEL":"PLAST";
    $("detector-object").dataset.material=material.value;
    $("detector-state").textContent=result.detected?"DETEKOVÁNO":"NEDETEKOVÁNO";
    $("detector-state").dataset.detected=String(result.detected);
    $("detector-explanation").textContent=result.explanation;
    $("detector-principle").textContent=result.principle;
    $("detector-limits").textContent=result.limits;
    $("detector-gap").style.width=Math.min(170,Math.max(28,28+Number(distance.value)*2.1))+"px";
  }
  for(const button of sensorButtons)button.addEventListener("click",()=>{sensor=button.dataset.sensor;renderDetector();});
  if(material)material.addEventListener("change",renderDetector);
  if(distance)distance.addEventListener("input",renderDetector);

  function rpmFromPulses(count,pulsesPerRev,seconds){
    if(!Number.isFinite(count)||count<0||!Number.isFinite(pulsesPerRev)||pulsesPerRev<=0||!Number.isFinite(seconds)||seconds<=0)return null;
    return 60*count/(pulsesPerRev*seconds);
  }
  function countPulses(actualRpm,pulsesPerRev,seconds){
    if(!Number.isFinite(actualRpm)||actualRpm<0||!Number.isFinite(pulsesPerRev)||pulsesPerRev<=0||!Number.isFinite(seconds)||seconds<=0)return null;
    // Didactic deterministic approximation of one counting window. The physical count depends on phase.
    return Math.floor(actualRpm*pulsesPerRev*seconds/60+0.5);
  }
  const actual=$("rpm-actual"),ppr=$("rpm-ppr"),windowSeconds=$("rpm-window"),reset=$("rpm-reset");
  const nf=new Intl.NumberFormat("cs-CZ",{maximumFractionDigits:2});
  function renderRpm(){
    if(!actual||!ppr||!windowSeconds||!$("rpm-count"))return;
    const rpm=Number(actual.value),P=Number(ppr.value),t=Number(windowSeconds.value);
    const N=countPulses(rpm,P,t);
    const estimated=rpmFromPulses(N,P,t);
    const step=rpmFromPulses(1,P,t);
    $("rpm-actual-label").textContent=nf.format(rpm)+" ot/min";
    $("rpm-count").textContent=nf.format(N);
    $("rpm-window-label").textContent=nf.format(t)+" s";
    $("rpm-estimate").textContent=nf.format(estimated)+" ot/min";
    $("rpm-formula").textContent="n = 60 × "+nf.format(N)+" / ("+nf.format(P)+" × "+nf.format(t)+") = "+nf.format(estimated)+" ot/min";
    $("rpm-resolution").textContent="Krok měření: "+nf.format(step)+" ot/min na jeden impulz. Odchylka modelu: "+nf.format(estimated-rpm)+" ot/min.";
  }
  for(const input of [actual,ppr,windowSeconds])if(input)input.addEventListener(input===actual?"input":"change",renderRpm);
  if(reset)reset.addEventListener("click",()=>{if(actual)actual.value="135";if(ppr)ppr.value="1";if(windowSeconds)windowSeconds.value="1";renderRpm();});
  window.MER3Lesson04Model={detectors,detect,rpmFromPulses,countPulses};

  const form=$("lesson-check-form"),result=$("quiz-result"),check=$("check-answers");
  const questions=[
    {name:"mer3-04-q1",correct:"a",why:"Indukční snímač reaguje na kovový cíl. Jeho skutečný dosah je nutné ověřit v dokumentaci."},
    {name:"mer3-04-q2",correct:"b",why:"Tlak působí na citlivý prvek, například membránu; převodník vytvoří signál související s tlakem."},
    {name:"mer3-04-q3",correct:"c",why:"n = 60 × 40 / (20 × 1) = 120 ot/min."},
    {name:"mer3-04-q4",correct:"a",why:"Měřicí rozsah a přesnost určují, za jakých podmínek má údaj technický význam."}
  ];
  if(form&&result&&check){
    check.addEventListener("click",()=>{
      result.replaceChildren();let score=0,unanswered=0;
      const heading=document.createElement("strong");
      for(const [i,q] of questions.entries()){
        const chosen=form.querySelector('input[name="'+q.name+'"]:checked');
        const ok=chosen&&chosen.value===q.correct;
        if(ok)score++;
        if(!chosen)unanswered++;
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
  renderDetector();renderRpm();
})();