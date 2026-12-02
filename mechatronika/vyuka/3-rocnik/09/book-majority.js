'use strict';
(function(){
  function majority(a,b,c){return (Number(a)+Number(b)+Number(c))>=2?1:0;}
  function exactlyTwo(a,b,c){return (Number(a)+Number(b)+Number(c))===2?1:0;}
  function truthTable(){
    const out=[];for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let c=0;c<2;c++)out.push({a,b,c,majority:majority(a,b,c),exactlyTwo:exactlyTwo(a,b,c)});
    return out;
  }
  window.MER3BookMajorityModel={majority,exactlyTwo,truthTable};
  document.querySelectorAll('[data-book-majority]').forEach(panel=>{
    const a=panel.querySelector('[data-a]'),b=panel.querySelector('[data-b]'),c=panel.querySelector('[data-c]'),result=panel.querySelector('[data-result]'),reset=panel.querySelector('[data-reset]');
    if(!a||!b||!c||!result||!reset)return;
    const render=()=>{
      const av=Number(a.value),bv=Number(b.value),cv=Number(c.value),y=majority(av,bv,cv),exact=exactlyTwo(av,bv,cv);
      result.textContent='ABC='+av+bv+cv+' · alespoň dva: Y='+y+' · právě dva: Z='+exact+'.';
    };
    [a,b,c].forEach(input=>input.addEventListener('change',render));
    reset.addEventListener('click',()=>{a.value='0';b.value='0';c.value='0';render();});
    render();
  });
})();
