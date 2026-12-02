"use strict";
/* MER4-06: teaching models, not timing guarantees or hardware safety validation.
  Selection profiles P8/P32/PNET are INVENTED benchmark scenarios, not product specs. */
(function(){
  const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
  const number=x=>typeof x==="number"&&Number.isFinite(x);
  const fmt=(n,d=2)=>Number(n).toLocaleString("cs-CZ",{maximumFractionDigits:d});
  const PATHS=Object.freeze({
    digital:{title:"Digitální vstup",path:["Čidlo 0/1","GPIO vstup","Registr periférie","Procesor / software","Výstupní rozhodnutí"],
      explanation:"Prostý digitální vstup nese stav 0/1. Program jej načte přes periférii GPIO; ověření platnosti signálu a odrušení je zvláštní úloha."},
    analog:{title:"Analogové měření",path:["Napěťový signál v dovoleném rozsahu","ADC periferie","Digitální vzorek v RAM","Procesor / vyhodnocení","Diagnostika měření"],
      explanation:"ADC převádí spojitý elektrický vstup na číselný vzorek. Nelze přivést 24 V přímo na 3,3V ADC: je nutná vhodná úprava, ochrana a kontrola společných zemí či oddělení."},
    pwm:{title:"Výstup pro výkonový driver",path:["Program: žádaná střída","Registr časovače","PWM periférie","Logický pin MCU","Samostatný výkonový driver"],
      explanation:"Časovač umí generovat pravidelné pulzy bez čekání v hlavní smyčce. Logický pin sám neposkytuje energii motoru. PWM nelze bez měření vydávat za skutečné otáčky."},
    watchdog:{title:"Dohled nad během programu",path:["Kontrolovaný běh programu","Obsluha watchdogu podle návrhu","Watchdog časovač","Reset / hlášení chyby","Bezpečně navržené výstupy a nezávislé opatření"],
      explanation:"Watchdog může resetovat zamrzlý procesor, ale sám nezaručuje bezpečné vypnutí motoru. Nezávislé HW opatření a chování při resetu musíme navrhnout a ověřit."}
  });
  function signalPath(kind){return has(PATHS,kind)?PATHS[kind]:null;}
  const PROFILES=Object.freeze({
    p8:{name:"P8 · modelové jednoduché MCU",gpio:12,adc:1,pwm:1,uart:1,flash:32,ram:4,overhead:3.5,radio:false,debug:false},
    p32:{name:"P32 · modelové 32bitové MCU",gpio:22,adc:4,pwm:4,uart:2,flash:128,ram:32,overhead:1,radio:false,debug:true},
    pnet:{name:"PNET · modelové bezdrátové MCU",gpio:20,adc:4,pwm:4,uart:2,flash:256,ram:64,overhead:2.5,radio:true,debug:true}
  });
  const PROJECTS=Object.freeze({
    sorter:{name:"Třídicí linka s měřením",di:4,do:3,adc:1,pwm:2,uart:1,flash:48,ram:12,work:6,cycle:10,reserve:.2,radio:false,debug:true},
    sensor:{name:"Měřicí přístroj s ADC",di:2,do:1,adc:3,pwm:0,uart:1,flash:24,ram:4,work:5,cycle:15,reserve:.2,radio:false,debug:false},
    wireless:{name:"Bezdrátová telemetrie",di:2,do:1,adc:1,pwm:1,uart:1,flash:64,ram:24,work:7,cycle:20,reserve:.2,radio:true,debug:true},
    minimal:{name:"Jednoduchý dvoustavový modul",di:1,do:1,adc:0,pwm:0,uart:0,flash:8,ram:1,work:2,cycle:20,reserve:.2,radio:false,debug:false}
  });
  function assess(profile,project){
    if(!has(PROFILES,profile)||!has(PROJECTS,project))return null;
    const p=PROFILES[profile],r=PROJECTS[project],requiredPins=r.di+r.do+r.adc+r.pwm+2*r.uart;
    const estimated=r.work+p.overhead,maxWork=r.cycle*(1-r.reserve);
    const checks=[
      {label:"Nezávislé GPIO piny (konzervativní rozpočet)",needed:requiredPins,available:p.gpio,ok:p.gpio>=requiredPins},
      {label:"ADC kanály",needed:r.adc,available:p.adc,ok:p.adc>=r.adc},
      {label:"PWM kanály",needed:r.pwm,available:p.pwm,ok:p.pwm>=r.pwm},
      {label:"UART periferie",needed:r.uart,available:p.uart,ok:p.uart>=r.uart},
      {label:"Flash [modelové KiB]",needed:r.flash,available:p.flash,ok:p.flash>=r.flash},
      {label:"RAM [modelové KiB]",needed:r.ram,available:p.ram,ok:p.ram>=r.ram},
      {label:"Cyklus včetně 20 % časové rezervy [ms]",needed:Number(estimated.toFixed(2)),available:Number(maxWork.toFixed(2)),ok:estimated<=maxWork+1e-8},
      {label:"Integrované bezdrátové připojení",needed:r.radio?"ANO":"není vyžadováno",available:p.radio?"ANO":"NE",ok:!r.radio||p.radio},
      {label:"Ladicí rozhraní v modelovém profilu",needed:r.debug?"ANO":"není vyžadováno",available:p.debug?"ANO":"NE",ok:!r.debug||p.debug}
    ];
    return {profile,project,requiredPins,estimatedMs:Number(estimated.toFixed(2)),maxWorkMs:Number(maxWork.toFixed(2)),
      periodMs:r.cycle,checks,pass:checks.every(x=>x.ok),
      note:"Jde o fiktivní modelové profily a zvolený odhad úlohy, nikoli naměřený WCET ani katalogové údaje skutečného čipu. Zvlášť ověř multiplex funkcí pinů, ADC/PWM piny, napěťové úrovně, přerušení, watchdog, napájení a bezpečnostní architekturu."};
  }
  const BASE=Object.freeze({sample:1.6,decision:2.1,output:1.0,signal:0.5,interfaceBlocking:3.2,interfaceAsync:0.5});
  const LOAD=Object.freeze({normal:0,extra:3,overflow:6});
  function timing(interfaceKind,load,period=10,reserve=.2){
    if(!["blocking","async"].includes(interfaceKind)||!has(LOAD,load)||!number(period)||!number(reserve)||period<=0||reserve<0||reserve>=1)return null;
    const io=interfaceKind==="blocking"?BASE.interfaceBlocking:BASE.interfaceAsync;
    const total=BASE.sample+BASE.decision+BASE.output+BASE.signal+io+LOAD[load];
    const budget=period*(1-reserve);
    return {period,budget:Number(budget.toFixed(3)),total:Number(total.toFixed(3)),
      remaining:Number((period-total).toFixed(3)),margin:Number((budget-total).toFixed(3)),
      meetsReserve:total<=budget+1e-8,meetsDeadline:total<=period+1e-8,
      stages:[{label:"Vzorkování",ms:BASE.sample},{label:"Rozhodovací logika",ms:BASE.decision},
        {label:"Výstupy",ms:BASE.output},{label:"Signalizace",ms:BASE.signal},
        {label:interfaceKind==="blocking"?"Blokující čekání I/O":"Nezablokované I/O",ms:io},
        {label:"Další modelová práce",ms:LOAD[load]}],
      explanation:total>period?"Termín cyklu je překročen. Opožděné rozhodnutí může narušit funkci zařízení. Tato simulace není měření WCET.":
        total>budget?"Cyklus se vejde do termínu, ale nesplňuje návrhovou 20% rezervu. Nelze prohlásit splnění časového rozpočtu.":
        "Modelový cyklus se vejde do periody i 20% rezervy. Na skutečném MCU musí být nejhorší doba ověřena měřením a analýzou."};
  }
  function initialState(){return {mode:"BOOT",moving:false,faultActive:false,latched:false,last:"Po zapnutí jsou modelové provozní výstupy OFF. Před READY prověř inicializaci a vstupy."};}
  const EVENTS=Object.freeze(["INIT","START","STOP","ZERO","SENSOR_FAULT","POWER_FAULT","WATCHDOG","CLEAR","ACK"]);
  function transition(s,event){
    if(!s||!["BOOT","READY","RUN","STOPPING","FAULT"].includes(s.mode)||
       typeof s.moving!=="boolean"||typeof s.faultActive!=="boolean"||typeof s.latched!=="boolean"||!EVENTS.includes(event))return null;
    const x={...s},reject=msg=>({...x,last:msg});
    if(event==="SENSOR_FAULT"||event==="POWER_FAULT"||event==="WATCHDOG"){
      const why=event==="SENSOR_FAULT"?"Ztráta nebo nesmyslný údaj snímače":
        event==="POWER_FAULT"?"Porucha napájení / brown-out":"Watchdog událost / předpokládaný restart programu";
      return {...x,mode:"FAULT",faultActive:true,latched:true,last:why+
        ". Programový příkaz se nastavuje OFF. To neprokazuje bezpečné odpojení energie: skutečný hardware musí mít nezávislé a validované opatření."};
    }
    if(event==="CLEAR")return {...x,faultActive:false,last:x.latched?
      "Příčina hlášení odstraněna; PORUCHA je stále uzamčena do potvrzení nuly a ACK.":"Není uzamčená porucha."};
    if(event==="ZERO"){
      if(x.mode==="STOPPING")return {...x,mode:"READY",moving:false,last:"Potvrzena nula. READY, další START je samostatný povel."};
      if(x.mode==="FAULT")return {...x,moving:false,last:"V poruše je potvrzena nulová rychlost. Stále nutné odstranit příčinu a potvrdit ACK."};
      if(x.mode==="READY"||x.mode==="BOOT")return {...x,moving:false,last:"Nulový pohyb potvrzen. Žádné automatické spuštění."};
      return reject("Při aktivním RUN nestačí samotné tlačítko ZERO k simulaci zastavení: nejprve STOP.");
    }
    if(event==="INIT"){
      if(x.mode==="BOOT"&&!x.faultActive&&!x.latched)return {...x,mode:"READY",moving:false,last:"Inicializace dokončena. READY, výkonový příkaz stále OFF."};
      return reject("INIT povoleno jen po BOOT bez závady.");
    }
    if(event==="START"){
      if(x.mode==="READY"&&!x.moving&&!x.faultActive&&!x.latched)
        return {...x,mode:"RUN",moving:true,last:"Programový povel RUN. Model předpokládá přítomnou zpětnou vazbu; fyzický pohyb to neprokazuje."};
      return reject("START zamítnut: vyžaduje READY bez poruchy a potvrzenou nulu.");
    }
    if(event==="STOP"){
      if(x.mode==="RUN")return {...x,mode:"STOPPING",last:"Povel OFF vydán. Čekáme na potvrzení nuly. Provozní STOP není bezpečnostní vypnutí."};
      return reject(x.mode==="STOPPING"?"DOBĚH: čekáme na potvrzení nulové rychlosti.":"STOP: žádný provozní běh není přikázán.");
    }
    if(event==="ACK"){
      if(x.mode!=="FAULT")return reject("ACK je určen pouze pro uzamčenou PORUCHU.");
      if(x.faultActive)return reject("ACK zamítnut: příčina poruchy je stále aktivní.");
      if(x.moving)return reject("ACK zamítnut: pohyb nebyl potvrzen na nule.");
      return {...x,mode:"READY",latched:false,last:"PORUCHA potvrzena. READY, provozní výstup OFF. Žádný automatický restart."};
    }
    return reject("Neznámá událost.");
  }
  function lamps(s){
    if(!s||!["BOOT","READY","RUN","STOPPING","FAULT"].includes(s.mode))return null;
    return {READY:s.mode==="READY"&&!s.moving,CHOD:s.mode==="RUN"&&s.moving,
      PORUCHA:s.mode==="FAULT"||s.latched,outputCommand:s.mode==="RUN"?"ON":"OFF",
      stopped:!s.moving};
  }
  window.MER4Lesson06Model={PATHS,PROFILES,PROJECTS,BASE,LOAD,EVENTS,signalPath,assess,timing,initialState,transition,lamps};
  if(typeof document==="undefined")return;
  const $=(p,s)=>p.querySelector(s),txt=(p,s,v)=>{const a=$(p,s);if(a)a.textContent=String(v);};
  document.querySelectorAll("[data-architecture-model]").forEach(panel=>{
    const choose=$(panel,"[data-arch-kind]");
    function show(){
      const r=signalPath(choose.value),flow=$(panel,"[data-arch-path]");
      txt(panel,"[data-arch-title]",r.title);
      if(flow)flow.innerHTML=r.path.map((x,i)=>'<span><b>'+String(i+1).padStart(2,"0")+'</b>'+x+'</span>').join("");
      txt(panel,"[data-arch-desc]",r.explanation);
    }
    choose.addEventListener("change",show);show();
  });
  document.querySelectorAll("[data-selection-model]").forEach(panel=>{
    const prof=$(panel,"[data-select-profile]"),project=$(panel,"[data-select-project]"),list=$(panel,"[data-selection-checks]");
    function show(){
      const r=assess(prof.value,project.value);
      txt(panel,"[data-selection-result]",r.pass?"MODEL VYHOVĚL ZADANÝM PODMÍNKÁM":"MODEL NEVYHOVĚL VŠEM PODMÍNKÁM");
      txt(panel,"[data-selection-pins]",r.requiredPins+" vyhrazených GPIO");
      txt(panel,"[data-selection-time]",fmt(r.estimatedMs)+" ms / limit "+fmt(r.maxWorkMs)+" ms");
      if(list)list.innerHTML=r.checks.map(x=>'<tr><td>'+x.label+'</td><td>'+x.needed+'</td><td>'+x.available+'</td><td>'+(x.ok?"SPLNĚNO":"NESPLNĚNO")+'</td></tr>').join("");
      txt(panel,"[data-selection-note]",r.note);
    }
    prof.addEventListener("change",show);project.addEventListener("change",show);show();
  });
  document.querySelectorAll("[data-timing-model]").forEach(panel=>{
    const kind=$(panel,"[data-timing-kind]"),load=$(panel,"[data-timing-load]"),body=$(panel,"[data-timing-steps]");
    function show(){
      const r=timing(kind.value,load.value);
      txt(panel,"[data-timing-total]",fmt(r.total)+" ms");
      txt(panel,"[data-timing-budget]",fmt(r.budget)+" ms s rezervou");
      txt(panel,"[data-timing-state]",!r.meetsDeadline?"PŘEKROČEN TERMÍN":!r.meetsReserve?"CHYBÍ ČASOVÁ REZERVA":"ČASOVÝ ROZPOČET SPLNĚN");
      txt(panel,"[data-timing-explain]",r.explanation);
      if(body)body.innerHTML=r.stages.map(x=>'<tr><td>'+x.label+'</td><td>'+fmt(x.ms)+' ms</td></tr>').join("");
    }
    kind.addEventListener("change",show);load.addEventListener("change",show);show();
  });
  document.querySelectorAll("[data-safety-model]").forEach(panel=>{
    let s=initialState();
    function show(){
      const i=lamps(s);
      txt(panel,"[data-safe-mode]",s.mode);
      txt(panel,"[data-safe-output]",i.outputCommand);
      txt(panel,"[data-safe-motion]",s.moving?"POHYB / NULA NEPOTVRZENA":"POTVRZENÁ NULA");
      txt(panel,"[data-safe-ready]",i.READY?"READY · SVÍTÍ":"READY · NESVÍTÍ");
      txt(panel,"[data-safe-run]",i.CHOD?"CHOD · SVÍTÍ":"CHOD · NESVÍTÍ");
      txt(panel,"[data-safe-fault]",i.PORUCHA?"PORUCHA · SVÍTÍ":"PORUCHA · NESVÍTÍ");
      txt(panel,"[data-safe-note]",s.last);
    }
    panel.querySelectorAll("[data-safe-event]").forEach(btn=>btn.addEventListener("click",()=>{s=transition(s,btn.dataset.safeEvent);show();}));
    show();
  });
  document.querySelectorAll("[data-quiz]").forEach(form=>{
    const qs=[...form.querySelectorAll("[data-answer]")],res=$(form,"[data-score]");
    form.addEventListener("submit",e=>{e.preventDefault();let good=0;
      qs.forEach((f,i)=>{const picked=$(f,"input:checked"),info=$(f,"[data-feedback]");if(!info)return;
        if(!info.dataset.explanation)info.dataset.explanation=info.textContent;
        const ok=Boolean(picked&&picked.value===f.dataset.answer);if(ok)good++;
        info.hidden=false;info.textContent=(i+1)+". "+(!picked?"Nezodpovězeno. ":ok?"Správně. ":"Chybně. ")+info.dataset.explanation;
      });if(res)res.textContent="Výsledek: "+good+" z "+qs.length+".";});
    form.addEventListener("reset",()=>{if(res)res.textContent="";qs.forEach(f=>{const el=$(f,"[data-feedback]");if(el)el.hidden=true;});});
  });
})();
