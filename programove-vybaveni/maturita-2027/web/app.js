(function () {
  'use strict';
  const M = window.MaturitaModel;
  if (!M) return;
  const KEY = 'maturita-2027-pilot-v1';
  const labels = {
    chybi:'Chybí', sbiram:'Shromažďuji', hotovo:'Hotové',
    nezacato:'Nezačato', 'ucim-se':'Učím se', umim:'Umím',
    todo:'K vyřízení', doing:'Rozpracováno', done:'Hotovo'
  };
  let state;
  let studyDetail;
  let storageAvailable = true;
  try {
    const saved = localStorage.getItem(KEY);
    state = saved ? M.normalizeState(JSON.parse(saved)) : M.newState();
  } catch (e) {
    state = M.newState();
    storageAvailable = false;
  }
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const uid = () => 'id-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
  const options = (values, selected) => values.map(v => '<option value="' + v + '"' + (v === selected ? ' selected' : '') + '>' + labels[v] + '</option>').join('');
  function save() {
    try {localStorage.setItem(KEY, JSON.stringify(state));storageAvailable = true;}
    catch (e) {storageAvailable = false;}
    $('storage-status').textContent = storageAvailable ? 'Změny jsou uloženy v tomto prohlížeči.' : 'Místní uložení není dostupné. Použij export JSON.';
  }
  function show(view) {
    ['prehled','otazky','detail','ukoly','metodika'].forEach(v => {
      $('panel-' + v).hidden = v !== view;
      document.querySelectorAll('.tab[data-view="' + v + '"]').forEach(button => {
        button.classList.toggle('active', v === view);
        if (v === view) button.setAttribute('aria-current','page');
        else button.removeAttribute('aria-current');
      });
    });
    if (view === 'prehled') renderOverview();
    if (view === 'otazky') renderQuestions();
    if (view === 'ukoly') renderTasks();
    if (view === 'detail' && studyDetail) studyDetail.render();
  }
  function renderOverview() {
    const s = M.stats(state);
    const cards = [
      {label:'Otázky v katalogu', num:s.total, detail:'evidovaných otázek', percent:null},
      {label:'Materiály připravené',num:s.completed + ' / ' + s.total,detail:s.materialPercent + ' % hotovo',percent:s.materialPercent},
      {label:'Otázky zvládnuté',num:s.learned + ' / ' + s.total,detail:s.learnedPercent + ' % umím',percent:s.learnedPercent,green:true}
    ];
    $('statistiky').innerHTML = cards.map(c => '<article class="stat"><div class="stat-label">' + esc(c.label) + '</div><strong>' + esc(c.num) + '</strong><small>' + esc(c.detail) + '</small>' + (c.percent == null ? '' : '<div class="track" role="progressbar" aria-label="' + esc(c.label) + '" aria-valuenow="' + c.percent + '" aria-valuemin="0" aria-valuemax="100"><div class="bar ' + (c.green?'green':'') + '" style="width:' + c.percent + '%"></div></div>') + '</article>').join('');
    const next = state.tasks.filter(t => t.status !== 'done').slice(0,4);
    $('next-tasks').innerHTML = next.length ? '<ul class="task-list">' + next.map(t => '<li>' + esc(t.title) + '</li>').join('') + '</ul>' : '<p>Všechny současné úkoly jsou hotové.</p>';
  }
  function renderQuestions() {
    $('add-example').hidden = state.questions.some(q => q.id === 'q7');
    const filter = $('q-filter'), previous = filter.value;
    const subjects = [...new Set(state.questions.map(q=>q.subject))].sort((a,b)=>a.localeCompare(b,'cs'));
    filter.innerHTML = '<option value="">Všechny</option>' + subjects.map(s=>'<option value="' + esc(s) + '">' + esc(s) + '</option>').join('');
    filter.value = subjects.includes(previous) ? previous : '';
    const search = $('q-search').value.toLocaleLowerCase('cs').trim();
    const found = state.questions.filter(q => (!filter.value || q.subject === filter.value) && (q.title + ' ' + q.subject).toLocaleLowerCase('cs').includes(search));
    $('questions-table').innerHTML = found.length ? found.map(q => '<article class="question-row"><div><h3><button type="button" class="question-open" data-open-question="' + esc(q.id) + '">' + esc(q.title) + ' →</button></h3><p class="meta">' + esc(q.subject) + '</p>' + (q.url ? '<a class="source" href="' + esc(q.url) + '" target="_blank" rel="noopener noreferrer">Otevřít podklad ↗</a>' : '<span class="meta">Bez odkazu na zdroj</span>') + '</div><div><label>Materiály <select aria-label="Stav materiálů: ' + esc(q.title) + '" data-question="' + esc(q.id) + '" data-field="materials">' + options(M.MATERIALS,q.materials) + '</select></label></div><div><label>Naučení <select aria-label="Stav naučení: ' + esc(q.title) + '" data-question="' + esc(q.id) + '" data-field="learning">' + options(M.LEARNING,q.learning) + '</select></label></div><button class="del" type="button" data-remove-question="' + esc(q.id) + '" aria-label="Smazat otázku ' + esc(q.title) + '">Smazat</button></article>').join('') : '<p class="empty">Pro tento filtr nemáme žádné otázky.</p>';
  }
  function renderTasks() {
    const titles = {todo:'K vyřízení',doing:'Rozpracováno',done:'Hotovo'};
    const stages = M.TASKS;
    $('kanban').innerHTML = stages.map((stage, i) => {
      const tasks = state.tasks.filter(t => t.status === stage);
      return '<section class="column"><h3>' + titles[stage] + '<span class="count">' + tasks.length + '</span></h3>' + (tasks.length?tasks.map(t =>
        '<article class="ticket"><p>' + esc(t.title) + '</p><div class="actions"><button type="button" ' + (i===0?'disabled ':'') + 'data-move="' + esc(t.id) + '" data-dir="-1" aria-label="Přesunout úkol zpět">← Zpět</button><button type="button" ' + (i===2?'disabled ':'') + 'data-move="' + esc(t.id) + '" data-dir="1" aria-label="Posunout úkol dál">Dále →</button><button type="button" class="remove" data-remove-task="' + esc(t.id) + '" aria-label="Smazat úkol">Smazat</button></div></article>'
      ).join(''):'<p class="meta">Zatím žádné úkoly</p>') + '</section>';
    }).join('');
  }
  document.querySelectorAll('[data-view], [data-go]').forEach(button => button.addEventListener('click', () => show(button.dataset.view || button.dataset.go)));
  $('form-question').addEventListener('submit', event => {
    event.preventDefault();
    const title = $('q-title').value.trim().slice(0,160);
    const subject = $('q-subject').value.trim().slice(0,100);
    const rawUrl = $('q-url').value.trim();
    const url = M.safeUrl(rawUrl);
    if (!title || !subject) return;
    if (rawUrl && !url) {alert('Zadej platnou adresu http:// nebo https://.');return;}
    if (state.questions.length >= 300) {alert('Limit ukázky je 300 otázek.');return;}
    state.questions.push({id:uid(),title,subject,url,materials:'chybi',learning:'nezacato',outline:'',content:'',notes:'',resources:[]});
    event.target.reset();save();renderQuestions();
  });
  $('add-example').addEventListener('click',() => {
    if (state.questions.some(q=>q.id==='q7')) return;
    state.questions.push(M.sampleQuestion());save();renderQuestions();
  });
  $('q-search').addEventListener('input',renderQuestions);
  $('q-filter').addEventListener('change',renderQuestions);
  $('questions-table').addEventListener('change',event => {
    const item = event.target.closest('[data-question]');
    if (!item) return;
    const q = state.questions.find(x => x.id === item.dataset.question);
    const field = item.dataset.field;
    if (q && ((field === 'materials' && M.MATERIALS.includes(item.value)) || (field === 'learning' && M.LEARNING.includes(item.value)))) {
      q[field] = item.value;save();
    }
  });
  $('questions-table').addEventListener('click',event => {
    const open = event.target.closest('[data-open-question]');
    if (open) {studyDetail.open(open.dataset.openQuestion);return;}
    const button = event.target.closest('[data-remove-question]');
    if (!button) return;
    const q = state.questions.find(x => x.id === button.dataset.removeQuestion);
    if (q && confirm('Smazat otázku „' + q.title + '“?')) {
      state.questions = state.questions.filter(x => x.id !== q.id);save();renderQuestions();
    }
  });
  $('form-task').addEventListener('submit',event => {
    event.preventDefault();
    const title = $('task-title').value.trim().slice(0,200);
    if (!title) return;
    if (state.tasks.length >= 300) {alert('Limit ukázky je 300 úkolů.');return;}
    state.tasks.push({id:uid(),title,status:'todo'});event.target.reset();save();renderTasks();
  });
  $('kanban').addEventListener('click',event => {
    const move = event.target.closest('[data-move]');
    const remove = event.target.closest('[data-remove-task]');
    if (move) {
      const t = state.tasks.find(x=>x.id===move.dataset.move);
      if (t) {
        const pos = M.TASKS.indexOf(t.status), next = pos + Number(move.dataset.dir);
        if (next >= 0 && next < M.TASKS.length) {t.status=M.TASKS[next];save();renderTasks();}
      }
    }
    if (remove) {
      const t = state.tasks.find(x=>x.id===remove.dataset.removeTask);
      if (t && confirm('Smazat úkol „' + t.title + '“?')) {
        state.tasks=state.tasks.filter(x=>x.id!==t.id);save();renderTasks();
      }
    }
  });
  $('export').addEventListener('click',()=> {
    const blob = new Blob([JSON.stringify(state,null,2)], {type:'application/json;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const a=document.createElement('a');a.href=url;a.download='maturita-2027-zaloha.json';document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1500);
  });
  $('import-button').addEventListener('click',()=>$('import-file').click());
  $('import-file').addEventListener('change',async event => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    try {
      if (file.size > 400000) throw new Error('Soubor je pro tento pilot příliš velký.');
      const incoming = M.normalizeState(JSON.parse(await file.text()));
      if (!confirm('Import nahradí současná data v tomto prohlížeči. Pokračovat?')) return;
      state=incoming;save();$('q-search').value='';$('q-filter').value='';show('prehled');
      alert('Data byla obnovena.');
    } catch (e) {alert('Import se nezdařil: ' + e.message);}
    finally {event.target.value='';}
  });
  $('reset').addEventListener('click',()=> {
    if (!confirm('Obnovit ukázková data? Současné změny se v tomto prohlížeči přepíšou.')) return;
    state=M.newState();save();$('q-search').value='';$('q-filter').value='';show('prehled');
  });
  studyDetail = window.StudyDetail.create({model:M,getState:()=>state,save,
    show:()=>show('detail'),back:()=>show('otazky')});
  save();
  show('prehled');
})();
