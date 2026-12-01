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
    const M = config.model;
    const mount = document.getElementById('detail-view');
    let activeId = null;
    const labels = {
      chybi:'Chybí',sbiram:'Shromažďuji',hotovo:'Hotové',
      nezacato:'Nezačato','ucim-se':'Učím se',umim:'Umím',
      web:'Web / výklad',pdf:'PDF',slides:'Prezentace',video:'Video',text:'Dokument',other:'Jiné'
    };
    function get() { return config.getState().questions.find(q => q.id === activeId); }
    function selectOptions(keys, current) {
      return keys.map(k => '<option value="' + k + '"' + (k === current ? ' selected' : '') + '>' + labels[k] + '</option>').join('');
    }
    function render() {
      const q = get();
      if (!q) {
        mount.innerHTML = '<div class="surface">Otázku se nepodařilo najít. <button class="action ghost" type="button" data-detail-back>Zpět na katalog</button></div>';
        return;
      }
      const resources = (q.resources || []).map(r =>
        '<li class="resource"><div><span class="resource-kind">' + esc(labels[r.kind] || 'Odkaz') + '</span><a target="_blank" rel="noopener noreferrer" href="' + esc(r.url) + '">' + esc(r.title) + ' ↗</a></div><button type="button" class="del" data-resource-remove="' + esc(r.id) + '" aria-label="Odebrat zdroj ' + esc(r.title) + '">Odebrat</button></li>'
      ).join('');
      mount.innerHTML =
        '<button type="button" class="back-to-list" data-detail-back>← Všechny maturitní otázky</button>' +
        '<div class="detail-heading"><div><p class="kicker">' + esc(q.subject) + '</p><h2>' + esc(q.title) + '</h2><p class="detail-caption">Studijní karta · výklad, zdroje, poznámky a příprava</p></div></div>' +
        '<div class="detail-status surface">' +
          '<label>Materiály <select data-detail-state="materials">' + selectOptions(M.MATERIALS,q.materials) + '</select></label>' +
          '<label>Naučení <select data-detail-state="learning">' + selectOptions(M.LEARNING,q.learning) + '</select></label>' +
          '<p>Dva nezávislé ukazatele. Hotový výklad ještě neznamená naučenou otázku.</p>' +
        '</div>' +
        '<div class="detail-grid">' +
          '<div class="detail-main">' +
            '<article class="surface read-panel"><p class="kicker">Co je potřeba umět</p><h3>Osnova otázky</h3>' +
              (q.outline ? '<div class="study-text">' + renderMarkdown(q.outline) + '</div>' : '<p class="meta">Osnova zatím chybí.</p>') + '</article>' +
            '<article class="surface read-panel"><p class="kicker">Celá látka na jednom místě</p><h3>Studijní text</h3>' +
              '<div class="study-text">' + renderMarkdown(q.content) + '</div></article>' +
            '<article class="surface read-panel"><p class="kicker">Pro vlastní práci</p><h3>Moje poznámky</h3><div class="study-text">' +
              (q.notes ? renderMarkdown(q.notes) : '<p class="meta">Zatím žádné poznámky.</p>') + '</div></article>' +
          '</div>' +
          '<aside class="detail-side">' +
            '<article class="surface"><p class="kicker">Zdroje</p><h3>Studijní materiály</h3>' +
              '<p class="meta">Odkazy na PDF, prezentace, výklady a další podklady. Soubory se zde zatím nenahrávají.</p>' +
              '<ul class="resource-list">' + resources +
                (q.url ? '<li class="resource"><div><span class="resource-kind">Původní odkaz</span><a target="_blank" rel="noopener noreferrer" href="' + esc(q.url) + '">Otevřít podklad ↗</a></div></li>' : '') +
              '</ul>' +
              '<form id="add-resource" class="resource-form">' +
                '<label>Název materiálu <input id="resource-title" maxlength="140" placeholder="Např. Výklad v PDF" required></label>' +
                '<label>Typ materiálu <select id="resource-kind">' + selectOptions(M.RESOURCE_KINDS,'web') + '</select></label>' +
                '<label>Webová adresa <input id="resource-url" type="url" maxlength="1200" placeholder="https://…" required></label>' +
                '<button type="submit" class="action">+ Přidat materiál</button>' +
              '</form></article>' +
            '<article class="surface edit-box"><details id="detail-edit"><summary>Upravit obsah otázky</summary>' +
              '<form id="detail-edit-form" class="editor">' +
                '<label>Název otázky <input id="detail-title" maxlength="160" required value="' + esc(q.title) + '"></label>' +
                '<label>Předmět <input id="detail-subject" maxlength="100" required value="' + esc(q.subject) + '"></label>' +
                '<label>Osnova (jeden bod na řádek) <textarea id="detail-outline" maxlength="10000" rows="8" placeholder="1. Co vysvětlit…">' + esc(q.outline || '') + '</textarea></label>' +
                '<label>Celý studijní text <textarea id="detail-content" maxlength="45000" rows="16" placeholder="# Název&#10;## Kapitola&#10;Výklad…">' + esc(q.content || '') + '</textarea></label>' +
                '<p class="meta">Pro nadpis napiš # nebo ##, pro odrážky použij pomlčku, pro zvýraznění **tučný text**.</p>' +
                '<label>Moje poznámky <textarea id="detail-notes" maxlength="10000" rows="7" placeholder="Moje postřehy a otázky…">' + esc(q.notes || '') + '</textarea></label>' +
                '<button type="submit" class="action">Uložit obsah otázky</button>' +
              '</form></details></article>' +
          '</aside>' +
        '</div>';
      // Dlouhý studijní text je pohodlnější editovat v hlavním širokém sloupci.
      mount.querySelector('.detail-main').appendChild(mount.querySelector('.edit-box'));
    }
    mount.addEventListener('click', event => {
      if (event.target.closest('[data-detail-back]')) {config.back(); return;}
      const remove = event.target.closest('[data-resource-remove]');
      if (!remove) return;
      const q=get();
      const resource=(q && q.resources || []).find(r=>r.id===remove.dataset.resourceRemove);
      if (q && resource && confirm('Odebrat materiál „' + resource.title + '“?')) {
        q.resources=q.resources.filter(r=>r.id!==resource.id);
        config.save();render();
      }
    });
    mount.addEventListener('change', event => {
      const field=event.target.dataset.detailState;
      if (!field) return;
      const q=get();
      if (q && ((field==='materials'&&M.MATERIALS.includes(event.target.value)) ||
                (field==='learning'&&M.LEARNING.includes(event.target.value)))) {
        q[field]=event.target.value;config.save();
      }
    });
    mount.addEventListener('submit', event => {
      const q=get();
      if (!q) return;
      if (event.target.id==='detail-edit-form') {
        event.preventDefault();
        const title=document.getElementById('detail-title').value.trim().slice(0,160);
        const subject=document.getElementById('detail-subject').value.trim().slice(0,100);
        if (!title || !subject) return;
        q.title=title;q.subject=subject;
        q.outline=document.getElementById('detail-outline').value.slice(0,10000);
        q.content=document.getElementById('detail-content').value.slice(0,45000);
        q.notes=document.getElementById('detail-notes').value.slice(0,10000);
        config.save();render();
        return;
      }
      if (event.target.id==='add-resource') {
        event.preventDefault();
        const title=document.getElementById('resource-title').value.trim().slice(0,140);
        const url=M.safeUrl(document.getElementById('resource-url').value);
        const kind=document.getElementById('resource-kind').value;
        if (!title || !url) {alert('Zadej název a platnou HTTP(S) adresu.');return;}
        if (q.resources.length>=25) {alert('K jedné otázce lze přidat nejvýše 25 materiálů.');return;}
        const id='r-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2,7);
        q.resources.push({id,title,url,kind:M.RESOURCE_KINDS.includes(kind)?kind:'web'});
        config.save();render();
      }
    });
    return {open:function(id){activeId=id;config.show();},render};
  }
  return {create,renderMarkdown};
});
