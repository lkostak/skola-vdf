"use strict";
(function(){
  document.querySelectorAll("[data-preset-system]").forEach(button=>button.addEventListener("click",()=>{
    const target=document.querySelector('[data-system="'+button.dataset.presetSystem+'"]');
    if(target)target.click();
  }));
  const cases={"on-risk":["on","risk"],"off-risk":["off","risk"],"on-normal":["on","normal"],"off-normal":["off","normal"]};
  document.querySelectorAll("[data-preset-abs]").forEach(button=>button.addEventListener("click",()=>{
    const pair=cases[button.dataset.presetAbs];if(!pair)return;
    const abs=document.querySelector('[data-abs="'+pair[0]+'"]'),wheel=document.querySelector('[data-wheel="'+pair[1]+'"]');
    if(abs)abs.click();if(wheel)wheel.click();
  }));
})();