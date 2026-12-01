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
  let studyDetail, sourceLibrary, activeSubjectId=null;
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
    $('overview-source-count').textContent = s.subjectCount + ' předmětů · ' + s.sourceCount + ' zdrojů · ' + s.unassigned + ' bez přiřazení.';
    const next = state.tasks.filter(t => t.status !== 'done').slice(0,4);
    $('next-tasks').innerHTML = next.length ? '<ul class="task-list">' + next.map(t => '<li>' + esc(t.title) + '</li>').join('') + '</ul>' : '<p>Všechny současné úkoly jsou hotové.</p>';
  }

  function renderQuestions(){
    const sub=state.subjects.find(x=>x.id===activeSubjectId);
    $('subjects-overview').hidden=!!sub;
    $('subject-questions').hidden=!sub;
    if(!sub){
      activeSubjectId=null;
      $('subjects-grid').innerHTML=state.subjects.length ?
        [...state.subjects].sort((a,b)=>a.name.localeCompare(b.name,'cs')).map(s=>{
          const x=M.subjectStats(state,s.id);
          return '<article class="subject-card"><button class="subject-open" type="button" data-open-subject="'+esc(s.id)+'">'+
            '<span class="subject-eyebrow">Maturitní předmět</span><strong>'+esc(s.name)+'</strong>'+
            '<span class="subject-counts">'+x.questions+' otázek · '+x.sources+' zdrojů</span>'+
            '<span class="subject-progress">Materiály: '+x.prepared+'/'+x.questions+' · Naučeno: '+x.learned+'/'+x.questions+'</span>'+
            '<span class="subject-enter">Otevřít otázky →</span></button>'+
            (x.questions===0?'<button type="button" class="subject-delete" data-remove-subject="'+esc(s.id)+'">Smazat prázdný předmět</button>':'')+
          '</article>';
        }).join(''):'<p class="empty">Zatím není založený žádný předmět.</p>';
      return;
    }
    const counts=M.subjectStats(state,sub.id);
    $('current-subject-title').textContent=sub.name;
    $('current-subject-stats').textContent=counts.questions+' maturitních otázek · '+counts.sources+' přiřazených zdrojů';
    $('add-example').hidden=state.questions.some(q=>q.id==='q7')||
      !sub.name.toLocaleLowerCase('cs').includes('mechatron');
    const search=$('q-search').value.toLocaleLowerCase('cs').trim();
    const found=state.questions.filter(q=>q.subjectId===sub.id&&q.title.toLocaleLowerCase('cs').includes(search));
    $('questions-table').innerHTML=found.length?found.map(q=>
      '<article class="question-row"><div><h3><button type="button" class="question-open" data-open-question="'+esc(q.id)+'">'+esc(q.title)+' →</button></h3>'+
      '<p class="meta">'+state.sources.filter(s=>s.questionIds.includes(q.id)).length+' přiřazených zdrojů</p></div>'+
      '<div><label>Materiály <select aria-label="Stav materiálů: '+esc(q.title)+'" data-question="'+esc(q.id)+'" data-field="materials">'+options(M.MATERIALS,q.materials)+'</select></label></div>'+
      '<div><label>Naučení <select aria-label="Stav naučení: '+esc(q.title)+'" data-question="'+esc(q.id)+'" data-field="learning">'+options(M.LEARNING,q.learning)+'</select></label></div>'+
      '<button class="del" type="button" data-remove-question="'+esc(q.id)+'" aria-label="Smazat otázku '+esc(q.title)+'">Smazat</button></article>'
    ).join(''):'<p class="empty">Tento předmět zatím nemá žádné otázky nebo žádná neodpovídá hledání.</p>';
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

  $('form-subject').addEventListener('submit',event=>{
    event.preventDefault();
    const name=$('subject-title').value.trim().slice(0,100);
    if(!name)return;
    if(state.subjects.length>=100){alert('Limit pilotu je 100 předmětů.');return;}
    if(state.subjects.some(s=>s.name.toLocaleLowerCase('cs')===name.toLocaleLowerCase('cs'))){
      alert('Předmět s tímto názvem už existuje.');return;
    }
    const item={id:uid(),name};state.subjects.push(item);activeSubjectId=item.id;
    event.target.reset();save();renderQuestions();
  });
  $('subjects-grid').addEventListener('click',event=>{
    const open=event.target.closest('[data-open-subject]');
    if(open&&state.subjects.some(s=>s.id===open.dataset.openSubject)){
      activeSubjectId=open.dataset.openSubject;$('q-search').value='';renderQuestions();return;
    }
    const remove=event.target.closest('[data-remove-subject]');
    if(!remove)return;
    const id=remove.dataset.removeSubject,subject=state.subjects.find(s=>s.id===id);
    if(subject&&!state.questions.some(q=>q.subjectId===id)&&confirm('Smazat prázdný předmět „'+subject.name+'“?')){
      state.subjects=state.subjects.filter(s=>s.id!==id);save();renderQuestions();
    }
  });
  $('subject-back').addEventListener('click',()=>{
    activeSubjectId=null;$('q-search').value='';renderQuestions();
  });
  $('rename-subject').addEventListener('click',()=>{
    const subject=state.subjects.find(s=>s.id===activeSubjectId);if(!subject)return;
    const answer=prompt('Nový název předmětu:',subject.name);if(answer==null)return;
    const name=answer.trim().slice(0,100);
    if(!name){alert('Název nesmí být prázdný.');return;}
    if(state.subjects.some(s=>s.id!==subject.id&&s.name.toLocaleLowerCase('cs')===name.toLocaleLowerCase('cs'))){
      alert('Předmět s tímto názvem už existuje.');return;
    }
    subject.name=name;
    state.questions.filter(q=>q.subjectId===subject.id).forEach(q=>q.subject=name);
    save();renderQuestions();
  });
  $('form-question').addEventListener('submit',event=>{
    event.preventDefault();
    const subject=state.subjects.find(s=>s.id===activeSubjectId);
    const title=$('q-title').value.trim().slice(0,160);
    if(!title||!subject)return;
    if(state.questions.length>=300){alert('Limit pilotu je 300 otázek.');return;}
    state.questions.push({id:uid(),title,subjectId:subject.id,subject:subject.name,
      materials:'chybi',learning:'nezacato',outline:'',content:'',notes:''});
    event.target.reset();save();renderQuestions();
  });
  $('add-example').addEventListener('click',()=>{
    if(state.questions.some(q=>q.id==='q7'))return;
    const subject=state.subjects.find(s=>s.id===activeSubjectId);if(!subject)return;
    const bundle=M.sampleBundle();bundle.question.subjectId=subject.id;bundle.question.subject=subject.name;
    state.questions.push(bundle.question);
    bundle.sources.forEach(source=>{
      const same=state.sources.find(s=>s.storage==='link'&&s.url===source.url);
      if(same){if(!same.questionIds.includes(bundle.question.id))same.questionIds.push(bundle.question.id);}
      else{source.id=uid();state.sources.push(source);}
    });
    save();renderQuestions();
  });
  $('q-search').addEventListener('input',renderQuestions);
  $('questions-table').addEventListener('change',event => {
    const item = event.target.closest('[data-question]');
    if (!item) return;
    const q = state.questions.find(x => x.id === item.dataset.question);
    const field = item.dataset.field;
    if (q && ((field === 'materials' && M.MATERIALS.includes(item.value)) || (field === 'learning' && M.LEARNING.includes(item.value)))) {
      q[field] = item.value;save();renderQuestions();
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
      save();$('q-search').value='';$('source-search').value='';activeSubjectId=null;
      show('prehled');
      alert('Záloha byla obnovena včetně všech přiložených souborů.');
    }catch(e){alert('Import se nezdařil: '+e.message);}
    finally{event.target.value='';}
  });
  $('reset').addEventListener('click',async()=>{
    if(!confirm('Obnovit ukázku? Přepíšeme veškeré otázky, zdroje, poznámky i nahrané soubory v tomto prohlížeči. Nejdříve vytvoř úplnou zálohu.'))return;
    const files=state.sources.filter(s=>s.storage==='file').map(s=>s.id);
    state=M.newState();
    save();$('q-search').value='';$('source-search').value='';activeSubjectId=null;
    show('prehled');
    for(const id of files)try{await F.remove(id);}catch(e){/* smazání může odmítnout prohlížeč */}
  });
  sourceLibrary=window.SourceLibrary.create({model:M,files:F,getState:()=>state,save,
    show:()=>show('zdroje'),refresh:()=>{if(!$('panel-detail').hidden)studyDetail.render();}});
  studyDetail=window.StudyDetail.create({model:M,files:F,getState:()=>state,save,
    show:()=>show('detail'),back:()=>show('otazky'),
    onSubjectChanged:id=>{activeSubjectId=id;},
    addSource:id=>sourceLibrary.openForQuestion(id)});
  save();
  show('prehled');
})();
