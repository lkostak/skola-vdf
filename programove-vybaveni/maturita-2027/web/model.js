/* Maturita 2027 · model bez závislostí; společný pro web a testy */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.MaturitaModel = api;
})(typeof window !== 'undefined' ? window : null, function () {
  'use strict';
  const MATERIALS = ['chybi', 'sbiram', 'hotovo'];
  const LEARNING = ['nezacato', 'ucim-se', 'umim'];
  const TASKS = ['todo', 'doing', 'done'];
  const RESOURCE_KINDS = ['web', 'pdf', 'slides', 'video', 'text', 'other'];
  const MAX_RECORDS = 300;
  const seed = {
    version: 1,
    questions: [
      {id:'q1', subject:'Informatika (ukázka)', title:'Datové typy a struktury', materials:'hotovo', learning:'ucim-se', url:''},
      {id:'q2', subject:'Informatika (ukázka)', title:'Počítačové sítě', materials:'sbiram', learning:'nezacato', url:''},
      {id:'q3', subject:'Informatika (ukázka)', title:'Relační databáze', materials:'chybi', learning:'nezacato', url:''},
      {id:'q4', subject:'Český jazyk (ukázka)', title:'Literární směry', materials:'sbiram', learning:'ucim-se', url:''},
      {id:'q5', subject:'Angličtina (ukázka)', title:'Personal introduction', materials:'hotovo', learning:'umim', url:''},
      {id:'q6', subject:'Angličtina (ukázka)', title:'Travelling and culture', materials:'hotovo', learning:'nezacato', url:''},
      {"id":"q7","subject":"Mechatronika a robotika (ukázka)","title":"Číselné soustavy","materials":"hotovo","learning":"ucim-se","url":"","outline":"1. Proč potřebujeme číselné soustavy\n2. Poziční zápis a váhy jednotlivých řádů\n3. Převody mezi soustavami 2, 8, 10 a 16\n4. Bit, byte, rozsah 2ⁿ a přetečení\n5. Využití v PLC, registrech a mikrořadičích","content":"# Číselné soustavy\n\nToto je ukázkový studijní zápis, **nikoli kompletní oficiální výklad**. Úplná zpracovaná maturitní otázka, interaktivní výklad a cvičení jsou v odkazovaných studijních materiálech níže.\n\n## 1. Hodnota a její zápis\nČíselná soustava určuje, jak čísla zapisujeme pomocí určitých číslic. Hodnota zůstává stejná, ale může mít různé zápisy. Například 45₁₀ = 101101₂ = 2D₁₆.\n\n## 2. Poziční zápis\nKaždý řád má váhu podle mocniny základu soustavy. Ve dvojkové soustavě váhy postupují 1, 2, 4, 8, 16, 32… Například 101101₂ = 32 + 8 + 4 + 1 = 45₁₀.\n\n## 3. Převody\n- Z desítkové do dvojkové: postupné dělení dvěma, čtení zbytků odzadu.\n- Z dvojkové do desítkové: součet vah řádů s hodnotou 1.\n- Do šestnáctkové: rozdělení bitů do skupin po čtyřech.\n\n## 4. Bit, byte a rozsah\nn bitů má 2ⁿ různých kombinací. Osm bitů může bez znaménka vyjádřit hodnoty 0 až 255. Význam bitového vzoru však závisí na interpretaci.\n\n## 5. Kde se to používá\nV registrech, PLC a mikrořadičích čteme stavy, adresy, masky a binární hodnoty. Při maturitě je důležité umět převody nejen spočítat, ale také vysvětlit jejich praktický smysl.\n\n## Ověř si\n- Proč má hexadecimální číslice přesně čtyři bity?\n- Co znamená 2⁸ a proč není totéž co nejvyšší hodnota osmibitového čísla?\n- Převést 45₁₀ do dvojkové a šestnáctkové soustavy.","notes":"Ukázková poznámka: odlišuj hodnotu čísla od jeho zápisu. Doplň sem vlastní postřehy z výkladu.","resources":[{"id":"r1","title":"Kompletní maturitní otázka 01 · výklad a osnova","kind":"web","url":"https://lkostak.github.io/skola-vdf/mechatronika/maturita/01-ciselne-soustavy/"},{"id":"r2","title":"Interaktivní výklad 1A · poziční zápis","kind":"web","url":"https://lkostak.github.io/skola-vdf/mechatronika/maturita/01a-ciselne-soustavy/"},{"id":"r3","title":"Interaktivní výklad 1B · bitové rozsahy","kind":"web","url":"https://lkostak.github.io/skola-vdf/mechatronika/maturita/01b-bity-rozsahy/"}]}
    ],
    tasks: [
      {id:'t1', title:'Ověřit seznam maturitních okruhů', status:'todo'},
      {id:'t2', title:'Zmapovat zdroje a složky (AS-IS)', status:'doing'},
      {id:'t3', title:'Zapsat projektový problém a cíl', status:'done'},
      {id:'t4', title:'Navrhnout cílovou strukturu (TO-BE)', status:'todo'},
      {id:'t5', title:'Vytvořit WBS a milníky', status:'todo'}
    ]
  };
  function text(v, max) {return typeof v === 'string' ? v.trim().slice(0, max || 200) : '';}
  function safeUrl(v) {
    const s = text(v, 1200);
    if (!s) return '';
    try {
      const u = new URL(s);
      return (u.protocol === 'https:' || u.protocol === 'http:') ? u.href : '';
    } catch (e) {return '';}
  }
  function newState() {return normalizeState(JSON.parse(JSON.stringify(seed)));}
  function normalizeState(raw) {
    if (!raw || typeof raw !== 'object' || raw.version !== 1 || !Array.isArray(raw.questions) || !Array.isArray(raw.tasks)) {
      throw new Error('Neplatný formát dat. Očekáváme export Maturita 2027, verze 1.');
    }
    if (raw.questions.length > MAX_RECORDS || raw.tasks.length > MAX_RECORDS) throw new Error('Příliš mnoho záznamů.');
    const questionIds = new Set(), taskIds = new Set();
    const questions = raw.questions.map((q, idx) => {
      if (!q || typeof q !== 'object') throw new Error('Neplatná otázka č. ' + (idx + 1));
      const id = text(q.id, 80), title = text(q.title, 160), subject = text(q.subject, 100);
      if (!id || !title || !subject || questionIds.has(id)) throw new Error('Chybějící nebo duplicitní položka otázky.');
      questionIds.add(id);
      const sourceResources = Array.isArray(q.resources) ? q.resources.slice(0, 25) : [];
      const resources = sourceResources.map((r,j) => ({
        id: text(r && r.id, 80) || 'resource-' + j,
        title: text(r && r.title, 140),
        kind: RESOURCE_KINDS.includes(r && r.kind) ? r.kind : 'web',
        url: safeUrl(r && r.url)
      })).filter(r => r.title && r.url);
      return {id, title, subject, materials:MATERIALS.includes(q.materials) ? q.materials : 'chybi',
        learning:LEARNING.includes(q.learning) ? q.learning : 'nezacato',url:safeUrl(q.url),
        outline:text(q.outline,10000),content:text(q.content,45000),
        notes:text(q.notes,10000),resources};
    });
    const tasks = raw.tasks.map((t,idx) => {
      if (!t || typeof t !== 'object') throw new Error('Neplatný úkol č. ' + (idx+1));
      const id=text(t.id,80), title=text(t.title,200);
      if (!id || !title || taskIds.has(id)) throw new Error('Chybějící nebo duplicitní úkol.');
      taskIds.add(id);
      return {id,title,status:TASKS.includes(t.status)?t.status:'todo'};
    });
    return {version:1,questions,tasks};
  }
  function stats(s) {
    const total = s.questions.length, completed = s.questions.filter(x => x.materials === 'hotovo').length;
    const learned = s.questions.filter(x => x.learning === 'umim').length;
    const done = s.tasks.filter(x => x.status === 'done').length;
    return {total,completed,learned,allTasks:s.tasks.length,done,
      materialPercent:total?Math.round(100*completed/total):0,learnedPercent:total?Math.round(100*learned/total):0};
  }
  function sampleQuestion() {return JSON.parse(JSON.stringify(demoSample));}
  const demoSample = seed.questions.find(q => q.id === 'q7');
  return {newState,normalizeState,stats,safeUrl,sampleQuestion,MATERIALS,LEARNING,TASKS,RESOURCE_KINDS};
});
