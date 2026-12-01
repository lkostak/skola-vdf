"use strict";
/* Neznámkovaný samokontrolní test: nic neukládá, nic neodesílá. */
(function(){
  const form=document.getElementById("final-test");
  const button=document.getElementById("evaluate-test");
  const score=document.getElementById("final-score");
  if(!form||!button||!score)return;
  const items=Array.from(form.querySelectorAll("fieldset[data-correct]"));
  button.addEventListener("click",()=>{
    let correct=0,unanswered=0;
    for(const item of items){
      const chosen=item.querySelector('input[type="radio"]:checked');
      const feedback=item.querySelector(".feedback");
      if(!feedback)continue;
      if(!chosen){
        unanswered++;
        feedback.textContent="Zatím bez odpovědi. "+item.dataset.explanation;
      }else if(chosen.value===item.dataset.correct){
        correct++;
        feedback.textContent="Správně. "+item.dataset.explanation;
      }else{
        feedback.textContent="Zkus si to vysvětlit ještě jednou. "+item.dataset.explanation;
      }
      feedback.hidden=false;
    }
    score.hidden=false;
    score.textContent="Správně "+correct+" ze "+items.length+" otázek."+
      (unanswered?" Nezodpovězeno: "+unanswered+".":"")+
      " Otevřené úlohy 8 a 9 posuď samostatně podle kontrolních bodů.";
  });
  form.addEventListener("reset",()=>{
    for(const item of items){
      const feedback=item.querySelector(".feedback");
      if(feedback){feedback.hidden=true;feedback.textContent="";}
    }
    score.hidden=true;
    score.textContent="";
  });
})();
