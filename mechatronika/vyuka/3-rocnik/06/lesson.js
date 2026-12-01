'use strict';

function nextCoilState(current, start, stopOk, permit) {
  return stopOk && permit && (start || current);
}

document.querySelectorAll('[data-control-model]').forEach(form => {
  const state = form.querySelector('[data-state]');
  const fields = form.elements;
  let coil = false;

  function update(start = false, stop = false) {
    const permit = fields.permit?.checked ?? true;
    coil = nextCoilState(coil, start, !stop, permit);
    const command = coil
      ? 'ZAPNUTO · Cívka K zůstává zapnutá i po puštění START.'
      : 'VYPNUTO · Cívka K čeká na START.';
    if (!fields.permit) {
      state.textContent = command;
      return;
    }

    const supply = fields['load-supply'].checked ? 'k dispozici' : 'chybí';
    const contact = fields['contact-feedback'].checked ? 'potvrzen' : 'nepotvrzen';
    const motion = fields['motion-feedback'].checked ? 'potvrzen' : 'nepotvrzen';
    state.textContent = `${command} Napájení zátěže: ${supply}. Kontakt: ${contact}. Pohyb: ${motion}.`;
  }

  form.querySelector('[data-start]').addEventListener('click', () => update(true));
  form.querySelector('[data-stop]').addEventListener('click', () => update(false, true));
  form.addEventListener('change', () => update());
  form.addEventListener('reset', () => {
    coil = false;
    queueMicrotask(() => update());
  });
  update();
});

document.querySelectorAll('[data-quiz]').forEach(form => {
  const questions = form.querySelectorAll('[data-answer]');
  const score = form.querySelector('[data-score]');

  form.addEventListener('submit', event => {
    event.preventDefault();
    let correct = 0;
    questions.forEach((question, index) => {
      const selected = question.querySelector('input:checked');
      const feedback = question.querySelector('[data-feedback]');
      const matches = selected?.value === question.dataset.answer;
      feedback.hidden = false;
      if (!feedback.dataset.explanation) {
        feedback.dataset.explanation = feedback.textContent;
      }
      const result = selected ? (matches ? 'Správně.' : 'Chybně.') : 'Bez odpovědi.';
      feedback.textContent = `${index + 1}. ${result} ${feedback.dataset.explanation}`;
      correct += Number(matches);
    });
    score.textContent = `Výsledek: ${correct} z ${questions.length}.`;
  });

  form.addEventListener('reset', () => {
    score.textContent = '';
    questions.forEach(question => {
      question.querySelector('[data-feedback]').hidden = true;
    });
  });
});

document.querySelectorAll('[data-current-model]').forEach(form => {
  const format = new Intl.NumberFormat('cs-CZ', { maximumFractionDigits: 2 });
  const result = form.querySelector('[data-current]');
  const fields = form.elements;

  function calculate() {
    const voltage = fields.voltage.valueAsNumber;
    const power = fields.power.valueAsNumber;
    const milliamps = 1000 * power / voltage;
    result.textContent = `${format.format(power)} W ÷ ${format.format(voltage)} V = ${format.format(milliamps)} mA.`;
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    calculate();
  });
  form.addEventListener('reset', () => queueMicrotask(calculate));
});
