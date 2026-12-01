"use strict";
(function () {
  // Čistá stavová funkce: krátký START lze udržet pomocným kontaktem K.
  function nextCoilState(current, start, stopOk, permit) {
    return Boolean(stopOk && permit && (start || current));
  }
  function evaluate(current, permit, fault) {
    // „command“ představuje požadavek řízení; „coil“ skutečné přitažení cívky.
    // Samostatná porucha cívky je didaktický diagnostický model, ne simulátor zapojení.
    const command = Boolean(current && permit);
    const coil = command && fault !== "coil";
    const contact = coil && fault !== "contact";
    const supply = fault !== "supply";
    const motion = contact && supply && fault !== "jam";
    const sensor = motion && fault !== "sensor";
    return {permit, command, coil, contact, supply, motion, sensor};
  }
  // Dostupné také pro jednoduché konzolové testy výuky.
  window.MER3Lesson06Model = {nextCoilState, evaluate};
  document.querySelectorAll("[data-control-model]").forEach(panel => {
    let coil = false, permit = true, fault = "none", heldStart = false, lastAction = "výchozí stav";
    const state = panel.querySelector("[data-state]");
    const explanation = panel.querySelector("[data-explain]");
    const last = panel.querySelector("[data-action-log]");
    const faultNames = {none:"bez závady",coil:"cívka / ovládání cívky nefunguje",contact:"pracovní kontakt nespíná",supply:"výpadek napájení motoru",jam:"zablokovaný pohon",sensor:"porucha snímače"};
    function render() {
      const result = evaluate(coil, permit, fault);
      const text = {
        permit:result.permit ? "ANO" : "NE",
        command:result.command ? "1" : "0",
        coil:result.coil ? "1" : "0",
        contact:result.contact ? "SEPNUT" : "OTEVŘEN",
        supply:result.supply ? "ANO" : "NE",
        motion:result.motion ? "ANO" : "NE",
        sensor:result.sensor ? "1" : "0"
      };
      for (const [key, value] of Object.entries(text)) {
        const part = panel.querySelector('[data-stage="' + key + '"]');
        if (part) {
          part.dataset.active = String(Boolean(result[key]));
          part.querySelector("[data-stage-value]").textContent = value;
        }
      }
      state.textContent = result.motion ? "Motor se otáčí." : result.command && !result.coil ? "Povel Q = 1, ale cívka nepřitáhla." : result.coil ? "Cívka K je zapnutá, motor se neotáčí." : "Motor stojí. Cívka K je vypnutá.";
      const basic = !result.permit ? "Bez vnějšího povolení se cívka neudrží. Obnovení povolení samo motor nespustí." :
        !result.coil ? "START krátce přivede proud do cívky. Po vypnutí je její pomocný kontakt rozpojen." :
        result.motion ? "Cívka sepne pracovní kontakt, motor má napájení a pohyb potvrzuje snímač." :
        "Povel k cívce trvá, ale další stupeň řetězce nesplnil podmínky pohybu.";
      explanation.textContent = panel.dataset.mode === "diagnostic" && fault !== "none"
        ? "Modelová závada: " + faultNames[fault] + ". Vysvětli, který údaj ji prozradí a jak bys ji nezávisle ověřil." +
          (fault === "coil" ? " Pozor: zde oddělujeme povel PLC a odezvu cívky; v čistě kontaktním samodržení by bez přitažené cívky pomocný kontakt neudržel stav." : "")
        : basic + (heldStart ? " START je trvale držený: po obnově povolení nebo puštění STOP se může znovu rozběhnout." : "");
      last.textContent = "Poslední krok: " + lastAction + ".";
      const pbtn = panel.querySelector("[data-permit]");
      pbtn.setAttribute("aria-pressed", String(permit));
      pbtn.textContent = "Povolení: " + (permit ? "ZAPNUTO" : "VYPNUTO");
      const hbtn = panel.querySelector("[data-start-hold]");
      if (hbtn) {
        hbtn.setAttribute("aria-pressed", String(heldStart));
        hbtn.textContent = "Držet START: " + (heldStart ? "ANO" : "NE");
      }
      panel.querySelectorAll("[data-fault]").forEach(btn => btn.setAttribute("aria-pressed", String(btn.dataset.fault === fault)));
    }
    panel.querySelector("[data-start]").addEventListener("click", () => {
      coil = nextCoilState(coil, true, true, permit);
      lastAction = permit ? "START stisknut a uvolněn" : "START bez povolení – žádné sepnutí";
      render();
    });
    panel.querySelector("[data-stop]").addEventListener("click", () => {
      coil = nextCoilState(coil, false, false, permit);
      // Po uvolnění provozního STOP může držený START ihned znovu spustit.
      if (heldStart) coil = nextCoilState(coil, true, true, permit);
      lastAction = heldStart ? "STOP stisknut a puštěn; držený START může znovu spustit!" :
        "STOP stisknut a uvolněn – samodržení přerušeno";
      render();
    });
    const hbtn = panel.querySelector("[data-start-hold]");
    if (hbtn) hbtn.addEventListener("click", () => {
      heldStart = !heldStart;
      coil = nextCoilState(coil, heldStart, true, permit);
      lastAction = heldStart ? "START trvale držený" : "START uvolněn";
      render();
    });
    panel.querySelector("[data-permit]").addEventListener("click", () => {
      permit = !permit;
      coil = nextCoilState(coil, heldStart, true, permit);
      lastAction = !permit ? "vnější povolení odebráno; K odpadla" :
        heldStart ? "povolení obnoveno při drženém START – nový rozběh!" :
        "vnější povolení obnoveno; čeká se na nový START";
      render();
    });
    panel.querySelectorAll("[data-fault]").forEach(btn => btn.addEventListener("click", () => {
      fault = btn.dataset.fault;
      lastAction = "nastavena závada: " + faultNames[fault];
      render();
    }));
    panel.querySelector("[data-reset]").addEventListener("click", () => {
      coil = false; permit = true; fault = "none"; heldStart = false; lastAction = "výchozí stav";
      render();
    });
    render();
  });
  document.querySelectorAll("[data-current-model]").forEach(form => {
    const result = form.querySelector("[data-current]"), fields = form.elements;
    const fmt = number => new Intl.NumberFormat("cs-CZ",{maximumFractionDigits:2}).format(number);
    function calculate() {
      if (!form.checkValidity()) {result.textContent = "Zadej platné kladné hodnoty napětí a příkonu.";return;}
      const u = fields.voltage.valueAsNumber, p = fields.power.valueAsNumber;
      if (!(u>0&&p>=0&&Number.isFinite(u)&&Number.isFinite(p))) {result.textContent = "Výpočet nelze provést.";return;}
      result.textContent = fmt(p) + " W ÷ " + fmt(u) + " V = " + fmt(1000*p/u) + " mA (ustálený modelový proud).";
    }
    form.addEventListener("submit",e=>{e.preventDefault();calculate();});
    form.addEventListener("reset",()=>setTimeout(calculate,0));
    calculate();
  });
  document.querySelectorAll("[data-quiz]").forEach(form => {
    const questions = form.querySelectorAll("[data-answer]"), score = form.querySelector("[data-score]");
    form.addEventListener("submit",event=>{
      event.preventDefault();
      let correct = 0;
      questions.forEach((question,index)=>{
        const selected = question.querySelector("input:checked"), feedback=question.querySelector("[data-feedback]");
        const matches=selected && selected.value === question.dataset.answer;
        if(!feedback.dataset.explanation) feedback.dataset.explanation = feedback.textContent;
        feedback.hidden=false;
        feedback.textContent = (index+1) + ". " + (!selected?"Bez odpovědi. ":matches?"Správně. ":"Chybně. ") + feedback.dataset.explanation;
        correct += Number(Boolean(matches));
      });
      score.textContent = "Výsledek: " + correct + " z " + questions.length + ".";
    });
    form.addEventListener("reset",()=>{
      score.textContent="";
      questions.forEach(question=>question.querySelector("[data-feedback]").hidden=true);
    });
  });
})();
