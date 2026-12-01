"use strict";
/* 4. ročník: obsah 32 témat je v HTML i bez JavaScriptu; skript pouze filtruje kartu a oblast. */
(function(){
  const root=document.getElementById("course-groups");
  const input=document.querySelector("[data-course-search]");
  const empty=document.getElementById("no-course-results");
  const count=document.getElementById("plan-count");
  if(!root||!input)return;

  const normalize=value=>String(value).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("cs").trim();
  const areas=Array.from(root.querySelectorAll("[data-course-group]")).map(section=>({
    section,heading:normalize(section.querySelector("h2")?.textContent||""),
    cards:Array.from(section.querySelectorAll("[data-card]")).map(card=>({card,search:normalize(card.dataset.search||card.textContent)}))
  }));
  function filter(){
    const query=normalize(input.value);
    let total=0;
    for(const group of areas){
      const inGroup=!query||group.heading.includes(query);
      let visible=0;
      for(const row of group.cards){
        const show=inGroup||row.search.includes(query);
        row.card.hidden=!show;
        if(show)visible++;
      }
      group.section.hidden=visible===0;
      total+=visible;
    }
    if(empty)empty.hidden=total>0;
    if(count)count.textContent="Zobrazeno "+total+" "+(total===1?"téma":total>=2&&total<=4?"témata":"témat")+".";
  }
  input.addEventListener("input",filter);
  filter();
})();
