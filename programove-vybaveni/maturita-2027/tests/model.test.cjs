const test=require('node:test');
const assert=require('node:assert/strict');
const M=require('../web/model.js');
const D=require('../web/detail.js');
const F=require('../web/file-store.js');

test('počáteční pilot má otázky i knihovnu zdrojů',()=>{
  const state=M.newState();
  assert.equal(state.version,3);
  assert.equal(state.questions.length,7);
  assert.equal(state.sources.length,3);
  assert.equal(state.sources.filter(s=>s.questionIds.includes('q7')).length,3);
});
test('stav materiálů a stav naučení jsou nezávislé',()=>{
  const state=M.newState(),q=state.questions[0];
  assert.equal(q.materials,'hotovo');
  assert.equal(q.learning,'ucim-se');
  q.learning='umim';
  assert.equal(q.materials,'hotovo');
});
test('statistika zvlášť počítá zdroje, otázky a průběh přípravy',()=>{
  const s=M.stats(M.newState());
  assert.equal(s.total,7);
  assert.equal(s.completed,4);
  assert.equal(s.learned,1);
  assert.equal(s.sourceCount,3);
  assert.equal(s.unassigned,0);
});
test('jeden zdroj lze propojit s více maturitními otázkami',()=>{
  const state=M.newState(),s=state.sources[0];
  s.questionIds=['q7','q1'];
  const normalized=M.normalizeState(JSON.parse(JSON.stringify(state)));
  assert.deepEqual(normalized.sources[0].questionIds,['q7','q1']);
  assert.equal(normalized.sources.filter(x=>x.questionIds.includes('q7')).length,3);
  assert.equal(normalized.sources.filter(x=>x.questionIds.includes('q1')).length,1);
});
test('odebrání vazby neodstraňuje zdroj z knihovny',()=>{
  const state=M.newState(),id=state.sources[0].id;
  state.sources[0].questionIds=[];
  const normalized=M.normalizeState(state);
  assert.ok(normalized.sources.some(x=>x.id===id));
  assert.equal(M.stats(normalized).unassigned,1);
});
test('starší data v1 převádíme na samostatné zdroje',()=>{
  const legacy={version:1,questions:[
    {id:'a',title:'Otázka A',subject:'IT',materials:'hotovo',learning:'umim',
      url:'https://example.com/podklady.pdf',resources:[{id:'one',title:'Prezentace',kind:'slides',url:'https://example.com/slide.pptx'}]},
    {id:'b',title:'Otázka B',subject:'IT',materials:'chybi',learning:'nezacato',
      resources:[{id:'two',title:'Prezentace',kind:'slides',url:'https://example.com/slide.pptx'}]}
  ],tasks:[]};
  const migrated=M.normalizeState(legacy);
  assert.equal(migrated.version,3);
  assert.equal(migrated.questions.length,2);
  assert.equal(migrated.sources.length,2);
  const shared=migrated.sources.find(s=>s.url.endsWith('slide.pptx'));
  assert.deepEqual(shared.questionIds,['a','b']);
  assert.equal(shared.kind,'slides');
  assert.equal(migrated.questions[0].materials,'hotovo');
});
test('úplný katalog přežije export a import JSON',()=>{
  const state=M.newState();
  const next=M.normalizeState(JSON.parse(JSON.stringify(state)));
  assert.deepEqual(next,state);
});
test('binární soubor přežije serializaci metadat bez ztráty vazeb',()=>{
  const state=M.newState();
  state.sources.push({id:'local-1',title:'Podklad.pdf',kind:'pdf',origin:'učitel',
    description:'Test',questionIds:['q1','q7'],storage:'file',url:'',
    fileName:'Podklad.pdf',fileSize:512,mime:'application/pdf'});
  const loaded=M.normalizeState(JSON.parse(JSON.stringify(state)));
  const s=loaded.sources.find(s=>s.id==='local-1');
  assert.equal(s.fileName,'Podklad.pdf');
  assert.equal(s.fileSize,512);
  assert.deepEqual(s.questionIds,['q1','q7']);
});
test('import filtruje neexistující otázky a zakazuje škodlivé URL',()=>{
  const state=M.newState();
  state.sources[0].questionIds=['q7','neexistuje'];
  const clean=M.normalizeState(state);
  assert.deepEqual(clean.sources[0].questionIds,['q7']);
  state.sources[0].url='javascript:alert(1)';
  assert.throws(()=>M.normalizeState(state),/neplatnou adresu/);
});
test('neplatná a duplicitní data odmítáme',()=>{
  assert.throws(()=>M.normalizeState({version:4,questions:[],tasks:[]}),/formát/);
  const state=M.newState();
  state.sources.push(Object.assign({},state.sources[0]));
  assert.throws(()=>M.normalizeState(state),/duplicitní zdroj/);
});
test('doplňková osnova a dlouhý studijní text zůstávají volitelné',()=>{
  const state=M.newState(),q=state.questions[0];
  assert.equal(q.outline,'');
  assert.equal(q.content,'');
  q.notes='Vlastní poznámky';
  assert.equal(M.normalizeState(state).questions[0].notes,'Vlastní poznámky');
});
test('formátování nadpisů a odrážek funguje bezpečně',()=>{
  const html=D.renderMarkdown('# Výklad\n\n- Bod jedna\n- Bod dva\n\n**tučně**');
  assert.match(html,/<h2>Výklad<\/h2>/);
  assert.match(html,/<li>Bod jedna<\/li>/);
  assert.match(html,/<strong>tučně<\/strong>/);
});
test('uživatelské HTML nesmí být interpretované jako HTML',()=>{
  const html=D.renderMarkdown('<img src=x onerror=alert(1)>');
  assert.doesNotMatch(html,/<img/);
  assert.match(html,/&lt;img/);
});
test('validace uploadu dovolí dokumenty a zablokuje HTML/exe a velký soubor',()=>{
  assert.equal(F.validate({name:'material.pptx',size:1200}),true);
  assert.equal(F.validate({name:'vyklad.pdf',size:1200}),true);
  assert.equal(F.validate({name:'schema.png',size:1200}),true);
  assert.throws(()=>F.validate({name:'skodlivy.html',size:12}),/Podporujeme/);
  assert.throws(()=>F.validate({name:'program.exe',size:12}),/Podporujeme/);
  assert.throws(()=>F.validate({name:'velky.pdf',size:11*1024*1024}),/10 MB/);
});

test('formulář pro nahrání souboru je výchozí a viditelný bez přepínání',()=>{
  const fs=require('node:fs');
  const html=fs.readFileSync(require('node:path').join(__dirname,'../web/index.html'),'utf8');
  assert.match(html,/<option value="file" selected>/);
  assert.match(html,/<div id="source-file-field" class="upload-picker">/);
  assert.match(html,/id="source-file" type="file"/);
  assert.match(html,/id="source-file-status"/);
});
test('knihovna po výběru souboru doplňuje název a typ a kontroluje uložení',()=>{
  const fs=require('node:fs');
  const js=fs.readFileSync(require('node:path').join(__dirname,'../web/library.js'),'utf8');
  assert.match(js,/function fileChanged\(\)/);
  assert.match(js,/source-file'\)\.addEventListener\('change',fileChanged\)/);
  assert.match(js,/await F\.put\(item\.id,file\)/);
  assert.match(js,/const verify=await F\.get\(item\.id\)/);
});


test('struktura má samostatné předměty a otázky přiřazené ID předmětu',()=>{
  const state=M.newState();
  assert.equal(state.subjects.length,4);
  for(const q of state.questions){
    const s=state.subjects.find(x=>x.id===q.subjectId);
    assert.ok(s);
    assert.equal(q.subject,s.name);
  }
  assert.equal(M.subjectStats(state,state.questions[6].subjectId).questions,1);
  assert.equal(M.subjectStats(state,state.questions[6].subjectId).sources,3);
});
test('samostatný předmět lze založit i bez otázky a uložit v exportu v3',()=>{
  const state=M.newState();
  state.subjects.push({id:'subject-new',name:'Nový maturitní předmět'});
  const exported=JSON.parse(JSON.stringify(state)),restored=M.normalizeState(exported);
  assert.equal(restored.subjects.length,5);
  assert.deepEqual(restored.subjects.find(s=>s.id==='subject-new'),{id:'subject-new',name:'Nový maturitní předmět'});
  assert.equal(M.subjectStats(restored,'subject-new').questions,0);
});
test('starší export v2 migruje do hierarchie bez ztráty zdrojů, poznámek či stavů',()=>{
  const v2={version:2,questions:[
    {id:'q',subject:'Robotika',title:'Snímače',notes:'Poznámka',outline:'Osnova',content:'Výklad',
      materials:'hotovo',learning:'ucim-se'},
    {id:'q2',subject:'Robotika',title:'Pohony',materials:'chybi',learning:'nezacato'}
  ],tasks:[{id:'t',title:'Přečíst',status:'todo'}],sources:[
    {id:'s',title:'Podklad.pdf',kind:'pdf',origin:'učitel',description:'Popis',
      questionIds:['q','q2'],storage:'file',fileName:'Podklad.pdf',fileSize:512,mime:'application/pdf'}
  ]};
  const migrated=M.normalizeState(v2);
  assert.equal(migrated.version,3);
  assert.equal(migrated.subjects.length,1);
  assert.equal(migrated.questions[0].subjectId,migrated.questions[1].subjectId);
  assert.equal(migrated.questions[0].notes,'Poznámka');
  assert.equal(migrated.questions[0].outline,'Osnova');
  assert.equal(migrated.questions[0].content,'Výklad');
  assert.equal(migrated.questions[0].materials,'hotovo');
  assert.deepEqual(migrated.sources[0].questionIds,['q','q2']);
  assert.equal(migrated.sources[0].fileName,'Podklad.pdf');
  assert.equal(migrated.tasks[0].title,'Přečíst');
});
test('přesunutí otázky do jiného předmětu nemění vazby na zdroje',()=>{
  const state=M.newState(),q=state.questions[6];
  const old=q.subjectId,target=state.subjects.find(s=>s.id!==old);
  q.subjectId=target.id;
  const next=M.normalizeState(JSON.parse(JSON.stringify(state)));
  assert.equal(next.questions[6].subjectId,target.id);
  assert.equal(next.questions[6].subject,target.name);
  assert.equal(M.subjectStats(next,target.id).sources,3);
  assert.equal(M.subjectStats(next,old).sources,0);
  assert.equal(next.sources[0].questionIds[0],q.id);
});
test('model v3 nepřijme neexistující předmět ani duplicitní název',()=>{
  const state=M.newState();
  state.questions[0].subjectId='neexistuje';
  assert.throws(()=>M.normalizeState(state),/předmětu/);
  const duplicate=M.newState();
  duplicate.subjects.push({id:'new',name:duplicate.subjects[0].name.toUpperCase()});
  assert.throws(()=>M.normalizeState(duplicate),/duplicitní předmět/);
});
test('přejmenování předmětu se projeví u všech jeho otázek po normalizaci',()=>{
  const state=M.newState(),subject=state.subjects[0];
  subject.name='Nový název předmětu';
  const restored=M.normalizeState(state);
  assert.ok(restored.questions.filter(q=>q.subjectId===subject.id).every(q=>q.subject===subject.name));
});
test('HTML obsahuje dvoukrokovou navigaci a založení otázky pod předmětem',()=>{
  const fs=require('node:fs'),path=require('node:path');
  const html=fs.readFileSync(path.join(__dirname,'../web/index.html'),'utf8');
  assert.match(html,/id="subjects-overview"/);
  assert.match(html,/id="subject-questions" hidden/);
  assert.match(html,/id="form-subject"/);
  assert.match(html,/id="form-question"/);
  assert.doesNotMatch(html,/id="q-subject"/);
  assert.match(html,/data-view="otazky">Předměty a otázky/);
});
