"use strict";
/* MER4-02 · šest principů snímání, analogové a spínací výstupy, rozlišení a volba.
   Číselné parametry jsou výukové idealizované příklady, nikoli specifikace skutečného snímače. */
(function(){
  const SENSOR_INFO=Object.freeze({
    voltage:{name:"Napětí",quantity:"U",unit:"V",min:0,max:100,signal:"V",principle:"Napěťový dělič a měřicí vstup: Uout = Uin × 0,1. Vstup 0–100 V se pouze v našem teoretickém příkladu mapuje na 0–10 V. V reálném zařízení řeš galvanické oddělení, jištění a povolené vstupní napětí.",family:"elektrická"},
    current:{name:"Proud",quantity:"I",unit:"A",min:0,max:10,signal:"mV",principle:"Měřicí bočník (shunt): U = I × R, zde R = 0,01 Ω. Na bočníku vzniká ztrátový výkon P = I²R; lze použít i Hallův snímač s vhodným oddělením.",family:"elektrická"},
    temperature:{name:"Teplota",quantity:"T",unit:"°C",min:-10,max:80,signal:"kΩ",principle:"NTC termistor: odpor s rostoucí teplotou nelineárně klesá. Simulace používá příklad R25=10 kΩ, B=3950 K; nejde o lineární teplotní stupnici.",family:"neelektrická"},
    pressure:{name:"Tlak",quantity:"p",unit:"bar",min:0,max:10,signal:"mA",principle:"Membrána a piezorezistivní prvek mění elektrické parametry. Náš model ukazuje až upravený výstup převodníku 4–20 mA pro rozsah 0–10 bar, nikoli surový signál můstku.",family:"neelektrická"},
    position:{name:"Poloha",quantity:"x",unit:"mm",min:0,max:100,signal:"V",principle:"Potenciometrický snímač polohy mění poměr odporů. Při ideálním napájení 5 V a dráze 100 mm je výstup U = 5 × x/100 V.",family:"neelektrická"},
    speed:{name:"Rychlost pohybu",quantity:"n",unit:"ot/min",min:0,max:120,signal:"Hz",principle:"Optický inkrementální enkodér: v tomto příkladu 20 impulzů na otáčku v jednom kanálu. Frekvence f = n × 20/60 Hz. Pro určení směru jsou třeba vhodné další signály.",family:"neelektrická"}
  });
  const num=x=>typeof x==="number"&&Number.isFinite(x)?x:null;
  const round=(n,d=3)=>Number(n.toFixed(d));
  function sampleSensor(id,value){
    const s=Object.hasOwn(SENSOR_INFO,id)?SENSOR_INFO[id]:null,v=num(value);
    if(!s||v===null||v<s.min||v>s.max)return null;
    let out,extra;
    if(id==="voltage"){out=v*0.1;extra="Dělič 1:10, teoretická hodnota na měřicím vstupu.";}
    if(id==="current"){out=v*0.01*1000;extra="Bočník 0,01 Ω; ztrátový výkon "+round(v*v*0.01,3).toLocaleString("cs-CZ")+" W. Pro měření je třeba vhodný měřicí obvod.";}
    if(id==="temperature"){out=10*Math.exp(3950*(1/(v+273.15)-1/298.15));extra="NTC: vzrůst teploty vede k poklesu odporu, vztah je nelineární.";}
    if(id==="pressure"){out=4+16*v/10;extra="Výstup modelovaného kondicionéru 4–20 mA; skutečný element a převodník jsou dvě funkčně odlišné části.";}
    if(id==="position"){out=5*v/100;extra="Ideální potenciometrická charakteristika 0–5 V.";}
    if(id==="speed"){out=v*20/60;extra="Jeden kanál enkodéru: 20 impulzů na otáčku, bez vyhodnocování směru.";}
    return {id,input:v,unit:s.unit,quantity:s.quantity,output:round(out,4),signalUnit:s.signal,explanation:extra,principle:s.principle};
  }
  function quantize(value,bits,min=0,max=10){
    const v=num(value);
    if(v===null||!Number.isInteger(bits)||bits<2||bits>16||!(max>min))return null;
    const intervals=2**bits-1,span=max-min;
    const clamped=Math.max(min,Math.min(max,v)),step=span/intervals;
    const code=Math.round((clamped-min)/span*intervals);
    return {code,voltage:round(min+code*step,6),step:round(step,6),clipped:v!==clamped};
  }
  function analogPressure(pressure){
    const p=num(pressure);if(p===null||p<0||p>10)return null;
    const v=p,i=4+16*p/10,a=quantize(v,10);
    return {pressure:p,voltage:round(v,3),current:round(i,3),adcCode:a.code,adcVoltage:a.voltage,pressureFromCode:round(a.voltage,3)};
  }
  function hysteresis(previous,p,upper=6,lower=5){
    if(previous!==0&&previous!==1||num(p)===null||!(upper>lower))return null;
    return previous===0?(p>=upper?1:0):(p<=lower?0:1);
  }
  function uncertainty(value,bits,accuracyPctFS){
    const a=quantize(value,bits);
    if(!a||num(accuracyPctFS)===null||accuracyPctFS<0||accuracyPctFS>100)return null;
    const accuracyBar=10*accuracyPctFS/100;
    return {input:value,bits,code:a.code,converted:a.voltage,resolutionBar:round(a.step,6),
      accuracyBar:round(accuracyBar,6),halfCode:round(a.step/2,6),
      illustrativeSum:round(accuracyBar+a.step/2,6)};
  }
  const TASKS=Object.freeze({
    motorCurrent:{label:"Sledovat zatížení motoru měřením proudu 0–10 A",correct:"current",output:"analog",why:"Potřebujeme velikost proudu, tedy vhodný proudový měřicí člen s analogovým převodem nebo odpovídajícím digitálním měřením. V této úloze je požadován analogový výstup."},
    busVoltage:{label:"Sledovat skutečnou hodnotu napájecí sběrnice 0–100 V",correct:"voltage",output:"analog",why:"Veličinou je elektrické napětí, které musí být upraveno pro povolený rozsah měřicího vstupu; samotný spínač napětí není dostatečný pro průběžnou hodnotu."},
    motorTemp:{label:"Měřit postupný nárůst teploty pláště pohonu",correct:"temperature",output:"analog",why:"Pro záznam průběhu potřebujeme snímač teploty (např. NTC, RTD či termočlánek) a odpovídající převod měřené veličiny."},
    compressor:{label:"Regulovat pneumatický tlak 0–10 bar podle průběžné hodnoty",correct:"pressure",output:"analog",why:"Je potřebná spojitá informace o tlaku, například piezorezistivní snímač s převodníkem 4–20 mA."},
    cylinderEnd:{label:"Pouze poznat, zda výsuvný člen dosáhl koncové polohy",correct:"position",output:"switch",why:"Pro koncovou polohu stačí vhodný spínací snímač polohy; průběžná analogová hodnota by nebyla nutná. Na skutečném stroji řeš i vhodnou konstrukci a umístění."},
    shaftSpeed:{label:"Zjišťovat otáčky hřídele počítáním impulzů",correct:"speed",output:"pulse",why:"Pro měření otáček podle impulzů vyber enkodér/otáčkový snímač s pulzním výstupem a odpovídající vstup čítače."}
  });
  function evaluateChoice(id,sensor,output){
    const t=Object.hasOwn(TASKS,id)?TASKS[id]:null;
    if(!t||!Object.hasOwn(SENSOR_INFO,sensor)||!["analog","switch","pulse"].includes(output))return null;
    return {correct:sensor===t.correct&&output===t.output,sensorCorrect:sensor===t.correct,outputCorrect:output===t.output,why:t.why};
  }
  window.MER4Lesson02Model={SENSOR_INFO,TASKS,sampleSensor,quantize,analogPressure,hysteresis,uncertainty,evaluateChoice};
  if(typeof document==="undefined")return;
  const $=(p,s)=>p.querySelector(s),text=(p,s,v)=>{const e=$(p,s);if(e)e.textContent=String(v);},fmt=(n,d=2)=>Number(n).toLocaleString("cs-CZ",{minimumFractionDigits:0,maximumFractionDigits:d});
  document.querySelectorAll("[data-sensor-model]").forEach(panel=>{
    const choose=$(panel,"[data-sensor-select]"),slider=$(panel,"[data-sensor-value]");
    function changeType(){
      const s=SENSOR_INFO[choose.value];slider.min=s.min;slider.max=s.max;
      slider.step=choose.value==="temperature"?1:choose.value==="speed"?2:0.5;
      slider.value=(s.min+s.max)/2;render();
    }
    function render(){
      const s=SENSOR_INFO[choose.value],v=Number(slider.value),r=sampleSensor(choose.value,v);
      text(panel,"[data-sensor-quantity]",s.quantity+" = "+fmt(v)+" "+s.unit);
      text(panel,"[data-sensor-output]",fmt(r.output,3)+" "+s.signal);
      text(panel,"[data-sensor-explanation]",r.explanation);
      text(panel,"[data-sensor-principle]",s.principle);
      text(panel,"[data-sensor-family]",s.family+" veličina");
      slider.setAttribute("aria-label",s.name+" ("+s.unit+")");
      const fill=(v-s.min)/(s.max-s.min)*100;
      const bar=$(panel,"[data-sensor-fill]");
      if(bar)bar.style.width=fill+"%";
    }
    choose.addEventListener("change",changeType);slider.addEventListener("input",render);changeType();
  });
  document.querySelectorAll("[data-output-model]").forEach(panel=>{
    const slider=$(panel,"[data-output-pressure]");let state=0;
    function render(){
      const p=Number(slider.value),m=analogPressure(p);state=hysteresis(state,p);
      text(panel,"[data-output-p]",fmt(p,1)+" bar");
      text(panel,"[data-output-v]",fmt(m.voltage,1)+" V");
      text(panel,"[data-output-i]",fmt(m.current,2)+" mA");
      text(panel,"[data-output-code]",m.adcCode+" / 1023");
      text(panel,"[data-output-switch]",state===1?"1 · SEPNUTO":"0 · ROZEPNUTO");
      text(panel,"[data-output-rule]",state?"Spínač zůstane sepnutý, dokud tlak neklesne na 5,0 bar nebo níže.":"Spínač sepne při dosažení 6,0 bar nebo více.");
      const lamp=$(panel,"[data-output-lamp]");if(lamp)lamp.dataset.on=String(state===1);
    }
    slider.addEventListener("input",render);
    $(panel,"[data-output-reset]").addEventListener("click",()=>{slider.value=0;state=0;render();});
    render();
  });
  document.querySelectorAll("[data-limit-model]").forEach(panel=>{
    const slider=$(panel,"[data-limit-value]"),bits=$(panel,"[data-limit-bits]"),accuracy=$(panel,"[data-limit-accuracy]");
    function render(){
      const r=uncertainty(Number(slider.value),Number(bits.value),Number(accuracy.value));
      text(panel,"[data-limit-p]",fmt(r.input,2)+" bar");
      text(panel,"[data-limit-code]",r.code);
      text(panel,"[data-limit-quant]",fmt(r.converted,4)+" bar");
      text(panel,"[data-limit-resolution]",fmt(r.resolutionBar,5)+" bar / kód");
      text(panel,"[data-limit-accuracy-fs]","±"+fmt(r.accuracyBar,3)+" bar");
      text(panel,"[data-limit-bound]","±"+fmt(r.illustrativeSum,4)+" bar");
      text(panel,"[data-limit-explain]","Pro "+r.bits+" bitů na rozsahu 0–10 bar a hypotetickou přesnost ±"+accuracy.value+" % FS. Rozlišení není přesnost! Součet je jen ilustrativní konzervativní odhad dvou samostatných složek, nikoli garantovaná specifikace přístroje.");
    }
    slider.addEventListener("input",render);bits.addEventListener("change",render);accuracy.addEventListener("change",render);render();
  });
  document.querySelectorAll("[data-select-model]").forEach(panel=>{
    const task=$(panel,"[data-case]"),kind=$(panel,"[data-case-sensor]"),output=$(panel,"[data-case-output]");
    function sync(){text(panel,"[data-case-description]",TASKS[task.value].label);text(panel,"[data-case-result]","Nejdřív si vyber snímač a typ výstupu, pak své řešení ověř.");}
    task.addEventListener("change",sync);
    $(panel,"[data-case-check]").addEventListener("click",()=>{
      const a=evaluateChoice(task.value,kind.value,output.value);
      text(panel,"[data-case-result]",(a.correct?"Správně pro toto zadání. ":"Návrh nesplňuje všechny podmínky zadání. ")+a.why);
    });sync();
  });
  document.querySelectorAll("[data-quiz]").forEach(form=>{
    const items=[...form.querySelectorAll("[data-answer]")],score=$(form,"[data-score]");
    form.addEventListener("submit",event=>{
      event.preventDefault();let right=0;
      items.forEach((field,i)=>{
        const selection=$(field,"input:checked"),info=$(field,"[data-feedback]");if(!info)return;
        if(!info.dataset.explanation)info.dataset.explanation=info.textContent;
        const correct=Boolean(selection&&selection.value===field.dataset.answer);if(correct)right++;
        info.hidden=false;info.textContent=(i+1)+". "+(!selection?"Nezodpovězeno. ":correct?"Správně. ":"Chybně. ")+info.dataset.explanation;
      });
      if(score)score.textContent="Výsledek: "+right+" z "+items.length+".";
    });
    form.addEventListener("reset",()=>{if(score)score.textContent="";items.forEach(field=>{const el=$(field,"[data-feedback]");if(el)el.hidden=true;});});
  });
})();
