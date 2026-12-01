"use strict";
/* Výukové modely snímačů: nejedná se o kalibrované měřicí přístroje. */
(function(){
  function pt100(temperature,leadResistance,wires){
    if(!Number.isFinite(temperature)||temperature<0||temperature>100||
      !Number.isFinite(leadResistance)||leadResistance<0||!["2","4"].includes(String(wires)))return null;
    const trueResistance=100*(1+0.00385*temperature);
    const measuredResistance=trueResistance+(String(wires)==="2"?2*leadResistance:0);
    const indicatedTemperature=(measuredResistance/100-1)/0.00385;
    return {trueResistance,measuredResistance,indicatedTemperature,error:indicatedTemperature-temperature,wires:String(wires)};
  }
  function hysteresis(previous,distance,onAt=8,offAt=10){
    if(typeof previous!=="boolean"||!Number.isFinite(distance)||distance<0||
      !Number.isFinite(onAt)||!Number.isFinite(offAt)||onAt>=offAt)return null;
    const next=previous?distance<offAt:distance<=onAt;
    return {previous,next,distance,changed:next!==previous,onAt,offAt};
  }
  function pulses(rpm,ppr,seconds,phase,missed=0,extra=0){
    if([rpm,ppr,seconds,phase,missed,extra].some(x=>!Number.isFinite(x))||
      rpm<0||ppr<=0||seconds<=0||phase<0||phase>=1||
      !Number.isInteger(missed)||!Number.isInteger(extra)||missed<0||extra<0)return null;
    const expected=rpm*ppr*seconds/60;
    const ideal=Math.floor(expected+phase+1e-10);
    const counted=Math.max(0,ideal-missed+extra);
    const estimate=60*counted/(ppr*seconds);
    return {expected,ideal,counted,estimate,resolution:60/(ppr*seconds),
      error:estimate-rpm,missed,extra};
  }
  window.MER3Lesson04AdvancedModel={pt100,hysteresis,pulses};
  const get=id=>document.getElementById(id);
  const fmt=(n,d=2)=>new Intl.NumberFormat("cs-CZ",{minimumFractionDigits:d,maximumFractionDigits:d}).format(n);
  const signed=(n,d=2)=>(n>=0?"+":"")+fmt(n,d);
  const pt={temp:get("pt-temperature"),lead:get("pt-lead"),wires:get("pt-wires")};
  function renderPt(){
    if(!pt.temp||!get("pt-result"))return;
    const t=Number(pt.temp.value),lead=Number(pt.lead.value),m=pt100(t,lead,pt.wires.value);
    if(!m)return;
    get("pt-temperature-label").textContent=fmt(t,0)+" °C";
    get("pt-lead-label").textContent=fmt(lead)+" Ω";
    get("pt-result").textContent=fmt(m.indicatedTemperature)+" °C";
    get("pt-true-resistance").textContent=fmt(m.trueResistance)+" Ω";
    get("pt-measured-resistance").textContent=fmt(m.measuredResistance)+" Ω";
    get("pt-error").textContent=signed(m.error)+" °C";
    get("pt-explanation").textContent=m.wires==="2"
      ?"Dva přívody přidávají "+fmt(2*lead)+" Ω. Model proto indikuje teplotu vyšší o "+fmt(m.error)+" °C."
      :"Ideální čtyřvodičové měření v modelu kompenzuje odpor přívodů. Reálné chyby snímače a převodníku zůstávají.";
  }
  Object.values(pt).filter(Boolean).forEach(el=>{el.addEventListener("input",renderPt);el.addEventListener("change",renderPt)});
  const ptPresets={two:[60,2,"2"],four:[60,2,"4"],short:[60,.5,"2"]};
  document.querySelectorAll("[data-pt-preset]").forEach(b=>b.addEventListener("click",()=>{
    const p=ptPresets[b.dataset.ptPreset];if(!p)return;
    pt.temp.value=String(p[0]);pt.lead.value=String(p[1]);pt.wires.value=p[2];renderPt();
  }));
  renderPt();

  const distance=get("hyst-distance"),history=get("hyst-history");
  let state=false,previous=false,stepCount=0;
  function logHyst(message){
    if(!history)return;
    const li=document.createElement("li");li.textContent=message;history.appendChild(li);
    if(history.children.length>15)history.removeChild(history.firstElementChild);
  }
  function renderHyst(d){
    if(!get("hyst-result"))return;
    get("hyst-distance-label").textContent=fmt(d,1)+" mm";
    get("hyst-result").textContent=state?"SEPNUTO · 1":"VYPNUTO · 0";
    get("hyst-history-state").textContent=(previous?1:0)+" → "+(state?1:0);
    get("hyst-explanation").textContent=d<=8
      ?"Díl je v oblasti sepnutí (≤ 8 mm). Výstup je 1."
      :d>=10?"Díl je v oblasti rozepnutí (≥ 10 mm). Výstup je 0."
      :"Díl je mezi 8 a 10 mm. Výstup drží předchozí stav: "+(state?"1.":"0.");
  }
  function moveHyst(d){
    const m=hysteresis(state,d);if(!m)return;
    previous=state;state=m.next;stepCount++;
    distance.value=String(d);
    logHyst(stepCount+". d = "+fmt(d,1)+" mm · "+(previous?1:0)+" → "+(state?1:0)+(m.changed?" (změna)":" (beze změny)"));
    renderHyst(d);
  }
  function resetHyst(){
    state=false;previous=false;stepCount=0;if(distance)distance.value="15";
    if(history){history.textContent="";logHyst("Start: d = 15 mm, výstup 0.");}
    renderHyst(15);
  }
  if(distance)distance.addEventListener("input",()=>moveHyst(Number(distance.value)));
  const reset=get("hyst-reset");if(reset)reset.addEventListener("click",resetHyst);
  const paths={off:[12,9],on:[12,7,9],release:[12,7,11]};
  document.querySelectorAll("[data-hyst-preset]").forEach(b=>b.addEventListener("click",()=>{
    const p=paths[b.dataset.hystPreset];if(!p)return;resetHyst();p.forEach(moveHyst);
  }));
  renderHyst(15);

  const pulse={rpm:get("pulse-rpm"),ppr:get("pulse-ppr"),window:get("pulse-window"),
    phase:get("pulse-phase"),missed:get("pulse-missed"),extra:get("pulse-extra")};
  function renderPulse(){
    if(!pulse.rpm||!get("pulse-result"))return;
    const v={rpm:Number(pulse.rpm.value),ppr:Number(pulse.ppr.value),seconds:Number(pulse.window.value),
      phase:Number(pulse.phase.value),missed:Number(pulse.missed.value),extra:Number(pulse.extra.value)};
    const m=pulses(v.rpm,v.ppr,v.seconds,v.phase,v.missed,v.extra);if(!m)return;
    get("pulse-rpm-label").textContent=fmt(v.rpm,0)+" ot/min";
    get("pulse-phase-label").textContent=fmt(v.phase);
    get("pulse-missed-label").textContent=String(v.missed);
    get("pulse-extra-label").textContent=String(v.extra);
    get("pulse-result").textContent=fmt(m.estimate,1)+" ot/min";
    get("pulse-expected").textContent=fmt(m.expected);
    get("pulse-count").textContent=String(m.counted);
    get("pulse-resolution").textContent=fmt(m.resolution)+" ot/min";
    get("pulse-explanation").textContent="Bez chyb: "+m.ideal+" celých impulzů. Po ztrátě "+v.missed+
      " a přidání "+v.extra+" impulzů: "+m.counted+". Odchylka od zadané rychlosti: "+
      signed(m.error,1)+" ot/min. Jde o výukové počítání, nikoli odhad skutečné přesnosti snímače.";
  }
  Object.values(pulse).filter(Boolean).forEach(el=>{el.addEventListener("input",renderPulse);el.addEventListener("change",renderPulse)});
  const pulsePresets={ideal:[150,20,.2,.5,0,0],missed:[150,20,.2,.5,1,0],
    long:[150,20,2,.5,1,0],low:[30,1,1,.5,0,0]};
  document.querySelectorAll("[data-pulse-preset]").forEach(b=>b.addEventListener("click",()=>{
    const p=pulsePresets[b.dataset.pulsePreset];if(!p)return;
    ["rpm","ppr","window","phase","missed","extra"].forEach((key,i)=>pulse[key].value=String(p[i]));
    renderPulse();
  }));
  renderPulse();
})();
