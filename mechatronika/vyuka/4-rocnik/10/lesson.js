"use strict";
/* Téma 10, 4. ročník: LAD / FBD / MNEMO. Ideální booleovská PLC logika a ruční simulace jednoho cyklu.
   MNEMO = didaktická instrukční reprezentace, NE přenosný spustitelný program PLC. */
(function(){
  const bit=x=>x===1||x===true?1:x===0||x===false?0:null;
  const valid=x=>x&&["e","a","m","f"].every(k=>bit(x[k])!==null);
  const normalize=x=>({e:bit(x.e),a:bit(x.a),m:bit(x.m),f:bit(x.f)});
  function evaluate(x){
    if(!valid(x))return null;
    const z=normalize(x),request=z.a|z.m,ready=z.e&request,noFault=1-z.f;
    return {request,ready,noFault,y:ready&noFault};
  }
  function lad(x){
    if(!valid(x))return null;const z=normalize(x);
    return Number(Boolean(z.e&&((z.a)||(z.m))&&!z.f));
  }
  function fbd(x){
    if(!valid(x))return null;const z=normalize(x);
    const orBlock=z.a|z.m,notBlock=1-z.f;
    return orBlock&notBlock&z.e;
  }
  const instructions=[["LD","A"],["OR","M"],["AND","E"],["ANDN","F"],["ST","Y"]];
  function mnemo(x){
    if(!valid(x))return null;
    const z=normalize(x),regs={A:z.a,M:z.m,E:z.e,F:z.f},trace=[];
    let acc=null,y=null;
    for(const [op,arg] of instructions){
      const value=regs[arg];
      if(op==="LD")acc=value;
      else if(op==="OR")acc=acc|value;
      else if(op==="AND")acc=acc&value;
      else if(op==="ANDN")acc=acc&(1-value);
      else if(op==="ST")y=acc;
      trace.push({op,arg,acc,stored:y});
    }
    return {y,trace};
  }
  function faulty(x,kind){
    if(!valid(x))return null;
    const z=normalize(x);
    if(kind==="no-negation")return z.e&(z.a|z.m)&z.f;
    if(kind==="series-branches")return z.e&z.a&z.m&(1-z.f);
    if(kind==="missing-enable")return (z.a|z.m)&(1-z.f);
    if(kind==="missing-manual")return z.e&z.a&(1-z.f);
    return null;
  }
  function truth(){
    const out=[];
    for(const e of [0,1])for(const a of [0,1])for(const m of [0,1])for(const f of [0,1]){
      const input={e,a,m,f},expected=evaluate(input).y;
      out.push({...input,expected,lad:lad(input),fbd:fbd(input),mnemo:mnemo(input).y});
    }
    return out;
  }
  function differences(kind){
    if(!["no-negation","series-branches","missing-enable","missing-manual"].includes(kind))return null;
    return truth().map(row=>({...row,actual:faulty(row,kind)})).filter(row=>row.actual!==row.expected);
  }
  function scanNext(q,x,cycle){
    if(bit(q)===null||!valid(x)||typeof cycle!=="boolean")return null;
    return cycle?evaluate(x).y:bit(q);
  }
  window.MER4Lesson10Model={bit,evaluate,lad,fbd,mnemo,faulty,truth,differences,scanNext,instructions};
  if(typeof document==="undefined")return;
  const set=(p,s,value)=>{const el=p.querySelector(s);if(el)el.textContent=String(value);};
  function button(el,name,value){
    if(!el)return;
    el.setAttribute("aria-pressed",String(value===1));
    el.dataset.on=String(value===1);
    el.textContent=name+": "+value;
  }
  function makeTable(p,s,header,rows,current,wrong){
    const target=p.querySelector(s);if(!target)return;
    const table=document.createElement("table");table.className="resource-table mer-truth-table mer-plc-table";
    const thead=document.createElement("thead"),tr=document.createElement("tr");
    for(const h of header){const th=document.createElement("th");th.textContent=h;th.scope="col";tr.appendChild(th);}
    thead.appendChild(tr);table.appendChild(thead);
    const tbody=document.createElement("tbody");
    rows.forEach((row,i)=>{
      const line=document.createElement("tr");if(i===current)line.classList.add("is-current");
      if(wrong&&wrong.has(i))line.classList.add("is-wrong");
      row.forEach(x=>{const td=document.createElement("td");td.textContent=String(x);line.appendChild(td);});
      tbody.appendChild(line);
    });table.appendChild(tbody);target.replaceChildren(table);
  }
  const labels={e:"E · provozní povolení",a:"A · automatický požadavek",m:"M · ruční požadavek",f:"F · hlášená porucha"};
  document.querySelectorAll("[data-plc-model]").forEach(panel=>{
    let x={e:1,a:1,m:0,f:0};
    function render(){
      const r=evaluate(x),mn=mnemo(x);
      for(const k of ["e","a","m","f"])button(panel.querySelector('[data-bit="'+k+'"]'),labels[k],x[k]);
      set(panel,"[data-result-y]",r.y);set(panel,"[data-lad-y]",lad(x));set(panel,"[data-fbd-y]",fbd(x));
      set(panel,"[data-mnemo-y]",mn.y);
      set(panel,"[data-stage-request]",r.request);set(panel,"[data-stage-ready]",r.ready);
      set(panel,"[data-stage-not-f]",r.noFault);
      set(panel,"[data-plc-status]",r.y?
        "Y=1: provozní požadavek je aktivní. Není to potvrzení skutečného pohybu.":
        x.f?"Y=0: porucha F=1 blokuje provozní požadavek.":
        !x.e?"Y=0: provozní povolení E=0.":
        "Y=0: není aktivní automatický ani ruční požadavek.");
      const code=panel.querySelectorAll("[data-mnemo-step]");
      code.forEach((el,i)=>{const step=mn.trace[i];if(step)el.textContent=String(step.acc);});
      const index=8*x.e+4*x.a+2*x.m+x.f;
      makeTable(panel,"[data-truth-table]",["E","A","M","F","Y"],truth().map(t=>[t.e,t.a,t.m,t.f,t.expected]),index);
      panel.querySelectorAll("[data-signal]").forEach(el=>{
        const key=el.dataset.signal;
        const values={E:x.e,A:x.a,M:x.m,F:x.f,NOTF:r.noFault,OR:r.request,Y:r.y};
        el.dataset.on=String(values[key]===1);
      });
    }
    panel.querySelectorAll("[data-bit]").forEach(el=>el.addEventListener("click",()=>{
      const k=el.dataset.bit;x[k]=1-x[k];render();
    }));
    const reset=panel.querySelector("[data-plc-reset]");
    if(reset)reset.addEventListener("click",()=>{x={e:1,a:1,m:0,f:0};render();});
    render();
  });
  document.querySelectorAll("[data-fault-model]").forEach(panel=>{
    const choose=panel.querySelector("[data-fault-variant]");
    function render(){
      const kind=choose.value,list=differences(kind),counter=list.length;
      const all=truth(),bad=new Set(all.map((row,i)=>faulty(row,kind)!==row.expected?i:null).filter(x=>x!==null));
      makeTable(panel,"[data-fault-table]",["E","A","M","F","Správné Y","Chybné Y"],
        all.map(row=>[row.e,row.a,row.m,row.f,row.expected,faulty(row,kind)]),-1,bad);
      set(panel,"[data-fault-count]",counter+" z 16 kombinací");
      set(panel,"[data-fault-first]",list.length?
        "První odhalující vstup: E="+list[0].e+", A="+list[0].a+", M="+list[0].m+", F="+list[0].f+
        ". Správně Y="+list[0].expected+", chybně Y="+list[0].actual+".":
        "Všechny kombinace dávají stejný výstup.");
    }
    choose.addEventListener("change",render);render();
  });
  document.querySelectorAll("[data-design-model]").forEach(panel=>{
    const choose=panel.querySelector("[data-design-variant]");
    const output=panel.querySelector("[data-design-result]");
    panel.querySelector("[data-design-check]").addEventListener("click",()=>{
      const kind=choose.value;
      if(kind==="correct"){output.textContent="Správně: výraz E ∧ (A ∨ M) ∧ ¬F platí ve všech 16 řádcích.";return;}
      const list=differences(kind);
      const first=list[0];
      output.textContent="Tento návrh se liší v "+list.length+" z 16 kombinací. Protipříklad: "+
        "E="+first.e+", A="+first.a+", M="+first.m+", F="+first.f+
        " → požadované Y="+first.expected+", tvoje Y="+first.actual+".";
    });
  });
  document.querySelectorAll("[data-scan-model]").forEach(panel=>{
    let x={e:1,a:0,m:0,f:0},q=0,cycles=0;
    const log=[];
    function render(message){
      for(const k of ["e","a","m","f"])button(panel.querySelector('[data-scan-bit="'+k+'"]'),labels[k],x[k]);
      set(panel,"[data-scan-q]",q);set(panel,"[data-scan-cycles]",cycles);
      set(panel,"[data-scan-next]",evaluate(x).y);
      set(panel,"[data-scan-status]",message);
      makeTable(panel,"[data-scan-history]",["Cyklus","E","A","M","F","Zapsané Y"],
       log.slice(-8).map(r=>[r.cycle,r.e,r.a,r.m,r.f,r.y]));
    }
    panel.querySelectorAll("[data-scan-bit]").forEach(el=>el.addEventListener("click",()=>{
      const k=el.dataset.scanBit;x[k]=1-x[k];
      q=scanNext(q,x,false);
      render("Změnily se vnější vstupy, ale výstupní obraz PLC zatím zůstává na Y="+q+". Spusť cyklus.");
    }));
    panel.querySelector("[data-scan-cycle]").addEventListener("click",()=>{
      q=scanNext(q,x,true);cycles++;log.push({cycle:cycles,...x,y:q});
      render("Cyklus "+cycles+": PLC v modelu načetl vstupy, vyhodnotil funkci a aktualizoval Y="+q+".");
    });
    panel.querySelector("[data-scan-reset]").addEventListener("click",()=>{
      x={e:1,a:0,m:0,f:0};q=0;cycles=0;log.length=0;render("Restart simulace: výstupní obraz Y=0, žádný cyklus neproběhl.");
    });
    render("Změň požadavek A nebo M; bez dalšího cyklu se výstupní obraz PLC nemění.");
  });
  document.querySelectorAll("[data-quiz]").forEach(form=>{
    const items=[...form.querySelectorAll("[data-answer]")],score=form.querySelector("[data-score]");
    form.addEventListener("submit",event=>{
      event.preventDefault();let right=0;
      items.forEach((field,i)=>{
        const selection=field.querySelector("input:checked"),info=field.querySelector("[data-feedback]");
        if(!info)return;
        if(!info.dataset.explanation)info.dataset.explanation=info.textContent;
        const correct=Boolean(selection&&selection.value===field.dataset.answer);
        if(correct)right++;
        info.hidden=false;
        info.textContent=(i+1)+". "+(!selection?"Nezodpovězeno. ":correct?"Správně. ":"Chybně. ")+info.dataset.explanation;
      });
      if(score)score.textContent="Výsledek: "+right+" z "+items.length+".";
    });
    form.addEventListener("reset",()=>{
      if(score)score.textContent="";
      items.forEach(item=>{const info=item.querySelector("[data-feedback]");if(info)info.hidden=true;});
    });
  });
})();
