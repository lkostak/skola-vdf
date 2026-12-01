(function () {
  'use strict';
  const M = window.MaturitaModel, F = window.PilotFiles;
  if (!M || !F || !window.SourceLibrary || !window.StudyDetail) return;
  const KEY = 'maturita-2027-pilot-v1';
  const labels = {
    chybi:'Chybí', sbiram:'Shromažďuji', hotovo:'Hotové',
    nezacato:'Nezačato', 'ucim-se':'Učím se', umim:'Umím',
    todo:'K vyřízení', doing:'Rozpracováno', done:'Hotovo'
  };
  let state;
  let studyDetail, sourceLibrary;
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
    $('storage-status').textContent = storageAvailable ? 'Katalog je uložený místně. Soubory jsou v IndexedDB tohoto prohlížeče.' : 'Místní uložení selhalo. Vytvoř zálohu JSON.';
    return storageAvailable;
  }
  function show(view) {
    ['prehled','zdroje','otazky','detail','ukoly','metodika'].forEach(v => {
      $('panel-' + v).hidden = v !== view;
      document.querySelectorAll('.tab[data-view="' + v + '"]').forEach(button => {
        button.classList.toggle('active', v === view);
        if (v === view) button.setAttribute('aria-current','page');
        else button.removeAttribute('aria-current');
      });
    });
    if (view === 'prehled') renderOverview();
    if (view === 'otazky') renderQuestions();
    if (view === 'zdroje' && sourceLibrary) sourceLibrary.render();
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
    $('overview-source-count').textContent = 'Knihovna obsahuje ' + s.sourceCount + ' zdrojů, z toho ' + s.unassigned + ' bez přiřazení k otázce.';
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
    $('questions-table').innerHTML = found.length ? found.map(q => '<article class="question-row"><div><h3><button type="button" class="question-open" data-open-question="' + esc(q.id) + '">' + esc(q.title) + ' →</button></h3><p class="meta">' + esc(q.subject) + '</p>' + '<span class="meta">' + state.sources.filter(s => s.questionIds.includes(q.id)).length + ' přiřazených zdrojů</span>' + '</div><div><label>Materiály <select aria-label="Stav materiálů: ' + esc(q.title) + '" data-question="' + esc(q.id) + '" data-field="materials">' + options(M.MATERIALS,q.materials) + '</select></label></div><div><label>Naučení <select aria-label="Stav naučení: ' + esc(q.title) + '" data-question="' + esc(q.id) + '" data-field="learning">' + options(M.LEARNING,q.learning) + '</select></label></div><button class="del" type="button" data-remove-question="' + esc(q.id) + '" aria-label="Smazat otázku ' + esc(q.title) + '">Smazat</button></article>').join('') : '<p class="empty">Pro tento filtr nemáme žádné otázky.</p>';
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
    if (!title || !subject) return;
    if (state.questions.length >= 300) {alert('Limit ukázky je 300 otázek.');return;}
    state.questions.push({id:uid(),title,subject,materials:'chybi',learning:'nezacato',outline:'',content:'',notes:''});
    event.target.reset();save();renderQuestions();
  });
  $('add-example').addEventListener('click',() => {
    if (state.questions.some(q=>q.id==='q7')) return;
    const bundle=M.sampleBundle();
    state.questions.push(bundle.question);
    bundle.sources.forEach(source=>{
      const same=state.sources.find(s=>s.storage==='link' && s.url===source.url);
      if(same){if(!same.questionIds.includes(bundle.question.id))same.questionIds.push(bundle.question.id);}
      else{source.id=uid();state.sources.push(source);}
    });
    save();renderQuestions();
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
      state.questions = state.questions.filter(x => x.id !== q.id);
      state.sources.forEach(s=>s.questionIds=s.questionIds.filter(id=>id!==q.id));
      save();renderQuestions();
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

  $('export').addEventListener('click',async()=>{
    const button=$('export');button.disabled=true;
    try{
      const payload=await F.packageBackup(state);
      const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json;charset=utf-8'});
      const url=URL.createObjectURL(blob),a=document.createElement('a');
      a.href=url;a.download='maturita-2027-uplna-zaloha.json';document.body.appendChild(a);a.click();a.remove();
      setTimeout(()=>URL.revokeObjectURL(url),120000);
      $('storage-status').textContent='Úplná záloha včetně nahraných souborů byla připravena ke stažení.';
    }catch(e){alert('Export nelze dokončit: '+e.message);}
    finally{button.disabled=false;}
  });
  $('import-button').addEventListener('click',()=>$('import-file').click());
  $('import-file').addEventListener('change',async event=>{
    const file=event.target.files&&event.target.files[0];if(!file)return;
    try{
      if(file.size>150000000)throw new Error('Záloha je pro tento pilot příliš velká (limit 150 MB).');
      const raw=JSON.parse(await file.text()), incoming=M.normalizeState(raw);
      if(!confirm('Import nahradí stávající katalog a všechny vazby. Pokračovat?'))return;
      await F.restoreFiles(raw,incoming);
      state=incoming;
      save();$('q-search').value='';$('q-filter').value='';$('source-search').value='';
      show('prehled');
      alert('Záloha byla obnovena včetně všech přiložených souborů.');
    }catch(e){alert('Import se nezdařil: '+e.message);}
    finally{event.target.value='';}
  });
  $('reset').addEventListener('click',async()=>{
    if(!confirm('Obnovit ukázku? Přepíšeme veškeré otázky, zdroje, poznámky i nahrané soubory v tomto prohlížeči. Nejdříve vytvoř úplnou zálohu.'))return;
    const files=state.sources.filter(s=>s.storage==='file').map(s=>s.id);
    state=M.newState();
    save();$('q-search').value='';$('q-filter').value='';$('source-search').value='';
    show('prehled');
    for(const id of files)try{await F.remove(id);}catch(e){/* smazání může odmítnout prohlížeč */}
  });
  sourceLibrary=window.SourceLibrary.create({model:M,files:F,getState:()=>state,save,
    show:()=>show('zdroje'),refresh:()=>{if(!$('panel-detail').hidden)studyDetail.render();}});
  studyDetail=window.StudyDetail.create({model:M,files:F,getState:()=>state,save,
    show:()=>show('detail'),back:()=>show('otazky'),
    addSource:id=>sourceLibrary.openForQuestion(id)});
  save();
  show('prehled');
})();
