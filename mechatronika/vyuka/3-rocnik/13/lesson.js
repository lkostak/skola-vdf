"use strict";
/* Téma 13 – didaktické modely: nejsou fyzické hodiny, analogové měření
   ani bezpečnostní řízení. AVR DDR/PORT/PIN platí pro zde uvedený typ. */
(function(){
  const integer=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
  const bit=n=>n===0||n===1;
  const bin=(n,w)=>integer(n,0,2**w-1)?n.toString(2).padStart(w,"0"):null;
  const clockSources={
    rc:{id:"rc",name:"Interní RC oscilátor",examplePpm:10000,
      frequency:"Modelově 16 MHz, hypotetická odchylka ±1 % (10 000 ppm)",
      advantage:"Nízká cena, často bez externích součástek; výhodné pro jednoduchý regulátor.",
      limitation:"Přesnost závisí na konkrétním čipu, kalibraci, napětí a teplotě; ±1 % je zde pouze ilustrace."},
    crystal:{id:"crystal",name:"Krystalový oscilátor",examplePpm:20,
      frequency:"Modelově 16 MHz, hypotetická odchylka ±20 ppm",
      advantage:"Běžně lepší stabilita frekvence; vhodné pro úlohy s vyššími časovými nároky.",
      limitation:"Vyžaduje správné zapojení, startovací čas a posouzení teploty, stárnutí i zatěžovacích kapacit. 20 ppm není zaručený parametr každého krystalu."},
    external:{id:"external",name:"Externí zdroj hodin (clock input)",examplePpm:5,
      frequency:"Modelově 16 MHz, hypotetická odchylka ±5 ppm externího zdroje",
      advantage:"Frekvenci a časovou stabilitu může zajistit specializovaný hodinový modul.",
      limitation:"Zdroj musí být kompatibilní s hodinovým vstupem, napájením, rozkmitem a návrhem konkrétního MCU. ±5 ppm je jen ilustrace."}
  };
  function source(id){return Object.hasOwn(clockSources,id)?{...clockSources[id]}:null;}
  const drift=(ppm,hours)=>Number.isFinite(ppm)&&ppm>=0&&ppm<=100000&&Number.isFinite(hours)&&hours>0&&hours<=8760?
    {ppm,hours,seconds:ppm*1e-6*hours*3600,minutes:ppm*1e-6*hours*60}:null;
  function timer(frequency,prescaler,top,width=8){
    if(!integer(frequency,1,1000000000)||![1,8,64,256,1024].includes(prescaler)
      ||!integer(top,0,65535)||![8,16].includes(width))return null;
    const valid=top<2**width,counts=top+1,tickHz=frequency/prescaler,
      periodSeconds=counts/tickHz;
    return {frequency,prescaler,top,width,valid,counts,tickHz,
      tickMicroseconds:1e6/tickHz,periodSeconds,periodMilliseconds:1000*periodSeconds,
      eventsPerSecond:1/periodSeconds};
  }
  function timerForPeriod(frequency,prescaler,milliseconds,width=8){
    if(!integer(frequency,1,1000000000)||![1,8,64,256,1024].includes(prescaler)
      ||!Number.isFinite(milliseconds)||milliseconds<=0||milliseconds>3600000||![8,16].includes(width))return null;
    const realCount=frequency*milliseconds/(1000*prescaler),
      targetTop=realCount-1,roundedTop=Math.round(targetTop);
    if(!integer(roundedTop,0,65535))return {possible:false,realCount,targetTop,roundedTop};
    const t=timer(frequency,prescaler,roundedTop,width);
    return {...t,possible:t.valid,realCount,targetTop,roundedTop,
      errorMs:t.periodMilliseconds-milliseconds};
  }
  /* P0 = active-low button with optional pullup; P1 = simulated LED command.
     AVR-classic semantics of DDR/PORT/PIN, not actual output-current model. */
  function gpio({pressed=false,pullup=true,ledLatch=false,ledOutput=true}={}){
    if([pressed,pullup,ledLatch,ledOutput].some(x=>typeof x!=="boolean"))return null;
    const ddr=ledOutput?2:0,port=(pullup?1:0)|(ledLatch?2:0);
    const pin0=pressed?0:(pullup?1:null);
    const pin1=ledOutput?Number(ledLatch):(ledLatch?1:null);
    const read=String(pin1===null?"?":pin1)+String(pin0===null?"?":pin0);
    return {ddr,port,ddrBinary:bin(ddr,2),portBinary:bin(port,2),pinBinary:read,
      pin0,pin1,pressed,ledOn:ledOutput&&ledLatch,
      isFloating:!pressed&&!pullup,
      warning:!ledOutput&&ledLatch?
        "PORT1=1 při DDR1=0 povoluje slabý pull-up na vstupu P1; není to silový výstup pro LED, takže LED nesvítí.":
        !pressed&&!pullup?"P0 je nepřipojený vstup bez pull-up; PIN0 nemá v tomto modelu definovanou hodnotu.":
        "P0 je aktivně nízký vstup: stisk dává 0, uvolnění s pull-up dává 1. P1 je samostatný výstup LED."};
  }
  const bounce=Object.freeze([1,1,1,0,1,0,1,0,0,0,0,0,0,1,0,1,1,1,1]);
  function debounceInitial(){return {index:0,stable:1,streak:0,events:0};}
  function debounceStep(state,raw,threshold=3){
    if(!state||!integer(state.index,0,1000)||!bit(state.stable)||
      !integer(state.streak,0,1000)||!integer(state.events,0,1000)||
      !bit(raw)||!integer(threshold,1,100))return null;
    const different=raw!==state.stable;
    const streak=different?state.streak+1:0;
    const transition=different&&streak>=threshold;
    const next={index:state.index+1,stable:transition?raw:state.stable,
      streak:transition?0:streak,events:state.events+Number(transition)};
    return {before:{...state},after:next,raw,transition,pressed:next.stable===0};
  }
  function capture(pulseAt,interval=4,length=16){
    if(!integer(pulseAt,0,length-1)||![2,4,8].includes(interval)||length!==16)return null;
    const samples=Array.from({length},(_,i)=>({t:i,signal:Number(i===pulseAt),
      poll:i%interval===0}));
    return {pulseAt,interval,length,samples,
      caughtByPolling:pulseAt%interval===0,
      caughtByIdealEdgeCapture:true,reads:samples.filter(x=>x.poll).length};
  }
  function diagnostics({clockPpm=10000,buttonPressed=false,pullup=true,ledOutput=true,ledLatch=true}={}){
    if(!integer(clockPpm,0,100000)||[buttonPressed,pullup,ledOutput,ledLatch].some(x=>typeof x!=="boolean"))return null;
    const io=gpio({pressed:buttonPressed,pullup,ledOutput,ledLatch});
    const day=drift(clockPpm,24);
    return {clockPpm,clockDriftSec:day.seconds,
      inputReading:io.pin0===null?"?":String(io.pin0),
      outputReading:io.pin1===null?"?":String(io.pin1),
      ledOn:io.ledOn,ledOutput,buttonPressed,pullup,
      issues:[...(io.isFloating?["Vstup P0 je plovoucí (bez pull-up a bez uzemnění)."]:[]),
        ...(!ledOutput?["P1 je nakonfigurován jako vstup, ne jako výstup pro LED."]:[]),
        ...(clockPpm>=1000?["Modelově velká časová odchylka hodin; ověř zdroj, kalibraci a toleranci úlohy."]:[])]};
  }
  window.MER3Lesson13Model={source,drift,timer,timerForPeriod,gpio,
    bounce:[...bounce],debounceInitial,debounceStep,capture,diagnostics,bin};
  const set=(el,q,v)=>{const a=el.querySelector(q);if(a)a.textContent=String(v);};
  const pressed=(btn,on)=>{btn.setAttribute("aria-pressed",String(Boolean(on)));btn.dataset.on=String(Boolean(on));};
  function table(panel,target,labels,rows,active=-1){
    const mount=panel.querySelector(target);if(!mount)return;
    const el=document.createElement("table");el.className="resource-table mer-state-table";
    const thead=document.createElement("thead"),tr=document.createElement("tr");
    labels.forEach(label=>{const th=document.createElement("th");th.textContent=label;th.scope="col";tr.appendChild(th);});
    thead.appendChild(tr);el.appendChild(thead);
    const tbody=document.createElement("tbody");
    rows.forEach((row,i)=>{const tr=document.createElement("tr");if(i===active){tr.className="is-current";}
      row.forEach(value=>{const td=document.createElement("td");td.textContent=String(value);tr.appendChild(td);});
      tbody.appendChild(tr);});el.appendChild(tbody);mount.replaceChildren(el);
  }
  document.querySelectorAll("[data-clock-model]").forEach(panel=>{
    let kind="rc";
    function render(){
      const s=source(kind),d=drift(s.examplePpm,24);
      panel.querySelectorAll("[data-clock-choice]").forEach(btn=>pressed(btn,btn.dataset.clockChoice===kind));
      for(const field of ["name","frequency","advantage","limitation"])set(panel,"[data-clock-"+field+"]",s[field]);
      set(panel,"[data-clock-ppm]",s.examplePpm.toLocaleString("cs-CZ")+" ppm");
      set(panel,"[data-clock-day]",d.seconds.toFixed(2)+" s za 24 h");
      set(panel,"[data-clock-status]","Odchylka vzniká ze zadaného ilustrativního ppm: "+s.examplePpm+" × 10⁻⁶ × 86 400 s = "+d.seconds.toFixed(2)+" s.");
    }
    panel.querySelectorAll("[data-clock-choice]").forEach(btn=>btn.addEventListener("click",()=>{kind=btn.dataset.clockChoice;render();}));
    render();
  });
  document.querySelectorAll("[data-timer-model]").forEach(panel=>{
    let clock=16000000,prescaler=64,top=249,width=8;
    function render(){
      const r=timer(clock,prescaler,top,width);
      panel.querySelectorAll("[data-timer-clock]").forEach(btn=>pressed(btn,Number(btn.dataset.timerClock)===clock));
      panel.querySelectorAll("[data-timer-prescaler]").forEach(btn=>pressed(btn,Number(btn.dataset.timerPrescaler)===prescaler));
      panel.querySelectorAll("[data-timer-top]").forEach(btn=>pressed(btn,Number(btn.dataset.timerTop)===top));
      panel.querySelectorAll("[data-timer-width]").forEach(btn=>pressed(btn,Number(btn.dataset.timerWidth)===width));
      set(panel,"[data-timer-tick]",r.tickHz.toLocaleString("cs-CZ",{maximumFractionDigits:2})+" Hz");
      set(panel,"[data-timer-counts]",r.counts);
      set(panel,"[data-timer-period]",r.periodMilliseconds.toLocaleString("cs-CZ",{maximumFractionDigits:4})+" ms");
      set(panel,"[data-timer-rate]",r.eventsPerSecond.toLocaleString("cs-CZ",{maximumFractionDigits:3})+" událostí/s");
      set(panel,"[data-timer-valid]",r.valid?"HODNOTA TOP SE VEJDE":"NEVEJDE SE DO "+width+"BITOVÉHO ČÍTAČE");
      set(panel,"[data-timer-status]",r.valid?
        "CTC model: "+r.counts+" kroků × "+r.tickMicroseconds.toFixed(3)+" µs = "+r.periodMilliseconds.toFixed(4)+" ms.":
        "TOP="+top+" překračuje maximální obsah "+width+"bitového čítače ("+(2**width-1)+"). Samotný matematický výpočet nedokazuje realizovatelnost.");
    }
    for(const key of ["clock","prescaler","top","width"]){
      panel.querySelectorAll("[data-timer-"+key+"]").forEach(btn=>btn.addEventListener("click",()=>{
        const v=Number(btn.dataset["timer"+key[0].toUpperCase()+key.slice(1)]);
        if(key==="clock")clock=v;if(key==="prescaler")prescaler=v;if(key==="top")top=v;if(key==="width")width=v;render();
      }));
    }
    panel.querySelector("[data-timer-reset]").addEventListener("click",()=>{clock=16000000;prescaler=64;top=249;width=8;render();});
    render();
  });
  document.querySelectorAll("[data-gpio-model]").forEach(panel=>{
    let state={pressed:false,pullup:true,ledLatch:false,ledOutput:true};
    function render(){
      const r=gpio(state);
      panel.querySelectorAll("[data-gpio-toggle]").forEach(btn=>pressed(btn,state[btn.dataset.gpioToggle]));
      set(panel,"[data-gpio-ddr]",r.ddrBinary);
      set(panel,"[data-gpio-port]",r.portBinary);
      set(panel,"[data-gpio-pin]",r.pinBinary);
      set(panel,"[data-gpio-p0]",r.pin0===null?"? (plovoucí)":r.pin0);
      set(panel,"[data-gpio-p1]",r.pin1===null?"? (vstup)":r.pin1);
      set(panel,"[data-gpio-led]",r.ledOn?"LED SVÍTÍ (MODEL)":"LED NESVÍTÍ (MODEL)");
      set(panel,"[data-gpio-status]",r.warning);
      set(panel,"[data-gpio-button]",state.pressed?"TLAČÍTKO STISKNUTO: vstup je spojen se zemí":"TLAČÍTKO UVOLNĚNO");
      table(panel,"[data-gpio-table]",["Pin","DDR","PORT","PIN (čtení)","Funkce"],[
        ["P0","0",state.pullup?"1 (pull-up)":"0",r.pin0===null?"?":r.pin0,"Tlačítko do GND"],
        ["P1",state.ledOutput?"1 (výstup)":"0 (vstup)",state.ledLatch?1:0,r.pin1===null?"?":r.pin1,"LED příkaz"]]);
    }
    panel.querySelectorAll("[data-gpio-toggle]").forEach(btn=>btn.addEventListener("click",()=>{
      const k=btn.dataset.gpioToggle;state={...state,[k]:!state[k]};render();
    }));
    panel.querySelector("[data-gpio-reset]").addEventListener("click",()=>{
      state={pressed:false,pullup:true,ledLatch:false,ledOutput:true};render();
    });
    render();
  });
  document.querySelectorAll("[data-debounce-model]").forEach(panel=>{
    let state=debounceInitial(),history=[];
    function render(message){
      set(panel,"[data-debounce-time]",state.index===0?"před prvním vzorkem":state.index-1);
      set(panel,"[data-debounce-stable]",state.stable===0?"STISKNUTO":"UVOLNĚNO");
      set(panel,"[data-debounce-streak]",state.streak+"/3");
      set(panel,"[data-debounce-events]",state.events);
      set(panel,"[data-debounce-status]",message);
      table(panel,"[data-debounce-table]",["Vzorek (ms)","RAW PIN (1/0)","Po filtraci","Násobnost","Změna stavu"],
        history.map(x=>[x.t,x.raw,x.stable,x.streak,x.change?"ANO":"—"]),history.length-1);
      set(panel,"[data-debounce-next]",state.index<bounce.length?
        "Další raw vstup: "+bounce[state.index]:"Sekvence dokončena.");
    }
    panel.querySelector("[data-debounce-step]").addEventListener("click",()=>{
      if(state.index>=bounce.length){render("Sekvence skončila, zvol RESTART.");return;}
      const t=state.index,r=debounceStep(state,bounce[t]);
      state=r.after;history.push({t,raw:r.raw,stable:state.stable,streak:state.streak,change:r.transition});
      render(r.transition?"Změna POTVRZENÉHO stavu po třech shodných vzorcích.":
        "Samotný raw signál mohl zakmitat, potvrzený stav se zatím nemění.");
    });
    panel.querySelector("[data-debounce-all]").addEventListener("click",()=>{
      while(state.index<bounce.length){
        const t=state.index,r=debounceStep(state,bounce[t]);
        state=r.after;history.push({t,raw:r.raw,stable:state.stable,streak:state.streak,change:r.transition});
      }render("Provedena celá vzorkovaná sekvence; hledej okamžiky skutečně potvrzeného stisku a uvolnění.");
    });
    panel.querySelector("[data-debounce-reset]").addEventListener("click",()=>{
      state=debounceInitial();history=[];render("Restart: potvrzený stav je UVOLNĚNO (1), následuje první milisekundový vzorek.");
    });
    render("Zákmit tlačítka se zpracovává třemi po sobě jdoucími vzorky stejné nové úrovně.");
  });
  document.querySelectorAll("[data-capture-model]").forEach(panel=>{
    let pulseAt=3,interval=4;
    function render(){
      const r=capture(pulseAt,interval);
      panel.querySelectorAll("[data-capture-pulse]").forEach(btn=>pressed(btn,Number(btn.dataset.capturePulse)===pulseAt));
      panel.querySelectorAll("[data-capture-interval]").forEach(btn=>pressed(btn,Number(btn.dataset.captureInterval)===interval));
      set(panel,"[data-capture-poll]",r.caughtByPolling?"ZACHYCENO":"NEZACHYCENO");
      set(panel,"[data-capture-irq]",r.caughtByIdealEdgeCapture?"ZACHYCENO (ideální model)":"NEZACHYCENO");
      set(panel,"[data-capture-reads]",r.reads);
      set(panel,"[data-capture-status]",r.caughtByPolling?
        "Polling v t="+pulseAt+" přesně četl vstup. Změna frekvence čtení může výsledek změnit.":
        "Krátký impuls ležel mezi odečty. Ideální hardwarový záchyt zaznamená hranu, ale skutečné IRQ a capture mají fyzické limity.");
      table(panel,"[data-capture-table]",["Čas t","Signál","Polling čte?","Událost pollingu"],r.samples.map(x=>[
        x.t,x.signal,x.poll?"ANO":"NE",x.poll&&x.signal?"ZACHYCENO":"—"]),pulseAt);
    }
    for(const k of ["pulse","interval"]){
      panel.querySelectorAll("[data-capture-"+k+"]").forEach(btn=>btn.addEventListener("click",()=>{
        if(k==="pulse")pulseAt=Number(btn.dataset.capturePulse);else interval=Number(btn.dataset.captureInterval);render();
      }));
    }render();
  });
  document.querySelectorAll("[data-diagnosis-model]").forEach(panel=>{
    let caseId="good";
    const cases={
      good:{clockPpm:20,pullup:true,ledOutput:true,ledLatch:true,buttonPressed:false,
        note:"Správný návrh pro tyto výukové předpoklady: časová odchylka malé velikosti, P0 má pull-up, P1 je výstup."},
      clock:{clockPpm:10000,pullup:true,ledOutput:true,ledLatch:true,buttonPressed:false,
        note:"Program může být správně, ale špatně zvolený nebo nenakalibrovaný zdroj hodin vytváří časový drift."},
      floating:{clockPpm:20,pullup:false,ledOutput:true,ledLatch:true,buttonPressed:false,
        note:"Uvolněné tlačítko bez pull-up zanechá digitální vstup nezajištěný: PIN0 nelze spolehlivě číst jako 0 ani 1."},
      direction:{clockPpm:20,pullup:true,ledOutput:false,ledLatch:true,buttonPressed:false,
        note:"PORT1=1 je nastaven, ale DDR1=0: pin zůstává vstupem, takže modelová LED se nerozsvítí."}
    };
    function render(){
      const d=diagnostics(cases[caseId]);
      panel.querySelectorAll("[data-diagnosis-case]").forEach(btn=>pressed(btn,btn.dataset.diagnosisCase===caseId));
      set(panel,"[data-diagnosis-clock]",d.clockDriftSec.toFixed(2)+" s/den");
      set(panel,"[data-diagnosis-pin]",d.inputReading);
      set(panel,"[data-diagnosis-output]",d.outputReading);
      set(panel,"[data-diagnosis-led]",d.ledOn?"SVÍTÍ (MODEL)":"NESVÍTÍ");
      set(panel,"[data-diagnosis-status]",cases[caseId].note);
      set(panel,"[data-diagnosis-causes]",d.issues.length?d.issues.join(" "):
        "V rámci daného modelu nejsou přítomny diagnostikované konfigurační vady.");
    }
    panel.querySelectorAll("[data-diagnosis-case]").forEach(btn=>btn.addEventListener("click",()=>{caseId=btn.dataset.diagnosisCase;render();}));
    render();
  });
  document.querySelectorAll("[data-prediction-check]").forEach(panel=>{
    const input=panel.querySelector("[data-prediction-input]"),submit=panel.querySelector("[data-prediction-evaluate]"),
      output=panel.querySelector("[data-prediction-output]");
    if(!input||!submit||!output)return;
    submit.addEventListener("click",()=>{
      const answer=input.value.trim().replace(/\s+/g,"");
      if(!/^\d{1,5}$/.test(answer)){output.textContent="Zadej nezáporné celé číslo (1–5 číslic).";return;}
      output.textContent=Number(answer)===Number(panel.dataset.expected)?
        (panel.dataset.success||"Správně, zkus model."):
        "Zatím nesouhlasí. Zapiš mezikroky a oprav výpočet. Model zatím neodkrýváme.";
    });
  });
  document.querySelectorAll("[data-quiz]").forEach(form=>{
    const questions=[...form.querySelectorAll("[data-answer]")],score=form.querySelector("[data-score]");
    form.addEventListener("submit",event=>{
      event.preventDefault();let correct=0;
      questions.forEach((field,i)=>{
        const answer=field.querySelector("input:checked"),info=field.querySelector("[data-feedback]");
        if(!info)return;if(!info.dataset.explanation)info.dataset.explanation=info.textContent;
        const ok=Boolean(answer&&answer.value===field.dataset.answer);
        if(ok)correct++;
        info.hidden=false;info.textContent=(i+1)+". "+(!answer?"Bez odpovědi. ":ok?"Správně. ":"Chybně. ")+info.dataset.explanation;
      });
      if(score)score.textContent="Výsledek: "+correct+" z "+questions.length+".";
    });
    form.addEventListener("reset",()=>{
      if(score)score.textContent="";
      questions.forEach(field=>{const i=field.querySelector("[data-feedback]");if(i)i.hidden=true;});
    });
  });
})();
