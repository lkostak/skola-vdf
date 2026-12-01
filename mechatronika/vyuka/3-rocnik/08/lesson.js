"use strict";
/* Téma 08: názorné binární modely hradel a jednoduchých kombinačních obvodů.
   Čistá logika je oddělena od DOM, aby šla spolehlivě ověřovat automatickými testy. */
(function(){
  const bit=x=>x===1||x===true?1:x===0||x===false?0:null;
  function gate(type,a,b=0){
    a=bit(a);b=bit(b);
    if(a===null||b===null)return null;
    switch(type){
      case "AND":return a&b;
      case "OR":return a|b;
      case "NOT":return 1-a;
      case "NAND":return 1-(a&b);
      case "NOR":return 1-(a|b);
      case "XOR":return a^b;
      case "XNOR":return 1-(a^b);
      default:return null;
    }
  }
  function truth(type){
    if(!["AND","OR","NOT","NAND","NOR","XOR","XNOR"].includes(type))return null;
    const cases=type==="NOT"?[[0,0],[1,0]]:[[0,0],[0,1],[1,0],[1,1]];
    return cases.map(([a,b])=>({a,b,y:gate(type,a,b)}));
  }
  function circuit(a,b,c,variant){
    const inputs=[a,b,c].map(bit);
    if(inputs.some(x=>x===null))return null;
    const [A,B,C]=inputs;
    if(variant==="left")return gate("OR",gate("AND",A,B),C);
    if(variant==="right")return gate("AND",A,gate("OR",B,C));
    return null;
  }
  function station(enabled,automatic,present,manual){
    const values=[enabled,automatic,present,manual].map(bit);
    if(values.some(x=>x===null))return null;
    const [E,A,P,M]=values;
    return gate("AND",E,gate("OR",gate("AND",A,P),M));
  }
  function mismatch(a,b){return gate("XOR",a,b);}
  function diagnose(E,A,P,M,mode="correct"){
    const values=[E,A,P,M].map(bit);
    if(values.some(x=>x===null)||!["correct","wrong-bracket","stuck-sensor"].includes(mode))return null;
    const [e,a,p,m]=values;
    const readP=mode==="stuck-sensor"?1:p;
    const expected=station(e,a,p,m);
    const output=mode==="wrong-bracket"
      ?gate("OR",gate("AND",gate("AND",e,a),p),m)
      :station(e,a,readP,m);
    return {readP,expected,output,diff:expected!==output,mode};
  }
  window.MER3Lesson08Model={bit,gate,truth,circuit,station,mismatch,diagnose};

  const setText=(root,sel,value)=>{const n=root.querySelector(sel);if(n)n.textContent=String(value);};
  const paint=(btn,on,label)=>{
    btn.setAttribute("aria-pressed",String(on===1));
    btn.dataset.on=String(on===1);
    btn.textContent=label+": "+on+(on?" · ZAPNUTO":" · VYPNUTO");
  };
  const makeTable=(target,operator,focusA,focusB)=>{
    if(!target)return;
    target.replaceChildren();
    const rows=truth(operator);
    const table=document.createElement("table");
    table.className="resource-table mer-gate-table";
    const head=document.createElement("thead"),tr=document.createElement("tr");
    (operator==="NOT"?["A","NOT A"]:["A","B","Y"]).forEach(label=>{
      const th=document.createElement("th");th.textContent=label;th.scope="col";tr.appendChild(th);
    });head.appendChild(tr);table.appendChild(head);
    const body=document.createElement("tbody");
    rows.forEach(row=>{
      const line=document.createElement("tr");
      if(row.a===focusA&&(operator==="NOT"||row.b===focusB)){
        line.className="is-current";line.setAttribute("aria-current","true");
      }
      (operator==="NOT"?[row.a,row.y]:[row.a,row.b,row.y]).forEach(num=>{
        const td=document.createElement("td");td.textContent=String(num);line.appendChild(td);
      });
      body.appendChild(line);
    });table.appendChild(body);target.appendChild(table);
  };
  const labels={
    AND:"AND: výstup 1 jen tehdy, když současně platí A i B.",
    OR:"OR: výstup 1, jestliže je aktivní alespoň jeden vstup.",
    NOT:"NOT A: výstup je opačná hodnota k A; vstup B se nepoužívá.",
    NAND:"NAND: negovaný AND, tedy 0 pouze pro A = 1 a B = 1.",
    NOR:"NOR: negovaný OR, tedy 1 pouze pro A = 0 a B = 0.",
    XOR:"XOR: výstup 1 právě když se vstupy liší.",
    XNOR:"XNOR: výstup 1 právě když se vstupy shodují."
  };
  document.querySelectorAll("[data-gate-model]").forEach(panel=>{
    let a=1,b=0,type="AND";
    const ba=panel.querySelector("[data-input-a]"),bb=panel.querySelector("[data-input-b]");
    const buttons=[...panel.querySelectorAll("[data-gate]")];
    function render(){
      const y=gate(type,a,b);
      paint(ba,a,"Vstup A");paint(bb,b,"Vstup B");
      bb.disabled=(type==="NOT");
      bb.setAttribute("aria-disabled",String(type==="NOT"));
      buttons.forEach(btn=>btn.setAttribute("aria-pressed",String(btn.dataset.gate===type)));
      setText(panel,"[data-gate-result]",y);
      setText(panel,"[data-gate-explain]",labels[type]);
      setText(panel,"[data-gate-state]",type+"("+a+(type==="NOT"?"":", "+b)+") = "+y);
      makeTable(panel.querySelector("[data-truth-table]"),type,a,b);
      const output=panel.querySelector("[data-gate-lamp]");
      if(output)output.dataset.on=String(y===1);
    }
    ba.addEventListener("click",()=>{a=1-a;render();});
    bb.addEventListener("click",()=>{b=1-b;render();});
    buttons.forEach(btn=>btn.addEventListener("click",()=>{type=btn.dataset.gate;render();}));
    panel.querySelector("[data-gate-reset]").addEventListener("click",()=>{a=1;b=0;type="AND";render();});
    render();
  });
  document.querySelectorAll("[data-circuit-model]").forEach(panel=>{
    let a=0,b=1,c=1;
    const buttons=[["a","A"],["b","B"],["c","C"]].map(([key,label])=>[panel.querySelector("[data-circuit-"+key+"]"),key,label]);
    function render(){
      buttons.forEach(([btn,key,label])=>paint(btn,key==="a"?a:key==="b"?b:c,label));
      const l=circuit(a,b,c,"left"),r=circuit(a,b,c,"right");
      setText(panel,"[data-left-result]",l);
      setText(panel,"[data-right-result]",r);
      setText(panel,"[data-circuit-status]",l===r
        ?"V tomto stavu oba obvody dávají stejný výstup. To však nestačí k tvrzení, že jsou ekvivalentní."
        :"Rozdílné výstupy: tento řádek stačí jako protipříklad ekvivalence.");
      const row=panel.querySelector("[data-circuit-state]");
      if(row)row.textContent=a+" "+b+" "+c+" | "+l+" "+r;
    }
    buttons.forEach(([btn,key])=>btn.addEventListener("click",()=>{if(key==="a")a=1-a;if(key==="b")b=1-b;if(key==="c")c=1-c;render();}));
    panel.querySelector("[data-circuit-reset]").addEventListener("click",()=>{a=0;b=1;c=1;render();});
    render();
  });
  document.querySelectorAll("[data-station-model]").forEach(panel=>{
    let E=1,A=1,P=0,M=0;
    const buttons=[
      [panel.querySelector("[data-enabled]"),"E","Provozní povolení"],
      [panel.querySelector("[data-automatic]"),"A","Automatický režim"],
      [panel.querySelector("[data-present]"),"P","Díl přítomen"],
      [panel.querySelector("[data-manual]"),"M","Ruční požadavek"]];
    function render(){
      buttons.forEach(([btn,key,label])=>paint(btn,key==="E"?E:key==="A"?A:key==="P"?P:M,label));
      const branch=gate("AND",A,P),request=gate("OR",branch,M),y=station(E,A,P,M);
      setText(panel,"[data-auto-branch]",branch);
      setText(panel,"[data-request]",request);
      setText(panel,"[data-station-result]",y);
      setText(panel,"[data-station-word]",y?"POVEL K PŘEDÁNÍ":"ZŮSTAT V KLIDU");
      setText(panel,"[data-station-explain]",y?
        "Provozní povolení platí a existuje požadavek z automatiky nebo ruční obsluhy. Skutečný pohyb se ověřuje samostatně.":
        (!E?"Chybí společné provozní povolení E, výstup je 0 bez ohledu na požadavky.":
        "Provozní povolení platí, ale není aktivní ani automatická větev A ∧ P, ani ruční požadavek M."));
    }
    buttons.forEach(([btn,key])=>btn.addEventListener("click",()=>{
      if(key==="E")E=1-E;if(key==="A")A=1-A;if(key==="P")P=1-P;if(key==="M")M=1-M;render();
    }));
    panel.querySelector("[data-station-reset]").addEventListener("click",()=>{E=1;A=1;P=0;M=0;render();});
    render();
  });
  document.querySelectorAll("[data-mismatch-model]").forEach(panel=>{
    let a=1,b=1;
    const ba=panel.querySelector("[data-sensor-a]"),bb=panel.querySelector("[data-sensor-b]");
    function render(){
      paint(ba,a,"Snímač A");paint(bb,b,"Snímač B");
      const x=mismatch(a,b);
      setText(panel,"[data-mismatch-result]",x);
      setText(panel,"[data-match-result]",gate("XNOR",a,b));
      setText(panel,"[data-mismatch-explain]",x?"Snímače se neshodují. Je to důvod k diagnostice, nikoli určení vadného senzoru.":"Snímače se shodují. Shoda sama ještě nedokazuje jejich správnost.");
    }
    ba.addEventListener("click",()=>{a=1-a;render();});
    bb.addEventListener("click",()=>{b=1-b;render();});
    panel.querySelector("[data-mismatch-reset]").addEventListener("click",()=>{a=1;b=1;render();});
    render();
  });
  document.querySelectorAll("[data-fault-model]").forEach(panel=>{
    let E=0,A=1,P=0,M=1,mode="correct";
    const inputs=[["e","E","Provozní povolení"],["a","A","Automatický režim"],
      ["p","P","Díl fyzicky přítomen"],["m","M","Ruční požadavek"]];
    const controls=inputs.map(([key,label])=>[panel.querySelector("[data-fault-"+key+"]"),key,label]);
    function render(){
      const result=diagnose(E,A,P,M,mode);
      controls.forEach(([btn,key,label])=>paint(btn,key==="e"?E:key==="a"?A:key==="p"?P:M,label));
      panel.querySelectorAll("[data-fault-mode]").forEach(btn=>btn.setAttribute("aria-pressed",String(btn.dataset.faultMode===mode)));
      setText(panel,"[data-fault-input]",result.readP);
      setText(panel,"[data-fault-expected]",result.expected);
      setText(panel,"[data-fault-output]",result.output);
      const explain=mode==="correct"?"Funkce odpovídá zadání. Kontrola všech kombinací je přesto potřebná."
        :mode==="wrong-bracket"?"Chybná závorka umožní, aby ruční požadavek M mohl obejít společné E. Srovnej případ E=0,M=1."
        :"Snímač dílu je zaseknutý na 1. Program může být bez chyby, ale počítá s nepravdivým P.";
      setText(panel,"[data-fault-explain]",explain);
      setText(panel,"[data-fault-diff]",result.diff?
        "POZOR: výstup se liší od požadovaného chování! Tento stav závadu odhalil.":
        "Pro tento stav je výstup stejný jako správný návrh. To samo neprokazuje, že je zapojení bez závady.");
    }
    controls.forEach(([btn,key])=>btn.addEventListener("click",()=>{
      if(key==="e")E=1-E;if(key==="a")A=1-A;if(key==="p")P=1-P;if(key==="m")M=1-M;render();
    }));
    panel.querySelectorAll("[data-fault-mode]").forEach(btn=>btn.addEventListener("click",()=>{mode=btn.dataset.faultMode;render();}));
    panel.querySelector("[data-fault-reset]").addEventListener("click",()=>{E=0;A=1;P=0;M=1;mode="correct";render();});
    render();
  });
  document.querySelectorAll("[data-prediction-check]").forEach(panel=>{
    const button=panel.querySelector("[data-prediction-evaluate]"),
      input=panel.querySelector("[data-prediction-input]"),
      status=panel.querySelector("[data-prediction-output]");
    if(!button||!input||!status)return;
    button.addEventListener("click",()=>{
      const answer=input.value.trim().replace(/\s+/g,"");
      if(!/^[01]$/.test(answer)){status.textContent="Napiš jedinou hodnotu: 0 nebo 1.";return;}
      if(answer===panel.dataset.expected){
        status.textContent=panel.dataset.success||"Správně! Nyní si výsledek ověř na modelu.";
      }else{
        status.textContent="Zatím ne. Nakresli mezivýsledky za každým hradlem a zkus opravu. Řešení zatím nezobrazujeme.";
      }
    });
  });
  document.querySelectorAll("[data-quiz]").forEach(form=>{
    const fields=[...form.querySelectorAll("[data-answer]")],score=form.querySelector("[data-score]");
    form.addEventListener("submit",event=>{
      event.preventDefault();let correct=0;
      fields.forEach((field,i)=>{
        const selection=field.querySelector("input:checked"),
          info=field.querySelector("[data-feedback]");
        if(!info.dataset.explanation)info.dataset.explanation=info.textContent;
        const ok=Boolean(selection&&selection.value===field.dataset.answer);
        if(ok)correct++;
        info.hidden=false;
        info.textContent=(i+1)+". "+(!selection?"Bez odpovědi. ":ok?"Správně. ":"Chybně. ")+info.dataset.explanation;
      });
      if(score)score.textContent="Výsledek: "+correct+" z "+fields.length+".";
    });
    form.addEventListener("reset",()=>{
      if(score)score.textContent="";
      fields.forEach(field=>{const info=field.querySelector("[data-feedback]");if(info)info.hidden=true;});
    });
  });
})();
