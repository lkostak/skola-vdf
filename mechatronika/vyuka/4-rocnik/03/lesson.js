"use strict";
/* MER4-03. Výukové simulace parametrizace a diagnostiky. NEJSOU certifikovaným
 měřicím ani bezpečnostním zařízením. Hodnoty a příznaky jsou modelové. */
(function(){
  const round=(v,n=4)=>Number(v.toFixed(n));
  const n=x=>typeof x==="number"&&Number.isFinite(x)?x:null;
  const valid=(v,min,max)=>n(v)!==null&&v>=min&&v<=max;
  const IDEAL=Object.freeze({raw0:0.3,raw10:10.7,range:10});
  // Měřicí element: lineární model chyby nuly a citlivosti, tlak 0–10 bar.
  function rawPressure(p){return valid(p,0,10)?round(0.3+1.04*p,5):null;}
  // Využití dvou referenčních bodů; samotná změna parametrů není metrologická certifikace.
  function applyTwoPoint(raw,raw0,raw10){
    if(n(raw)===null||n(raw0)===null||n(raw10)===null||!(raw10>raw0))return null;
    return round(10*(raw-raw0)/(raw10-raw0),5);
  }
  function calibrated(p,r0=0,r10=10){
    const raw=rawPressure(p),out=raw===null?null:applyTwoPoint(raw,r0,r10);
    if(out===null)return null;
    return {reference:p,raw,corrected:out,error:round(out-p,5),
      zeroError:round(r0-IDEAL.raw0,4),spanError:round((r10-r0)-(IDEAL.raw10-IDEAL.raw0),4)};
  }
  const LIMITS=Object.freeze({min:0,max:10});
  // Lineární převod p=0..10 bar na smyčku 4..20 mA, pouze v rozsahu.
  function toCurrent(p,sensorMin=0,sensorMax=10){
    if(n(p)===null||n(sensorMin)===null||n(sensorMax)===null||!(sensorMax>sensorMin)
       ||p<sensorMin||p>sensorMax)return null;
    return round(4+16*(p-sensorMin)/(sensorMax-sensorMin),5);
  }
  function fromCurrent(current,plcMin=0,plcMax=10){
    if(!valid(current,4,20)||n(plcMin)===null||n(plcMax)===null||!(plcMax>plcMin))return null;
    return round(plcMin+(current-4)*(plcMax-plcMin)/16,5);
  }
  function scaleScenario(p,sensorMax=10,plcMax=10){
    if(![10,16].includes(sensorMax)||![10,16].includes(plcMax)||!valid(p,0,16))return null;
    const c=toCurrent(p,0,sensorMax);
    if(c===null)return {p,valid:false,current:null,plc:null,error:null,why:"Měřená veličina je mimo nakonfigurovaný rozsah snímače. Nelze vydávat extrapolaci za platné měření."};
    const output=fromCurrent(c,0,plcMax);
    return {p,valid:true,current:c,plc:output,error:round(output-p,4),
      why:sensorMax===plcMax?"Rozsahy snímače a PLC se shodují. Modelový přepočet je správný.":"Konfigurace PLC se liší od rozsahu převodníku. Výstupní proud je platný, ale vypočtený tlak není správný."};
  }
  function switchState(previous,p,sp=6,rp=5){
    if(![0,1].includes(previous)||n(p)===null||n(sp)===null||n(rp)===null
       ||sp<=rp||rp<0||sp>10)return null;
    return previous===0?(p>=sp?1:0):(p<=rp?0:1);
  }
  const FAULTS=Object.freeze({
    ok:"Bez simulované závady",
    wire:"Přerušené spojení / kabel",
    overrange:"Překročená specifikovaná mez 10 bar",
    drift:"Skrytý posun měření +0,7 bar",
    config:"Nesprávný parametr snímače"
  });
  const MODES=Object.freeze(["analog","iolink"]);
  // U analogu nelze odvodit přesnou příčinu závady pouze z hodnoty proudu.
  // U IO-Link některé závady rozeznáme, drift nemusí vyvolat diagnostickou událost.
  function diagnose(mode,fault,p=7){
    if(!MODES.includes(mode)||!Object.hasOwn(FAULTS,fault)||!valid(p,0,10))return null;
    const isIo=mode==="iolink",wire=fault==="wire",over=fault==="overrange",cfg=fault==="config";
    const drift=fault==="drift";
    if(wire)return {valid:false,current:null,process:null,status:isIo?"Port OFFLINE":"Bez platného signálu",
      diagnostic:isIo?"Master hlásí ztrátu komunikace s portem.":"Přerušená smyčka neposkytuje platnou hodnotu; příčina se z proudu samotného neurčí.",
      note:"Ztráta dat nesmí být bez pravidel vykládána jako tlak 0 bar."};
    if(over)return {valid:false,current:null,process:null,status:isIo?"UDÁLOST: mimo rozsah":"Mimo platný rozsah",
      diagnostic:isIo?"Modelovaný IO-Link device hlásí překročení měřicího rozsahu.":"Hodnota může být mimo rozsah; samotný analogový proud neurčí konkrétní příčinu.",
      note:"Hodnotu z překročené specifikace nelze používat jako spolehlivou."};
    const measured=round(p+(drift?0.7:0),4),current=toCurrent(measured);
    if(current===null)return {valid:false,current:null,process:null,status:"Mimo platný rozsah",
      diagnostic:"Modelový posun posunul signál mimo měřicí rozsah.",note:"Platnost je třeba posoudit."};
    const status=cfg&&isIo?"CHYBA PARAMETRU":isIo?"DEVICE OK":"Analogový údaj";
    return {valid:true,current:current,process:isIo?measured:null,status,
      diagnostic:cfg?(isIo?"Modelovaný device hlásí chybu nastavení.":"Z proudového signálu nelze spolehlivě zjistit chybnou konfiguraci senzoru."):
       drift?"Skutečná veličina je "+p+" bar, snímač ale ukazuje "+measured+" bar. Diagnostika nemusí sama rozpoznat pomalý drift.":
       isIo?"Cyklická procesní hodnota a stav zařízení; další parametry a události jsou dostupné jen při podpoře konkrétním zařízením.":
       "Proud nese hodnotu veličiny. K identifikaci a nastavení parametrů je potřeba další přístup.",
       note:drift?"Příznak OK není důkaz přesnosti. Porovnej s referenčním měřidlem.":
        cfg?"Změna konfigurace bez ověření měření může vést k chybnému řízení.":
        "IO-Link není bezpečnostní funkce; ověření musí respektovat požadavky provozu."};
  }
  const CASES=Object.freeze({
    linePressure:{title:"Stávající PLC: AI 4–20 mA, průběžný tlak",sensor:"pressure",interface:"analog",
      why:"Pro měření průběžného tlaku a dostupný proudový analogový vstup použij tlakový převodník 4–20 mA odpovídající rozsahu i napájení."},
    endStop:{title:"Výsuv: pouze potvrzení koncové polohy na DI",sensor:"proximity",interface:"switch",
      why:"Při požadavku pouze na polohu ano/ne a dostupném DI stačí vhodný spínací polohový snímač."},
    remotePressure:{title:"Tlak: vzdálená parametrizace, diagnostika a kompatibilní master",sensor:"pressure",interface:"iolink",
      why:"IO-Link tlakový senzor s masterem a odpovídající IODD může poskytnout procesní data, nastavení i podporované diagnostické události."},
    temperature:{title:"Motor: průběžná teplota se stávajícím analogovým modulem",sensor:"temperature",interface:"analog",
      why:"Zvol teplotní snímač s převodníkem a analogovým výstupem kompatibilním se vstupem PLC; samotná NTC odporová charakteristika není 4–20 mA."},
    speed:{title:"Hřídel: impulzy pro rychlost, PLC má rychlý čítač",sensor:"encoder",interface:"pulse",
      why:"Inkrementální enkodér posílá impulzy, jejichž frekvence odpovídá otáčkám; ověř kmitočtový rozsah vstupu a počet impulzů na otáčku."},
    motorCurrent:{title:"Motor: trend proudu na dostupném proudovém AI",sensor:"current",interface:"analog",
      why:"Proudový měřicí převodník s odpovídajícím napájením, rozsahem a galvanickým oddělením může dodávat například 4–20 mA do AI PLC."}
  });
  function choose(caseId,sensor,iface){
    const x=Object.hasOwn(CASES,caseId)?CASES[caseId]:null;
    if(!x||!["pressure","proximity","temperature","encoder","current"].includes(sensor)
      ||!["analog","switch","iolink","pulse"].includes(iface))return null;
    return {ok:x.sensor===sensor&&x.interface===iface,sensorOk:x.sensor===sensor,interfaceOk:x.interface===iface,why:x.why};
  }
  window.MER4Lesson03Model={IDEAL,CASES,FAULTS,rawPressure,applyTwoPoint,calibrated,toCurrent,fromCurrent,scaleScenario,switchState,diagnose,choose};
  if(typeof document==="undefined")return;
  const $=(p,s)=>p.querySelector(s),txt=(p,s,v)=>{const a=$(p,s);if(a)a.textContent=String(v);};
  const fmt=(v,d=3)=>v===null?"NENÍ PLATNÉ":Number(v).toLocaleString("cs-CZ",{maximumFractionDigits:d});
  document.querySelectorAll("[data-cal-model]").forEach(root=>{
    const pres=$(root,"[data-cal-p]"),r0=$(root,"[data-cal-r0]"),r10=$(root,"[data-cal-r10]");
    function render(){
      const p=Number(pres.value),a=Number(r0.value),b=Number(r10.value),raw=rawPressure(p),correct=applyTwoPoint(raw,a,b);
      txt(root,"[data-cal-pressure]",fmt(p)+" bar");
      txt(root,"[data-cal-raw]",fmt(raw)+" bar (surový údaj)");
      txt(root,"[data-cal-corrected]",correct===null?"NEPLATNÁ KOREKCE":fmt(correct)+" bar");
      txt(root,"[data-cal-error]",correct===null?"Nelze spočítat":fmt(correct-p,4)+" bar");
      txt(root,"[data-cal-status]",correct===null?"Referenční surová hodnota při 10 bar musí být vyšší než při 0 bar. Nastavení nelze použít.":
        "Výukový vztah: p = 10 × (údaj − surová 0) / (surová 10 − surová 0). Dvoubodová korekce řeší jen lineární offset a zisk, ne drift ani skutečnou kalibrační nejistotu.");
    }
    pres.addEventListener("input",render);r0.addEventListener("input",render);r10.addEventListener("input",render);
    $(root,"[data-cal-load]").addEventListener("click",()=>{r0.value=0.3;r10.value=10.7;render();});
    $(root,"[data-cal-default]").addEventListener("click",()=>{r0.value=0;r10.value=10;render();});render();
  });
  document.querySelectorAll("[data-scale-model]").forEach(root=>{
    const p=$(root,"[data-scale-pressure]"),sen=$(root,"[data-scale-sensor]"),plc=$(root,"[data-scale-plc]");
    function render(){
      const s=Number(sen.value),c=Number(plc.value),v=Number(p.value),r=scaleScenario(v,s,c);
      txt(root,"[data-scale-p]",fmt(v)+" bar");
      txt(root,"[data-scale-i]",r.current===null?"MIMO ROZSAH":fmt(r.current)+" mA");
      txt(root,"[data-scale-display]",r.plc===null?"NEPLATNÉ":fmt(r.plc)+" bar");
      txt(root,"[data-scale-error]",r.error===null?"Neurčeno":fmt(r.error)+" bar");
      txt(root,"[data-scale-message]",r.why);
    }
    p.addEventListener("input",render);sen.addEventListener("change",render);plc.addEventListener("change",render);render();
  });
  document.querySelectorAll("[data-diagnostic-model]").forEach(root=>{
    const mode=$(root,"[data-diag-mode]"),fault=$(root,"[data-diag-fault]");
    function render(){
      const r=diagnose(mode.value,fault.value);
      txt(root,"[data-diag-signal]",mode.value==="analog"?(r.current===null?"NEPLATNÝ":fmt(r.current)+" mA"):(r.process===null?"ŽÁDNÁ DATA":fmt(r.process)+" bar"));
      txt(root,"[data-diag-state]",r.status);txt(root,"[data-diag-info]",r.diagnostic);
      txt(root,"[data-diag-note]",r.note);
      txt(root,"[data-diag-mode-label]",mode.value==="analog"?"Proudový analogový vstup PLC":"IO-Link master → PLC (model)");
    }
    mode.addEventListener("change",render);fault.addEventListener("change",render);render();
  });
  document.querySelectorAll("[data-select-model]").forEach(root=>{
    const task=$(root,"[data-case]"),sensor=$(root,"[data-case-sensor]"),iface=$(root,"[data-case-interface]");
    function render(){txt(root,"[data-case-description]",CASES[task.value].title);txt(root,"[data-case-result]","Nejprve vyber princip a kompatibilní rozhraní a své rozhodnutí vysvětli.");}
    task.addEventListener("change",render);
    $(root,"[data-case-check]").addEventListener("click",()=>{const r=choose(task.value,sensor.value,iface.value);
      txt(root,"[data-case-result]",(r.ok?"Správně pro toto konkrétní zadání. ":"Jedna nebo obě podmínky zadání nejsou splněny. ")+r.why);
    });render();
  });
  document.querySelectorAll("[data-quiz]").forEach(form=>{
    const questions=[...form.querySelectorAll("[data-answer]")],result=$(form,"[data-score]");
    form.addEventListener("submit",event=>{event.preventDefault();let points=0;
      questions.forEach((f,i)=>{const choice=$(f,"input:checked"),info=$(f,"[data-feedback]");if(!info)return;
        if(!info.dataset.explanation)info.dataset.explanation=info.textContent;
        const correct=Boolean(choice&&choice.value===f.dataset.answer);if(correct)points++;
        info.hidden=false;info.textContent=(i+1)+". "+(!choice?"Nezodpovězeno. ":correct?"Správně. ":"Chybně. ")+info.dataset.explanation;
      });if(result)result.textContent="Výsledek: "+points+" z "+questions.length+".";});
    form.addEventListener("reset",()=>{if(result)result.textContent="";questions.forEach(f=>{const el=$(f,"[data-feedback]");if(el)el.hidden=true;});});
  });
})();
