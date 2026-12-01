/* Lokální binární úložiště v IndexedDB. Nikdy neposílá soubory na server. */
(function(root,factory){
  const api=factory();
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  if(root)root.PilotFiles=api;
})(typeof window!=='undefined'?window:null,function(){
  'use strict';
  const DB='maturita-2027-zdroje-v1', TABLE='files', MAX_FILE=10*1024*1024;
  const EXTENSIONS=/\.(pdf|ppt|pptx|doc|docx|txt|md|png|jpg|jpeg|webp|csv|xls|xlsx|odt|odp)$/i;
  function validate(file){
    if(!file||!file.name||!EXTENSIONS.test(file.name))
      throw new Error('Podporujeme PDF, PPT/PPTX, DOC/DOCX, TXT, obrázky, CSV a kancelářské soubory.');
    if(file.size>MAX_FILE)throw new Error('Prototyp umožňuje nejvýše 10 MB na soubor.');
    return true;
  }
  function db(){
    return new Promise((resolve,reject)=>{
      if(typeof indexedDB==='undefined') {reject(new Error('Tento prohlížeč nepodporuje místní ukládání souborů.'));return;}
      const req=indexedDB.open(DB,1);
      req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(TABLE))req.result.createObjectStore(TABLE);};
      req.onerror=()=>reject(req.error||new Error('Databázi nelze otevřít.'));
      req.onsuccess=()=>resolve(req.result);
      req.onblocked=()=>reject(new Error('Databáze je otevřená v jiné kartě.'));
    });
  }
  async function transact(mode,method,key,value){
    const database=await db();
    return new Promise((resolve,reject)=>{
      let finished=false,result;
      const tx=database.transaction(TABLE,mode),store=tx.objectStore(TABLE);
      const req=method==='put'?store.put(value,key):method==='delete'?store.delete(key):store.get(key);
      req.onsuccess=()=>{result=req.result;};
      req.onerror=()=>{};
      tx.oncomplete=()=>{finished=true;database.close();resolve(result);};
      tx.onerror=()=>{if(!finished){database.close();reject(tx.error||new Error('Uložení souboru selhalo.'));}};
      tx.onabort=()=>{if(!finished){database.close();reject(tx.error||new Error('Ukládání bylo přerušeno.'));}};
    });
  }
  const put=(id,blob)=>transact('readwrite','put',id,blob);
  const get=id=>transact('readonly','get',id);
  const remove=id=>transact('readwrite','delete',id);
  function toBase64(blob){
    return new Promise((resolve,reject)=>{
      const reader=new FileReader();
      reader.onload=()=>resolve(String(reader.result).split(',')[1]||'');
      reader.onerror=()=>reject(new Error('Soubor nelze přečíst.'));
      reader.readAsDataURL(blob);
    });
  }
  function fromBase64(encoded,mime){
    if(typeof encoded!=='string'||encoded.length>15*1024*1024||!/^([A-Za-z0-9+/]{4})*([A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(encoded))
      throw new Error('Neplatná nebo příliš velká data souboru v záloze.');
    const bytes=atob(encoded),parts=[];
    for(let i=0;i<bytes.length;i+=65536){
      const segment=bytes.slice(i,i+65536),buf=new Uint8Array(segment.length);
      for(let j=0;j<segment.length;j++)buf[j]=segment.charCodeAt(j);
      parts.push(buf);
    }
    return new Blob(parts,{type:typeof mime==='string'?mime.slice(0,120):''});
  }
  async function packageBackup(state){
    const attachments={};
    for(const s of state.sources||[]){
      if(s.storage!=='file')continue;
      const blob=await get(s.id);
      if(!blob)throw new Error('Soubor „'+s.fileName+'“ chybí v tomto prohlížeči. Záloha by nebyla úplná.');
      attachments[s.id]={mime:blob.type||s.mime||'',data:await toBase64(blob)};
    }
    return Object.assign({},state,{attachments});
  }
  async function restoreFiles(raw,state){
    const attachments=raw&&raw.attachments;
    const fileSources=(state.sources||[]).filter(s=>s.storage==='file');
    if(!fileSources.length)return;
    if(!attachments||typeof attachments!=='object')throw new Error('Záloha neobsahuje binární soubory.');
    const decoded=[];
    for(const s of fileSources){
      const record=attachments[s.id];
      if(!record||typeof record!=='object')throw new Error('V záloze chybí soubor „'+s.fileName+'“.');
      const blob=fromBase64(record.data,record.mime||s.mime);
      if(blob.size!==s.fileSize||blob.size>MAX_FILE)throw new Error('Nesouhlasí velikost souboru „'+s.fileName+'“.');
      decoded.push([s.id,blob]);
    }
    for(const [id,blob] of decoded)await put(id,blob);
  }
  return {validate,put,get,remove,packageBackup,restoreFiles,MAX_FILE};
});
