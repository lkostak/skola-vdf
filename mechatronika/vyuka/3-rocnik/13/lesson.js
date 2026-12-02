"use strict";
/* Téma 13: výuková simulace 16MHz časovače, GPIO, vzorkování a provozní diagnostiky.
   Ani zobrazené vzorkování, ani povel motoru nejsou měřením skutečného hardware nebo bezpečnostní funkcí. */
(function(){
  const isInt=n=>Number.isInteger(n);
  const choices=[1,8,64,256,1024];
  function timer(fMHz,prescaler,top){
    if(![8,16].includes(fMHz)||!choices.includes(prescaler)||!isInt(top)||top<0||top>255)return null;
    const clockHz=fMHz*1000000,tickHz=clockHz/prescaler;
    const ticks=top+1, periodMs=1000*ticks/tickHz;
    return {fMHz,prescaler,top,ticks,tickHz,tickUs:1000000/tickHz,periodMs,frequencyHz:1000/periodMs};
  }
  function timerCompare(fMHz,prescaler,targetMs){
    if(![8,16].includes(fMHz)||!choices.includes(prescaler)||!Number.isFinite(targetMs)||targetMs<=0)return null;
    const ideal=targetMs*fMHz*1000/prescaler;
    const ticks=Math.round(ideal),top=ticks-1;
    if(ticks<1||ticks>256)return {fits:false,ticks,top,errorMs:null};
    const actual=timer(fMHz,prescaler,top);
    return {fits:true,ticks,top,errorMs:actual.periodMs-targetMs,actualMs:actual.periodMs};
  }
  // Avr-style pedagogical GPIO register relationship. No physical pin levels are being measured.
  function gpio(direction,pressed,pullup,command,driverReady){
    if(!["input","output"].includes(direction)||typeof pressed!=="boolean"||
      typeof pullup!=="boolean"||typeof command!=="boolean"||typeof driverReady!=="boolean")return null;
    const ddr=direction==="output"?1:0;
    const port=direction==="output"?Number(command):Number(pullup);
    const pin=direction==="input"?(pressed?0:(pullup?1:null)):Number(command);
    const validInput=direction==="input"&&pin!==null;
    const activeLowEvent=validInput&&pin===0;
    const logicCommand=direction==="output"&&command;
    return {ddr,port,pin,activeLowEvent,validInput,logicCommand,
      motorRunning:logicCommand&&driverReady};
  }
  function pulseCapture(start,width,period=5){
    if(!isInt(start)||!isInt(width)||!isInt(period)||start<0||start>19||width<=0||
      width>12||period<1||period>10)return null;
    const samples=[];
    for(let t=0;t<=20;t+=period)samples.push(t);
    const hit=samples.some(t=>t>=start&&t<start+width);
    return {start,width,period,samples,hit,idealCapture:true,
      explanation:hit?"Vzorek padl do intervalu impulzu.":"Žádný vzorek nepadl do intervalu impulzu."};
  }
  function stableInput(samples,required=3){
    if(!Array.isArray(samples)||!samples.every(v=>v===0||v===1)||!isInt(required)||required<2||required>10)return null;
    let count=0;for(const value of samples)count=value===0?count+1:0;
    return {pressed:count>=required,consecutiveLow:count};
  }
  function station(name){
    if(!["ok","wrong-input","driver-open","no-command"].includes(name))return null;
    const sensorActive=true;
    const readLevel=name==="wrong-input"?1:0;
    const command=name==="no-command"?false:readLevel===0;
    const driverReady=name!=="driver-open";
    return {name,sensorActive,readLevel,command,driverReady,motorRunning:command&&driverReady,
      place:name==="wrong-input"?"mezi skutečným senzorem a přečteným GPIO":
        name==="driver-open"?"mezi logickým povelem a výkonovým driverem":
        name==="no-command"?"v rozhodování/provozním povolení CPU":"bez simulované poruchy"};
  }
  const clockSources=[
   {id:"internal",name:"Interní RC oscilátor",benefit:"jednoduché zapojení, obvykle bez externího rezonátoru",
    limit:"přesnost a teplotní stabilita závisejí na konkrétním čipu a kalibraci"},
   {id:"quartz",name:"Externí krystal / vhodný externí oscilátor",
    benefit:"vhodné při vyšších nárocích na přesnost a dlouhodobou stabilitu",
    limit:"nutné ověřit datasheet, napájení, frekvenci a správné zapojení"},
   {id:"external",name:"Externí hodinový signál",
    benefit:"možnost synchronizovat s dalším systémem",
    limit:"musí odpovídat hodinovému vstupu a povolenému rozsahu konkrétního MCU"}
  ];
  const bySource=id=>clockSources.find(x=>x.id===id)||null;
  window.MER3Lesson13Model={timer,timerCompare,gpio,pulseCapture,stableInput,station,bySource};
  const text=(p,sel,s)=>{const e=p.querySelector(sel);if(e)e.textContent=String(s);};
  const setPressed=(p,sel,chosen)=>p.querySelectorAll(sel).forEach(b=>b.setAttribute("aria-pressed",String(chosen(b))));
  document.querySelectorAll("[data-clock-model]").forEach(panel=>{
   let source="internal";
   function render(){
    const a=bySource(source);
    setPressed(panel,"[data-clock-source]",b=>b.dataset.clockSource===source);
    text(panel,"[data-clock-name]",a.name);
    text(panel,"[data-clock-benefit]",a.benefit);
    text(panel,"[data-clock-limit]",a.limit);
   }
   panel.querySelectorAll("[data-clock-source]").forEach(b=>b.addEventListener("click",()=>{source=b.dataset.clockSource;render();}));render();
  });
  document.querySelectorAll("[data-timer-model]").forEach(panel=>{
    let mhz=16,presc=64,top=249;
    function render(){
     const v=timer(mhz,presc,top);
     setPressed(panel,"[data-timer-mhz]",b=>Number(b.dataset.timerMhz)===mhz);
     setPressed(panel,"[data-timer-presc]",b=>Number(b.dataset.timerPresc)===presc);
     setPressed(panel,"[data-timer-top]",b=>Number(b.dataset.timerTop)===top);
     text(panel,"[data-timer-hz]",v.tickHz.toLocaleString("cs-CZ")+" Hz");
     text(panel,"[data-timer-tick]",v.tickUs.toFixed(2)+" µs");
     text(panel,"[data-timer-ticks]",v.ticks);
     text(panel,"[data-timer-period]",v.periodMs.toFixed(3)+" ms");
     text(panel,"[data-timer-status]",v.ticks+" tiků od 0 do "+top+" včetně. Jde o výukový režim CTC; zápis registrů konkrétního čipu se řídí datasheetem.");
    }
    const binds=[["[data-timer-mhz]",b=>mhz=Number(b.dataset.timerMhz)],
                 ["[data-timer-presc]",b=>presc=Number(b.dataset.timerPresc)],
                 ["[data-timer-top]",b=>top=Number(b.dataset.timerTop)]];
    binds.forEach(([sel,choose])=>panel.querySelectorAll(sel).forEach(b=>b.addEventListener("click",()=>{choose(b);render();})));
    const reset=panel.querySelector("[data-timer-reset]");if(reset)reset.addEventListener("click",()=>{mhz=16;presc=64;top=249;render();});
    render();
  });
  document.querySelectorAll("[data-gpio-model]").forEach(panel=>{
    let direction="input",pressed=false,pullup=true,command=false,driverReady=true;
    function render(){
      const v=gpio(direction,pressed,pullup,command,driverReady);
      setPressed(panel,"[data-gpio-direction]",b=>b.dataset.gpioDirection===direction);
      setPressed(panel,"[data-gpio-pressed]",b=>String(pressed)===b.dataset.gpioPressed);
      setPressed(panel,"[data-gpio-pullup]",b=>String(pullup)===b.dataset.gpioPullup);
      setPressed(panel,"[data-gpio-command]",b=>String(command)===b.dataset.gpioCommand);
      setPressed(panel,"[data-gpio-driver]",b=>String(driverReady)===b.dataset.gpioDriver);
      text(panel,"[data-gpio-ddr]",v.ddr);
      text(panel,"[data-gpio-port]",v.port);
      text(panel,"[data-gpio-pin]",v.pin===null?"neurčité / floating":v.pin);
      text(panel,"[data-gpio-status]",direction==="input"?
        (v.pin===null?"Nepřipojený vstup bez pull-up nemá v tomto modelu určitou logickou úroveň.":v.activeLowEvent?"Tlačítko sepnulo na GND: PIN=0 znamená aktivní vstup.":"Uvolněné tlačítko: pull-up drží PIN=1.") :
        "CPU povel="+Number(v.logicCommand)+", skutečný motor="+Number(v.motorRunning)+
        ". Fyzický pohon nelze připojit přímo ke GPIO; potřebuje driver a ochrany.");
    }
    for(const [sel,set] of [
      ["[data-gpio-direction]",b=>direction=b.dataset.gpioDirection],
      ["[data-gpio-pressed]",b=>pressed=b.dataset.gpioPressed==="true"],
      ["[data-gpio-pullup]",b=>pullup=b.dataset.gpioPullup==="true"],
      ["[data-gpio-command]",b=>command=b.dataset.gpioCommand==="true"],
      ["[data-gpio-driver]",b=>driverReady=b.dataset.gpioDriver==="true"]
    ])panel.querySelectorAll(sel).forEach(b=>b.addEventListener("click",()=>{set(b);render();}));
    const reset=panel.querySelector("[data-gpio-reset]");
    if(reset)reset.addEventListener("click",()=>{direction="input";pressed=false;pullup=true;command=false;driverReady=true;render();});render();
  });
  document.querySelectorAll("[data-pulse-model]").forEach(panel=>{
    let start=1,width=1,period=5;
    function render(){
      const v=pulseCapture(start,width,period);
      setPressed(panel,"[data-pulse-start]",b=>Number(b.dataset.pulseStart)===start);
      setPressed(panel,"[data-pulse-width]",b=>Number(b.dataset.pulseWidth)===width);
      setPressed(panel,"[data-pulse-period]",b=>Number(b.dataset.pulsePeriod)===period);
      text(panel,"[data-pulse-poll]",v.hit?"ZACHYCENO":"MINUTO");
      text(panel,"[data-pulse-capture]","Ideální událostní zachycení: ANO (za předpokladu elektricky platného impulzu)");
      text(panel,"[data-pulse-samples]",v.samples.join(", ")+" ms");
      text(panel,"[data-pulse-status]","Impulz v intervalu ["+start+", "+(start+width)+") ms. "+v.explanation+" Skutečný hardware má minimální šířku impulzu, synchronizaci, filtry a další limity.");
    }
    for(const [sel,set] of [["[data-pulse-start]",b=>start=Number(b.dataset.pulseStart)],
      ["[data-pulse-width]",b=>width=Number(b.dataset.pulseWidth)],
      ["[data-pulse-period]",b=>period=Number(b.dataset.pulsePeriod)]])
      panel.querySelectorAll(sel).forEach(b=>b.addEventListener("click",()=>{set(b);render();}));render();
  });
  document.querySelectorAll("[data-station-model]").forEach(panel=>{
    let scenario="ok";
    function render(){
      const v=station(scenario);
      setPressed(panel,"[data-station-case]",b=>b.dataset.stationCase===scenario);
      text(panel,"[data-station-input]",v.readLevel);
      text(panel,"[data-station-command]",Number(v.command));
      text(panel,"[data-station-physical]",Number(v.motorRunning));
      text(panel,"[data-station-place]",v.place);
      text(panel,"[data-station-status]","Čidlo fyzicky detekuje kus. CPU zná jen přečtenou úroveň PIN. Logický povel a skutečný pohyb jsou různé stavy; nepovažuj model za bezpečnostní zapojení.");
    }
    panel.querySelectorAll("[data-station-case]").forEach(b=>b.addEventListener("click",()=>{scenario=b.dataset.stationCase;render();}));render();
  });
})();