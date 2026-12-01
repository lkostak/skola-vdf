"use strict";
/* Téma 07: výukové modely bitů, pozičního zápisu a Booleových podmínek.
   Bez ukládání dat nebo síťových požadavků. */
(function () {
  const numeric = (value, min, max) => Number.isInteger(value) && value >= min && value <= max;
  const toBinary = (value, width = 8) =>
    numeric(value, 0, Math.pow(2, width) - 1) && Number.isInteger(width) && width >= 1 && width <= 16
      ? value.toString(2).padStart(width, "0") : null;
  const fromBinary = (bits) =>
    typeof bits === "string" && /^[01]{1,16}$/.test(bits) ? parseInt(bits, 2) : null;
  const weighted = bits => {
    const decimal = fromBinary(bits);
    if (decimal === null) return null;
    return Array.from(bits, (digit, i) => ({bit:Number(digit), weight:2 ** (bits.length - i - 1),
      contribution:Number(digit) * 2 ** (bits.length - i - 1)}));
  };
  const logic = (operator, a, b = false) => {
    const aa=Boolean(a),bb=Boolean(b);
    if(operator === "AND") return aa && bb;
    if(operator === "OR") return aa || bb;
    if(operator === "NOT") return !aa;
    return null;
  };
  const decision = (present, quality, ready) => Boolean(present && quality && ready);
  const masked = (value, mask) => numeric(value, 0, 255) && [1,2,4,8].includes(mask) ? (value & mask)!==0 : null;
  const sensorInput = (physical, stuckOne) => Boolean(physical || stuckOne);
  const flags = value => numeric(value,0,15) ? {
    present: Boolean(value & 8), quality:Boolean(value & 4),
    ready:Boolean(value & 2), alarm:Boolean(value & 1)
  } : null;
  window.MER3Lesson07Model = {toBinary,fromBinary,weighted,logic,decision,flags,masked,sensorInput};

  const setText = (root, selector, text) => {const e=root.querySelector(selector);if(e)e.textContent=String(text);};
  const paintBits = (root, selector, bits) => {
    const target=root.querySelector(selector);if(!target)return;
    target.replaceChildren();
    for(const bit of bits){const item=document.createElement("span");item.className="mer-bit";item.dataset.on=String(bit==="1");item.textContent=bit;target.appendChild(item);}
  };
  const fmt=n=>new Intl.NumberFormat("cs-CZ").format(n);
  // Student dříve sestaví odpověď, než mu interaktivní model prozradí výsledek.
  document.querySelectorAll("[data-prediction-check]").forEach(panel => {
    const input=panel.querySelector("[data-prediction-input]");
    const button=panel.querySelector("[data-prediction-evaluate]");
    const result=panel.querySelector("[data-prediction-output]");
    if(!input || !button || !result) return;
    button.addEventListener("click", () => {
      const expected=panel.dataset.expected;
      const answer=input.value.trim().replace(/\s+/g,"");
      const valid=/^[01]{1,8}$/.test(answer);
      if(!valid){result.textContent="Zadej pouze nuly a jedničky (nejvýše osm bitů).";return;}
      if(fromBinary(answer) === fromBinary(expected)){
        result.textContent="Správně! 27 = 16 + 8 + 2 + 1. Binární zápis je 11011₂. Nyní porovnej se simulátorem.";
      }else{
        result.textContent="Zatím to nesouhlasí. Napiš váhy 16, 8, 4, 2, 1, označ používané pozice a zkus odpověď opravit. Výsledek stále neprozrazujeme.";
      }
    });
  });
  document.querySelectorAll("[data-binary-model]").forEach(panel=>{
    let current=13;
    const valueInput=panel.querySelector("[data-decimal-input]");
    function render() {
      const bits=toBinary(current,8);
      valueInput.value=String(current);
      setText(panel,"[data-decimal-result]",fmt(current));
      setText(panel,"[data-hex-result]",current.toString(16).toUpperCase().padStart(2,"0"));
      setText(panel,"[data-binary-result]",bits);
      paintBits(panel,"[data-bits]",bits);
      const contributions=weighted(bits).filter(x=>x.contribution>0).map(x=>String(x.weight));
      setText(panel,"[data-weights]",contributions.length ? contributions.join(" + ")+" = "+current : "0 = 0");
      setText(panel,"[data-binary-status]","Číslo "+current+" se zapisuje "+bits+"₂; pořadí pozic zprava: 1, 2, 4, 8, …");
    }
    valueInput.addEventListener("input",()=>{
      const v=Number(valueInput.value);
      if(!numeric(v,0,255)){setText(panel,"[data-binary-status]","Zadej celé číslo od 0 do 255.");return;}
      current=v;render();
    });
    panel.querySelectorAll("[data-example]").forEach(btn=>btn.addEventListener("click",()=>{
      current=Number(btn.dataset.example);render();
    }));
    render();
  });
  document.querySelectorAll("[data-bit-switches]").forEach(panel=>{
    let value=5;
    const buttons=[...panel.querySelectorAll("[data-bit-index]")];
    function render(){
      const bits=toBinary(value,4);
      buttons.forEach(btn=>{
        const weight=Number(btn.dataset.bitIndex);
        const on=Boolean(value & weight);
        btn.setAttribute("aria-pressed",String(on));
        btn.dataset.on=String(on);
        btn.querySelector("strong").textContent=on?"1":"0";
      });
      setText(panel,"[data-switch-decimal]",value);
      setText(panel,"[data-switch-binary]",bits);
      setText(panel,"[data-switch-meaning]","Číselný význam: "+weighted(bits).filter(x=>x.contribution>0).map(x=>x.weight).join(" + ").replace(/^$/,"0")+" = "+value+".");
      paintBits(panel,"[data-switch-bits]",bits);
      const meanings=flags(value);
      setText(panel,"[data-switch-flags]",[
        ["Snímač dílu",meanings.present],["Kvalita OK",meanings.quality],
        ["Stanice připravena",meanings.ready],["Porucha",meanings.alarm]
      ].map(([label,on])=>label+": "+(on?"1":"0")).join(" | "));
    }
    buttons.forEach(btn=>btn.addEventListener("click",()=>{value^=Number(btn.dataset.bitIndex);render();}));
    panel.querySelector("[data-switch-reset]").addEventListener("click",()=>{value=5;render();});
    render();
  });
  document.querySelectorAll("[data-logic-model]").forEach(panel=>{
    let a=true,b=false,operator="AND";
    const toggleA=panel.querySelector("[data-logic-a]"),toggleB=panel.querySelector("[data-logic-b]");
    const choose=panel.querySelectorAll("[data-operator]");
    function render(){
      const out=logic(operator,a,b);
      for(const [button,val,name] of [[toggleA,a,"A"],[toggleB,b,"B"]]){
        button.setAttribute("aria-pressed",String(val));
        button.textContent=name+" = "+Number(val)+(val?" · aktivní":" · neaktivní");
      }
      choose.forEach(btn=>btn.setAttribute("aria-pressed",String(btn.dataset.operator===operator)));
      setText(panel,"[data-logic-output]",Number(out));
      setText(panel,"[data-logic-explain]",operator==="AND"
        ?"AND: výsledek je 1, pouze když současně platí A i B."
        :operator==="OR"?"OR: výsledek je 1, když platí alespoň jeden vstup."
        :"NOT A: výsledek je opačná logická hodnota k A; vstup B se nepoužívá.");
      const row=panel.querySelector("[data-active-row]");
      if(row)row.textContent=operator+"("+Number(a)+","+(operator==="NOT"?"–":Number(b))+") = "+Number(out);
    }
    toggleA.addEventListener("click",()=>{a=!a;render();});
    toggleB.addEventListener("click",()=>{b=!b;render();});
    choose.forEach(btn=>btn.addEventListener("click",()=>{operator=btn.dataset.operator;render();}));
    panel.querySelector("[data-logic-reset]").addEventListener("click",()=>{a=true;b=false;operator="AND";render();});
    render();
  });
  document.querySelectorAll("[data-station-model]").forEach(panel=>{
    let present=true,quality=true,ready=false;
    const entries=[["present","Díl přítomen"],["quality","Kvalita OK"],["ready","Další stanice připravena"]];
    function render(){
      for(const [name,label] of entries){
        const button=panel.querySelector('[data-station-'+name+']');
        const val=name==="present"?present:name==="quality"?quality:ready;
        button.textContent=label+": "+Number(val);
        button.setAttribute("aria-pressed",String(val));
      }
      const result=decision(present,quality,ready);
      setText(panel,"[data-station-output]",result?"PŘEDAT DÍL":"NEPŘEDÁVAT");
      setText(panel,"[data-station-formula]",Number(present)+" ∧ "+Number(quality)+" ∧ "+Number(ready)+" = "+Number(result));
      setText(panel,"[data-station-explain]",result
        ?"Všechny tři podmínky platí. Logický výstup POVEL = 1. Skutečný pohyb by se ověřoval zvlášť."
        : "Alespoň jedna nutná podmínka chybí. Logický výstup POVEL = 0.");
    }
    panel.querySelector("[data-station-present]").addEventListener("click",()=>{present=!present;render();});
    panel.querySelector("[data-station-quality]").addEventListener("click",()=>{quality=!quality;render();});
    panel.querySelector("[data-station-ready]").addEventListener("click",()=>{ready=!ready;render();});
    panel.querySelector("[data-station-reset]").addEventListener("click",()=>{present=true;quality=true;ready=false;render();});
    render();
  });

  document.querySelectorAll("[data-mask-model]").forEach(panel=>{
    let value=10,mask=8;
    const input=panel.querySelector("[data-register-input]");
    function render(){
      const bits=toBinary(value,8);
      input.value=String(value);
      paintBits(panel,"[data-register-bits]",bits);
      setText(panel,"[data-register-binary]",bits);
      const flag=masked(value,mask);
      const position={8:3,4:2,2:1,1:0}[mask];
      setText(panel,"[data-mask-result]","Bit "+position+" = "+Number(flag));
      setText(panel,"[data-mask-formula]",value+" AND "+mask+" = "+(value & mask)+
        (flag?" (nenulové → bit je 1)":" (nula → bit je 0)"));
      panel.querySelectorAll("[data-mask]").forEach(button=>button.setAttribute("aria-pressed",String(Number(button.dataset.mask)===mask)));
    }
    input.addEventListener("input",()=>{
      const next=Number(input.value);
      if(!numeric(next,0,255)){setText(panel,"[data-mask-result]","Zadej celé číslo 0–255.");return;}
      value=next;render();
    });
    panel.querySelectorAll("[data-mask]").forEach(button=>button.addEventListener("click",()=>{mask=Number(button.dataset.mask);render();}));
    panel.querySelector("[data-mask-reset]").addEventListener("click",()=>{value=10;mask=8;render();});
    render();
  });
  document.querySelectorAll("[data-sensor-fault-model]").forEach(panel=>{
    let physical=true,stuck=false;
    const btnPart=panel.querySelector("[data-physical-part]"),btnStuck=panel.querySelector("[data-fault-stuck]");
    function render(){
      const measured=sensorInput(physical,stuck);
      const command=decision(measured,true,true);
      btnPart.setAttribute("aria-pressed",String(physical));
      btnStuck.setAttribute("aria-pressed",String(stuck));
      btnPart.textContent="Skutečný díl: "+(physical?"ANO":"NE");
      btnStuck.textContent="Porucha snímače: "+(stuck?"ZASEKNUTÝ V 1":"NE");
      setText(panel,"[data-physical-result]",physical?"ANO":"NE");
      setText(panel,"[data-sensed-result]",Number(measured));
      setText(panel,"[data-command-result]",Number(command));
      setText(panel,"[data-fault-explain]",measured!==physical
       ?"Rozpor: PLC dostává bit 1, ačkoli díl chybí. Booleova podmínka je vyhodnocena správně z nesprávného vstupu."
       :"Bit snímače odpovídá fyzické přítomnosti dílu. Povel závisí na pravdivých vstupních údajích.");
    }
    btnPart.addEventListener("click",()=>{physical=!physical;render();});
    btnStuck.addEventListener("click",()=>{stuck=!stuck;render();});
    panel.querySelector("[data-fault-reset]").addEventListener("click",()=>{physical=true;stuck=false;render();});
    render();
  });
  document.querySelectorAll("[data-quiz]").forEach(form=>{
    const questions=[...form.querySelectorAll("[data-answer]")],score=form.querySelector("[data-score]");
    form.addEventListener("submit",event=>{
      event.preventDefault();let correct=0;
      questions.forEach((question,i)=>{
        const selected=question.querySelector("input:checked"),feedback=question.querySelector("[data-feedback]");
        if(!feedback.dataset.explanation)feedback.dataset.explanation=feedback.textContent;
        const ok=selected&&selected.value===question.dataset.answer;
        feedback.hidden=false;
        feedback.textContent=(i+1)+". "+(!selected?"Bez odpovědi. ":ok?"Správně. ":"Chybně. ")+feedback.dataset.explanation;
        correct+=Number(Boolean(ok));
      });
      if(score)score.textContent="Výsledek: "+correct+" z "+questions.length+".";
    });
    form.addEventListener("reset",()=>{
      if(score)score.textContent="";
      questions.forEach(q=>q.querySelector("[data-feedback]").hidden=true);
    });
  });
})();
