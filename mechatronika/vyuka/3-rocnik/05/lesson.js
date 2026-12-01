"use strict";
(function(){
  const $=id=>document.getElementById(id);
  const fmt=(n,d=2)=>new Intl.NumberFormat("cs-CZ",{minimumFractionDigits:d,maximumFractionDigits:d}).format(n);
  function amplifier(inputMv,gain,maxOutputV=10){
    if(!Number.isFinite(inputMv)||inputMv<0||!Number.isFinite(gain)||gain<=0||!Number.isFinite(maxOutputV)||maxOutputV<=0)return null;
    const inputV=inputMv/1000;
    const idealV=inputV*gain;
    const outputV=Math.min(maxOutputV,idealV);
    return {inputV,idealV,outputV,saturated:idealV>maxOutputV,percentage:100*outputV/maxOutputV};
  }
  function currentLoop(pressureBar,loadOhm=250,adcBits=12){
    if(!Number.isFinite(pressureBar)||pressureBar<0||pressureBar>10||!Number.isFinite(loadOhm)||loadOhm<=0||!Number.isInteger(adcBits)||adcBits<1||adcBits>16)return null;
    const currentMa=4+16*pressureBar/10;
    const voltageV=currentMa*loadOhm/1000;
    const maxCode=Math.pow(2,adcBits)-1;
    const adcCode=Math.round(Math.max(0,Math.min(1,voltageV/10))*maxCode);
    const recoveredBar=(currentMa-4)*10/16;
    return {currentMa,voltageV,adcCode,maxCode,recoveredBar};
  }
  window.MER3Lesson05Model={amplifier,currentLoop};
  const ampInput=$("amp-input"),ampGain=$("amp-gain"),ampReset=$("amp-reset");
  function renderAmplifier(){
    if(!ampInput||!ampGain||!$("amp-output"))return;
    const inputMv=Number(ampInput.value),gain=Number(ampGain.value),result=amplifier(inputMv,gain);
    if(!result)return;
    $("amp-input-label").textContent=fmt(inputMv,0)+" mV";
    $("amp-gain-label").textContent=fmt(gain,0)+"×";
    $("amp-output").textContent=fmt(result.outputV)+" V";
    $("amp-formula").textContent=fmt(result.inputV,3)+" V × "+fmt(gain,0)+" = "+fmt(result.idealV)+" V";
    $("amp-bar").style.width=result.percentage+"%";
    $("amp-bar").parentElement.dataset.saturated=String(result.saturated);
    $("amp-state").textContent=result.saturated?"SATURACE: výstup je omezen na 10 V. Vyšší hodnotu nerozlišíme.":"Signál je v modelovém rozsahu 0–10 V.";
    $("amp-ideal").textContent="Ideální výstup před omezením: "+fmt(result.idealV)+" V.";
  }
  if(ampInput)ampInput.addEventListener("input",renderAmplifier);
  if(ampGain)ampGain.addEventListener("input",renderAmplifier);
  if(ampReset)ampReset.addEventListener("click",()=>{ampInput.value="25";ampGain.value="100";renderAmplifier();});
  const pressure=$("loop-pressure"),loopReset=$("loop-reset");
  function renderLoop(){
    if(!pressure||!$("loop-current"))return;
    const p=Number(pressure.value),result=currentLoop(p);
    if(!result)return;
    $("loop-pressure-label").textContent=fmt(p,1)+" bar";
    $("loop-current").textContent=fmt(result.currentMa,1)+" mA";
    $("loop-current-formula").textContent="I = 4 + 1,6 × "+fmt(p,1)+" = "+fmt(result.currentMa,1)+" mA";
    $("loop-voltage").textContent=fmt(result.voltageV)+" V";
    $("loop-adc").textContent=String(result.adcCode);
    $("loop-recovered").textContent=fmt(result.recoveredBar,1)+" bar";
  }
  if(pressure)pressure.addEventListener("input",renderLoop);
  if(loopReset)loopReset.addEventListener("click",()=>{pressure.value="5";renderLoop();});
  const form=$("lesson-check-form"),result=$("quiz-result"),check=$("check-answers");
  const questions=[
    {name:"mer3-05-q1",correct:"b",why:"20 mV = 0,020 V; G = 2 / 0,020 = 100."},
    {name:"mer3-05-q2",correct:"a",why:"Při saturaci výstup narazí na horní mez a ztrácí informaci o dalších změnách vstupu."},
    {name:"mer3-05-q3",correct:"c",why:"I = 4 + 16 × (5 / 10) = 12 mA."},
    {name:"mer3-05-q4",correct:"b",why:"Napájení 24 V DC a analogový signál 0–10 V mají odlišné účely. Kompatibilitu ověř v dokumentaci."}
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
  renderAmplifier();renderLoop();
})();