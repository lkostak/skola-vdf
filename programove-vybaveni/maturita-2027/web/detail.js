/* Detail studijní otázky. Veškerý obsah uživatele escapujeme před zobrazením. */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.StudyDetail = api;
})(typeof window !== 'undefined' ? window : null, function () {
  'use strict';
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
    });
  }
  function inline(s) {
    return esc(s)
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');
  }
  function renderMarkdown(value) {
    const lines = String(value || '').split(/\r?\n/);
    let list = false;
    let paragraph = [];
    let html = '';
    function flush() {
      if (paragraph.length) {
        html += '<p>' + paragraph.map(inline).join('<br>') + '</p>';
        paragraph = [];
      }
      if (list) { html += '</ul>'; list = false; }
    }
    for (const line of lines) {
      const t = line.trim();
      if (!t) { flush(); continue; }
      const heading = /^(#{1,3})\s+(.+)$/.exec(t);
      if (heading) {
        flush();
        const level = Math.min(heading[1].length + 1, 4);
        html += '<h' + level + '>' + inline(heading[2]) + '</h' + level + '>';
        continue;
      }
      if (/^[-*]\s+/.test(t)) {
        if (paragraph.length) { html += '<p>' + paragraph.map(inline).join('<br>') + '</p>'; paragraph = []; }
        if (!list) { html += '<ul>'; list = true; }
        html += '<li>' + inline(t.replace(/^[-*]\s+/, '')) + '</li>';
        continue;
      }
      if (list) { html += '</ul>'; list = false; }
      paragraph.push(t);
    }
    flush();
    return html || '<p class="meta">Studijní text zatím není vyplněný. Přidej jej tlačítkem Upravit obsah.</p>';
  }

  function create(config) {
    const M=config.model,Files=config.files;
    const mount=document.getElementById('detail-view');
    let activeId=null;
    const labels={chybi:'Chybí',sbiram:'Shromažďuji',hotovo:'Hotové',nezacato:'Nezačato',
      'ucim-se':'Učím se',umim:'Umím',web:'Web',pdf:'PDF',slides:'Prezentace',video:'Video',text:'Dokument',image:'Obrázek',other:'Jiné'};
    function get(){return config.getState().questions.find(x=>x.id===activeId);}
    function options(keys,current){
      return keys.map(k=>'<option value="'+k+'"'+(k===current?' selected':'')+'>'+labels[k]+'</option>').join('');
    }
    function render() {
      const q=get();
      if(!q){mount.innerHTML='<div class="surface">Otázku se nepodařilo najít. <button class="action ghost" data-detail-back>Zpět</button></div>';return;}
      const sources=(config.getState().sources||[]).filter(s=>s.questionIds.includes(q.id));
      const subjectOptions=config.getState().subjects.map(s=>
        '<option value="'+esc(s.id)+'"'+(q.subjectId===s.id?' selected':'')+'>'+esc(s.name)+'</option>').join('');
      const cards=sources.map(s=>
        '<article class="question-source-card">'+
        '<div class="question-source-info">'+
          '<div class="source-type">'+esc(labels[s.kind]||'Zdroj')+' · '+(s.storage==='file'?'NAHRANÝ SOUBOR':'ODKAZ')+'</div>'+
          '<h4>'+esc(s.title)+'</h4>'+
          (s.origin?'<p>Původ: '+esc(s.origin)+'</p>':'')+
          (s.description?'<p>'+esc(s.description)+'</p>':'')+
        '</div><div class="question-source-actions">'+
        (s.storage==='file'
          ?'<button class="action ghost" type="button" data-file-download="'+esc(s.id)+'">Stáhnout ↓</button>'
          :'<a class="action ghost source-link" rel="noopener noreferrer" target="_blank" href="'+esc(s.url)+'">Otevřít ↗</a>')+
        '<button class="del" type="button" data-unlink-source="'+esc(s.id)+'">Odebrat od otázky</button></div>'+
        '</article>').join('');
      mount.innerHTML=
        '<button class="back-to-list" type="button" data-detail-back>← Otázky předmětu '+esc(q.subject)+'</button>'+
        '<div class="detail-heading"><p class="kicker">'+esc(q.subject)+'</p><h2>'+esc(q.title)+'</h2>'+
        '<p class="detail-caption">Přehled všech materiálů přiřazených k této otázce</p></div>'+
        '<section class="surface detail-source-first"><div class="source-first-top"><div><p class="kicker">01 / Kde se učit</p>'+
        '<h3>Studijní zdroje <span class="count">'+sources.length+'</span></h3>'+
        '<p class="meta">Každý podklad je uložený v knihovně jen jednou. Může být použit u více otázek.</p></div>'+
        '<button type="button" class="action" data-add-source>+ Přidat nebo přiřadit zdroj</button></div>'+
        '<div class="question-source-list">'+(cards||'<p class="empty">K této otázce ještě nejsou přiřazeny žádné zdroje. Přidej soubor, odkaz nebo vyber již existující materiál v knihovně.</p>')+'</div></section>'+
        '<section class="surface detail-status"><label>Stav materiálů <select data-detail-state="materials">'+options(M.MATERIALS,q.materials)+'</select></label>'+
        '<label>Stav naučení <select data-detail-state="learning">'+options(M.LEARNING,q.learning)+'</select></label>'+
        '<p>Stavy vyjadřují přípravu. Zdroje samotné se evidují zvlášť.</p></section>'+
        '<div class="detail-extras">'+
          '<details class="surface study-extra"><summary>Osnova otázky <span class="meta">volitelná</span></summary>'+
            (q.outline?'<div class="study-text">'+renderMarkdown(q.outline)+'</div>':'<p class="meta">Zatím není vytvořená. Osnova může vzniknout až při zpracování zdrojů.</p>')+'</details>'+
          '<details class="surface study-extra"><summary>Studijní text <span class="meta">volitelný</span></summary>'+
            '<div class="study-text">'+renderMarkdown(q.content)+'</div></details>'+
          '<details class="surface study-extra"><summary>Moje poznámky</summary>'+
            '<div class="study-text">'+(q.notes?renderMarkdown(q.notes):'<p class="meta">Zatím žádné poznámky.</p>')+'</div></details>'+
          '<details class="surface study-extra" id="detail-editor"><summary>Upravit otázku, poznámky a texty</summary>'+
          '<form class="editor" id="detail-edit-form">'+
            '<label>Název otázky <input id="detail-title" maxlength="160" required value="'+esc(q.title)+'"></label>'+
            '<label>Předmět <select id="detail-subject" required>'+subjectOptions+'</select></label>'+
            '<label>Osnova (volitelné) <textarea id="detail-outline" maxlength="10000" rows="6">'+esc(q.outline||'')+'</textarea></label>'+
            '<label>Studijní text (volitelné) <textarea id="detail-content" maxlength="45000" rows="14">'+esc(q.content||'')+'</textarea></label>'+
            '<p class="meta">Jednoduché formátování: # nadpis, ## podnadpis, - odrážka, **tučně**.</p>'+
            '<label>Moje poznámky <textarea id="detail-notes" maxlength="10000" rows="7">'+esc(q.notes||'')+'</textarea></label>'+
            '<button type="submit" class="action">Uložit změny</button>'+
          '</form></details>'+
        '</div>';
    }
    mount.addEventListener('click',async event=>{
      if(event.target.closest('[data-detail-back]')){config.back();return;}
      if(event.target.closest('[data-add-source]')){config.addSource(activeId);return;}
      const unlink=event.target.closest('[data-unlink-source]');
      if(unlink){
        const source=(config.getState().sources||[]).find(s=>s.id===unlink.dataset.unlinkSource);
        if(source&&confirm('Odebrat tento zdroj pouze z této otázky? V knihovně zůstane.')){
          source.questionIds=source.questionIds.filter(id=>id!==activeId);
          config.save();render();
        }
      }
      const download=event.target.closest('[data-file-download]');
      if(download){
        const source=(config.getState().sources||[]).find(s=>s.id===download.dataset.fileDownload);
        if(!source)return;
        try{
          const blob=await Files.get(source.id);
          if(!blob)throw new Error('Nahraný soubor není v tomto prohlížeči dostupný. Obnov jej ze zálohy JSON.');
          const url=URL.createObjectURL(blob),a=document.createElement('a');
          a.href=url;a.download=source.fileName;document.body.appendChild(a);a.click();a.remove();
          setTimeout(()=>URL.revokeObjectURL(url),120000);
        }catch(e){alert(e.message);}
      }
    });
    mount.addEventListener('change',event=>{
      const field=event.target.dataset.detailState;
      if(!field)return;
      const q=get();
      if(q&&((field==='materials'&&M.MATERIALS.includes(event.target.value))||
        (field==='learning'&&M.LEARNING.includes(event.target.value)))){
        q[field]=event.target.value;config.save();
      }
    });
    mount.addEventListener('submit',event=>{
      if(event.target.id!=='detail-edit-form')return;
      event.preventDefault();
      const q=get();if(!q)return;
      const title=document.getElementById('detail-title').value.trim().slice(0,160);
      const subjectId=document.getElementById('detail-subject').value;
      const subject=config.getState().subjects.find(s=>s.id===subjectId);
      if(!title||!subject)return;
      q.title=title;q.subject=subject.name;q.subjectId=subject.id;
      if(config.onSubjectChanged)config.onSubjectChanged(subject.id);
      q.outline=document.getElementById('detail-outline').value.slice(0,10000);
      q.content=document.getElementById('detail-content').value.slice(0,45000);
      q.notes=document.getElementById('detail-notes').value.slice(0,10000);
      config.save();render();
    });
    return {open:function(id){activeId=id;config.show();},render};
  }
  return {create,renderMarkdown};
});
