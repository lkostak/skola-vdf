/* Knihovna zdrojů: nahrání/odkaz, označení a více vazeb na maturitní otázky. */
(function(root,factory){
  const api=factory();
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  if(root)root.SourceLibrary=api;
})(typeof window!=='undefined'?window:null,function(){
  'use strict';
  const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'}[c]));
  const LABELS={web:'Web',pdf:'PDF',slides:'Prezentace',video:'Video',text:'Dokument',image:'Obrázek',other:'Jiné'};
  const uid=()=> 'src-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,9);
  function create(config){
    const $=id=>document.getElementById(id);
    const M=config.model,F=config.files;
    let preselectedId=null, filter='';
    function choices(selected){
      const ids=new Set(selected||[]);
      return config.getState().questions.map(q=>'<label class="bind-check"><input type="checkbox" value="'+esc(q.id)+'"'+(ids.has(q.id)?' checked':'')+'><span>'+esc(q.subject)+' · '+esc(q.title)+'</span></label>').join('') || '<p class="meta">Zatím nejsou založeny žádné otázky.</p>';
    }
    function checkValues(container){
      return Array.from(container.querySelectorAll('input[type="checkbox"]:checked')).map(x=>x.value);
    }
    function kindOptions(){
      return M.RESOURCE_KINDS.map(k=>'<option value="'+k+'">'+LABELS[k]+'</option>').join('');
    }
    function renderChoices(){
      const container=$('source-questions');
      container.innerHTML=choices(preselectedId?[preselectedId]:[]);
    }
    function typeView(){
      const type=$('source-storage').value;
      $('source-link-field').hidden=type!=='link';
      $('source-file-field').hidden=type!=='file';
      $('source-url').required=type==='link';
      $('source-file').required=type==='file';
    }
    function sourceCard(s){
      const qmap=new Map(config.getState().questions.map(q=>[q.id,q]));
      const badges=s.questionIds.map(id=>qmap.get(id)).filter(Boolean).map(q=>
        '<span class="source-tag">'+esc(q.subject)+' · '+esc(q.title)+'</span>').join('');
      return '<article class="surface source-card">' +
        '<div class="source-main"><div class="source-type">'+esc(LABELS[s.kind]||'Zdroj')+' · '+(s.storage==='file'?'NAHRANÝ SOUBOR':'WEBOVÝ ODKAZ')+'</div>'+
        '<h3>'+esc(s.title)+'</h3>'+
        (s.origin?'<p class="source-origin">Původ: '+esc(s.origin)+'</p>':'')+
        (s.description?'<p class="source-description">'+esc(s.description)+'</p>':'')+
        '<div class="source-tags">'+(badges||'<span class="source-tag unassigned">Zatím nepřiřazeno</span>')+'</div></div>'+
        '<div class="source-actions">'+
        (s.storage==='file'?'<button type="button" class="action ghost" data-download-source="'+esc(s.id)+'">Stáhnout soubor ↓</button>':
        '<a class="action ghost source-link" rel="noopener noreferrer" target="_blank" href="'+esc(s.url)+'">Otevřít zdroj ↗</a>')+
        '<details class="source-manage"><summary>Upravit popis a přiřazení</summary>'+
        '<form class="source-edit" data-edit-source="'+esc(s.id)+'">'+
        '<label>Název<input name="title" maxlength="180" required value="'+esc(s.title)+'"></label>'+
        '<label>Typ<select name="kind">'+M.RESOURCE_KINDS.map(k=>'<option value="'+k+'"'+(s.kind===k?' selected':'')+'>'+LABELS[k]+'</option>').join('')+'</select></label>'+
        '<label>Původ<input name="origin" maxlength="180" value="'+esc(s.origin)+'"></label>'+
        '<label>Popis<textarea name="description" rows="3" maxlength="2000">'+esc(s.description)+'</textarea></label>'+
        '<p class="small-head">Přiřadit k otázkám</p><div class="binding-options">'+choices(s.questionIds)+'</div>'+
        '<button type="submit" class="action">Uložit změny</button></form></details>'+
        '<button type="button" class="del" data-delete-source="'+esc(s.id)+'">Odstranit zdroj</button>'+
        '</div></article>';
    }
    function render(){
      const state=config.getState(), all=state.sources||[];
      const search=($('source-search').value||'').trim().toLocaleLowerCase('cs');
      const filtered=all.filter(s=>(s.title+' '+s.description+' '+s.origin+' '+s.kind).toLocaleLowerCase('cs').includes(search)&&
        (!filter||s.questionIds.includes(filter)));
      $('source-stats').textContent=all.length+' zdrojů v knihovně · '+all.filter(s=>!s.questionIds.length).length+' bez přiřazení';
      $('source-list').innerHTML=filtered.length?filtered.map(sourceCard).join(''):
        '<p class="empty">Pro tento výběr jsme nenašli žádný zdroj. Přidej první materiál nahoře.</p>';
      renderChoices();
      typeView();
    }
    function openForQuestion(id){
      preselectedId=id;
      $('source-search').value='';
      filter='';
      config.show();
      $('source-form').scrollIntoView({behavior:'smooth',block:'start'});
    }
    async function addSource(event){
      event.preventDefault();
      const state=config.getState();
      if(state.sources.length>=1000){alert('Limit pilotu je 1000 zdrojů.');return;}
      const title=$('source-title').value.trim().slice(0,180);
      const kind=$('source-kind').value,storage=$('source-storage').value;
      const origin=$('source-origin').value.trim().slice(0,180);
      const description=$('source-description').value.trim().slice(0,2000);
      const questionIds=checkValues($('source-questions'));
      const id=uid();
      const item={id,title,kind,storage,origin,description,questionIds,url:'',fileName:'',fileSize:0,mime:''};
      if(!title)return;
      if(storage==='link'){
        item.url=M.safeUrl($('source-url').value);
        if(!item.url){alert('Zadej platný odkaz začínající http:// nebo https://.');return;}
      }else{
        const file=$('source-file').files[0];
        try{
          F.validate(file);
          item.fileName=file.name.slice(0,200);item.fileSize=file.size;item.mime=file.type||'application/octet-stream';
          await F.put(item.id,file);
        }catch(e){alert('Soubor se nepodařilo uložit: '+e.message);return;}
      }
      state.sources.push(item);
      config.save();
      preselectedId=null;
      $('source-form').reset();
      render();
      config.refresh();
      $('source-notice').textContent='Zdroj „'+item.title+'“ byl přidán do knihovny.';
    }
    $('source-storage').addEventListener('change',typeView);
    $('source-form').addEventListener('submit',addSource);
    $('source-search').addEventListener('input',render);
    $('source-list').addEventListener('submit',event=>{
      const form=event.target.closest('[data-edit-source]');
      if(!form)return;event.preventDefault();
      const s=config.getState().sources.find(x=>x.id===form.dataset.editSource);
      if(!s)return;
      const data=new FormData(form);
      const title=String(data.get('title')||'').trim().slice(0,180);
      if(!title)return;
      s.title=title;s.kind=M.RESOURCE_KINDS.includes(data.get('kind'))?data.get('kind'):'other';
      s.origin=String(data.get('origin')||'').trim().slice(0,180);
      s.description=String(data.get('description')||'').trim().slice(0,2000);
      s.questionIds=checkValues(form.querySelector('.binding-options'));
      config.save();render();config.refresh();
      $('source-notice').textContent='Změny zdroje byly uloženy.';
    });
    $('source-list').addEventListener('click',async event=>{
      const download=event.target.closest('[data-download-source]');
      const remove=event.target.closest('[data-delete-source]');
      if(download){
        const s=config.getState().sources.find(x=>x.id===download.dataset.downloadSource);
        if(!s)return;
        try{
          const blob=await F.get(s.id);
          if(!blob)throw new Error('Soubor v tomto prohlížeči chybí. Obnov jej ze zálohy JSON.');
          const url=URL.createObjectURL(blob), a=document.createElement('a');
          a.href=url;a.download=s.fileName||'soubor';document.body.appendChild(a);a.click();a.remove();
          setTimeout(()=>URL.revokeObjectURL(url),120000);
        }catch(e){alert(e.message);}
      }
      if(remove){
        const state=config.getState(),s=state.sources.find(x=>x.id===remove.dataset.deleteSource);
        if(!s||!confirm('Opravdu odstranit zdroj „'+s.title+'“ z knihovny i ze všech přiřazených otázek?'))return;
        state.sources=state.sources.filter(x=>x.id!==s.id);
        config.save();render();config.refresh();
        if(s.storage==='file')F.remove(s.id).catch(()=>alert('Položka byla odstraněna, ale soubor se nepodařilo uvolnit z tohoto prohlížeče.'));
      }
    });
    return {render,openForQuestion};
  }
  return {create};
});
