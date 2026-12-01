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
  const MAX_RECORDS = 300;
  const seed = {
    version: 1,
    questions: [
      {id:'q1', subject:'Informatika (ukázka)', title:'Datové typy a struktury', materials:'hotovo', learning:'ucim-se', url:''},
      {id:'q2', subject:'Informatika (ukázka)', title:'Počítačové sítě', materials:'sbiram', learning:'nezacato', url:''},
      {id:'q3', subject:'Informatika (ukázka)', title:'Relační databáze', materials:'chybi', learning:'nezacato', url:''},
      {id:'q4', subject:'Český jazyk (ukázka)', title:'Literární směry', materials:'sbiram', learning:'ucim-se', url:''},
      {id:'q5', subject:'Angličtina (ukázka)', title:'Personal introduction', materials:'hotovo', learning:'umim', url:''},
      {id:'q6', subject:'Angličtina (ukázka)', title:'Travelling and culture', materials:'hotovo', learning:'nezacato', url:''}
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
  function newState() {return JSON.parse(JSON.stringify(seed));}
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
      return {id, title, subject, materials:MATERIALS.includes(q.materials) ? q.materials : 'chybi',
        learning:LEARNING.includes(q.learning) ? q.learning : 'nezacato',url:safeUrl(q.url)};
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
  return {newState,normalizeState,stats,safeUrl,MATERIALS,LEARNING,TASKS};
});
