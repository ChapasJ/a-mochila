(() => {
  'use strict';
  const data = Array.isArray(window.RECURSOS) ? window.RECURSOS : [];
  const $ = id => document.getElementById(id);
  const kindNames = {juego: 'Juego', cancion: 'Canción', obradoiro: 'Obradoiro'};
  const state = {type:'todos',query:'',people:'',age:'',time:'',material:'',collection:'',onlySaved:false,sort:'recent'};
  const storageKey='a-mochila-actividades-v1';
  const saved = new Set(loadSaved());
  let toastTimer=null;
  const normalize = value => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const safe = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fact = (name,val) => `<div class="fact"><span class="fact-label">${safe(name)}</span><span class="fact-value">${safe(val)}</span></div>`;
  const list = (items,ordered=true) => `<${ordered?'ol':'ul'} class="detail-list${ordered?'':' plain'}">${items.map(x=>`<li>${safe(x)}</li>`).join('')}</${ordered?'ol':'ul'}>`;
  const fullText = r => normalize([r.titulo,r.id,r.resumen,r.categoria,r.coleccion,...r.materiales,...r.etiquetas].join(' '));

  function loadSaved(){try{const raw=JSON.parse(localStorage.getItem(storageKey)||'[]');return Array.isArray(raw)?raw:[]}catch{return []}}
  function persist(){try{localStorage.setItem(storageKey,JSON.stringify([...saved]))}catch{/* private mode/file origin */}updateSavedCounter()}
  function toast(message){const el=$('toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2100)}
  function syncCounts(){const count=kind=>data.filter(r=>r.tipo===kind).length;$('tabAll').textContent=data.length;$('tabGames').textContent=$('heroGameCount').textContent=count('juego');$('tabSongs').textContent=$('heroSongCount').textContent=count('cancion');$('tabCrafts').textContent=$('heroCraftCount').textContent=count('obradoiro');$('footerYear').textContent=new Date().getFullYear()}
  function updateSavedCounter(){$('savedCount').textContent=saved.size;$('savedDialogCount').textContent=saved.size}
  function toggleSaved(id){if(saved.has(id)){saved.delete(id);toast('Actividad retirada de tu mochila')}else{saved.add(id);toast('Actividad guardada en tu mochila')}persist();render();if($('detailDialog').open)renderDetails(id);if($('savedDialog').open)renderSaved()}

  function filtered(){let items=data.filter(r=>{
    if(state.type!=='todos'&&r.tipo!==state.type)return false;
    if(state.onlySaved&&!saved.has(r.id))return false;
    if(state.query&&!fullText(r).includes(normalize(state.query)))return false;
    if(state.collection&&r.coleccion!==state.collection)return false;
    if(state.people){const n=Number(state.people);if(r.min===null&&r.max===null)return false;if(r.min!==null&&n<r.min)return false;if(r.max!==null&&n>r.max)return false}
    if(state.age&&(r.edadMin===null||r.edadMin>Number(state.age)))return false;
    if(state.time&&(r.minutos===null||r.minutos>Number(state.time)))return false;
    if(state.material){const str=normalize(r.materiales.join(' '));if(state.material==='sin'&&r.materiales.length>0)return false;if(state.material==='papel'&&!/(papel|carton|baraja|carta|periodico)/.test(str))return false;if(state.material==='paracaidas'&&!str.includes('paracaidas'))return false;if(state.material==='pelota'&&!/(pelota|balon)/.test(str))return false}
    return true;
  });
    if(state.sort==='az')items.sort((a,b)=>a.titulo.localeCompare(b.titulo,'es'));
    else if(state.sort==='young')items.sort((a,b)=>(a.edadMin??99)-(b.edadMin??99)||a.titulo.localeCompare(b.titulo,'es'));
    else if(state.sort==='id')items.sort((a,b)=>a.id.localeCompare(b.id,'es',{numeric:true}));
    else items.reverse();
    return items;
  }
  function render(){
    const items=filtered();
    $('resourceGrid').innerHTML=items.map(cardHtml).join('');
    $('resultsText').innerHTML=`<strong>${items.length}</strong> ${items.length===1?'actividad encontrada':'actividades encontradas'}`;
    $('emptyState').hidden=items.length>0;
    $('resourceGrid').hidden=items.length===0;
    document.querySelectorAll('.tab').forEach(el=>{const active=el.dataset.type===state.type;el.classList.toggle('active',active);el.setAttribute('aria-pressed',String(active))});
    $('favoritesToggle').setAttribute('aria-pressed',String(state.onlySaved));
    const pills=[];
    if(state.collection)pills.push(`Colección: ${state.collection}`);
    if(state.query)pills.push(`Buscar: ${state.query}`);
    if(state.people)pills.push(`${state.people} participantes`);
    if(state.age)pills.push(`Edad: ${state.age} años`);
    if(state.time)pills.push(`Máx. ${state.time} min`);
    if(state.material)pills.push({sin:'Sin materiales',papel:'Papel / cartón',paracaidas:'Paracaídas',pelota:'Pelota'}[state.material]);
    if(state.onlySaved)pills.push('Solo guardados');
    $('activeFilters').innerHTML=pills.map(p=>`<span class="filter-pill">${safe(p)}</span>`).join('');
  }
  function cardHtml(r){
    const isSaved=saved.has(r.id);const kind=kindNames[r.tipo];
    const tags=[...(r.coleccion?[r.coleccion]:[]),...r.etiquetas].slice(0,3);
    const photo=r.imagen?`<img class="resource-photo" src="${safe(r.imagen)}" alt="Fotografía del recurso ${safe(r.titulo)}" loading="lazy">`:'';
    const people=r.participantes;
    return `<article class="resource-card type-${safe(r.tipo)}">${photo}<div class="resource-card-body"><div class="card-kicker"><span class="type-mark"></span>${safe(kind)} · ${safe(r.id.split(' ')[1])} · ${safe(r.categoria)}</div><div class="card-topline"><h3 class="card-title">${safe(r.titulo)}</h3><button type="button" class="save-small${isSaved?' saved':''}" data-save="${safe(r.id)}" aria-label="${isSaved?'Quitar de':'Guardar en'} mi mochila: ${safe(r.titulo)}" aria-pressed="${isSaved}">${isSaved?'♥':'♡'}</button></div><p class="card-summary">${safe(r.resumen)}</p><div class="card-metadata"><span>◷ ${safe(r.duracion)}</span><span>♧ ${safe(people)}</span></div><div class="card-tags">${tags.map(t=>`<span class="card-tag">${safe(t)}</span>`).join('')}</div><button type="button" class="card-cta" data-open="${safe(r.id)}" aria-label="Abrir ficha de ${safe(r.titulo)}">Ver ficha completa <span aria-hidden="true">↗</span></button></div></article>`;
  }
  const figureNames={R:'Rombo rojo',H:'Hexágono azul',T:'Triángulo amarillo',E:'Estrella morada',Q:'Cuadrado rosa',C:'Círculo verde'};
  const figureSvg={
    R:'<polygon points="20,2 38,20 20,38 2,20" fill="#d94c43"/>',
    H:'<polygon points="11,3 29,3 39,20 29,37 11,37 1,20" fill="#3e579d"/>',
    T:'<polygon points="20,2 39,37 1,37" fill="#e9b23a"/>',
    E:'<polygon points="20,1 25,14 39,15 28,24 32,39 20,30 8,39 12,24 1,15 15,14" fill="#853f73"/>',
    Q:'<rect x="3" y="3" width="34" height="34" fill="#ce438c"/>',
    C:'<circle cx="20" cy="20" r="18" fill="#3b9c5a"/>'
  };
  function renderPuzzleCards(pruebas){
    const figures=seq=>[...seq].map(k=>`<span class="enigma-figure" title="${safe(figureNames[k])}" aria-label="${safe(figureNames[k])}"><svg viewBox="0 0 40 40" width="30" height="30" role="img" aria-hidden="true">${figureSvg[k]||''}</svg></span>`).join('');
    return `<section class="detail-section enigma-section"><h3>Las 14 tarjetas</h3><p class="enigma-intro">Cada prueba contiene un enigma y seis figuras que deben recordarse de izquierda a derecha. Las soluciones están ocultas para no desvelarlas a los participantes.</p><div class="enigma-grid">${pruebas.map(p=>`<article class="enigma-card"><div class="enigma-card-head"><strong>ENIGMA ${p.numero}</strong><span>${safe(p.tipo)}</span></div><p class="enigma-question">${safe(p.enunciado)}</p><div class="enigma-shapes" role="group" aria-label="Secuencia de figuras de la prueba ${p.numero}">${figures(p.figuras)}</div><details class="enigma-answer"><summary>Ver respuesta y control del monitor</summary><p>${safe(p.solucion)}</p><p><strong>Secuencia:</strong> ${[...p.figuras].map(x=>figureNames[x]).join(' · ')}</p></details><details class="enigma-original"><summary>Ver tarjeta fotografiada</summary><img src="${safe(p.imagen)}" loading="lazy" alt="Fotografía original del enigma ${p.numero}, con enunciado y figuras geométricas"></details></article>`).join('')}</div></section>`;
  }
  function renderRoleCards(roles){
    return `<section class="detail-section"><h3>Tabla de roles: ¿a quién puede capturar cada personaje?</h3><p class="enigma-intro">Las capturas son simbólicas y se resuelven comparando las tarjetas.</p><div class="role-grid">${roles.map(r=>`<div class="role-card"><strong>${safe(r.nombre)}</strong><span>Puede capturar a:</span><p>${r.captura.map(safe).join(' · ')}</p></div>`).join('')}</div><details class="details-accordion"><summary>Ver la hoja de reglas</summary><img src="assets/hechicero-reglas.webp" alt="Fotografía de las reglas y tabla de roles de Hechicero" style="width:100%;height:auto;border-radius:10px;margin-top:12px"></details></section>`;
  }
  function renderDetails(id){
    const r=data.find(r=>r.id===id);
    if(!r)return false;
    const addBtn=`<button type="button" class="button primary" data-save="${safe(r.id)}">${saved.has(r.id)?'♥ Quitar de mi mochila':'♡ Guardar en mi mochila'}</button>`;
    const copyBtn=`<button type="button" class="button secondary" data-copy="${safe(r.id)}">Copiar enlace ↗</button>`;
    const detailFacts=fact('Edad',r.edad)+fact('Participantes',r.participantes)+fact('Duración',r.duracion)+fact('Espacio',r.espacio)+fact('Materiales',r.materiales.length?r.materiales.join(' · '):'No se necesitan')+fact('Temática',r.coleccion||r.categoria);
    let body=`<div class="detail-overline">${safe(r.id)} · ${safe(kindNames[r.tipo])} · ${safe(r.categoria)}</div><h2 class="detail-hero-title" id="detailTitle">${safe(r.titulo)}</h2><p class="detail-lead">${safe(r.resumen)}</p>`;
    if(r.imagen)body+=`<img class="detail-photo" src="${safe(r.imagen)}" alt="Fotografía del recurso ${safe(r.titulo)}">`;
    body+=`<div class="detail-facts">${detailFacts}</div>`;
    if(typeof r.enlace==='string'&&/^https:\/\/[a-z0-9.-]+\//i.test(r.enlace))body+=`<section class="detail-section"><h3>Escuchar la canción</h3><p><a class="text-link" href="${safe(r.enlace)}" target="_blank" rel="noopener noreferrer">${safe(r.enlaceTexto||'Abrir interpretación original')} ↗</a></p></section>`;
    if(r.letra)body+=`<section class="detail-section"><h3>Letra de la canción</h3><div class="detail-lyrics">${safe(r.letra)}</div></section>`;
    if(r.pasos.length)body+=`<section class="detail-section"><h3>${r.tipo==='obradoiro'?'Elaboración':'Cómo se realiza'}</h3>${list(r.pasos)}</section>`;
    if(r.gestos.length)body+=`<section class="detail-section"><h3>Gestos y movimientos</h3>${list(r.gestos,false)}</section>`;
    if(Array.isArray(r.pruebas)&&r.pruebas.length)body+=renderPuzzleCards(r.pruebas);
    if(Array.isArray(r.roles)&&r.roles.length)body+=renderRoleCards(r.roles);
    if(r.variantes.length)body+=`<details class="details-accordion"><summary>Variantes y adaptaciones (${r.variantes.length})</summary>${list(r.variantes,false)}</details>`;
    if(r.objetivos.length)body+=`<details class="details-accordion"><summary>Objetivos educativos</summary>${list(r.objetivos,false)}</details>`;
    if(r.observaciones.length)body+=`<section class="detail-section"><h3>Observaciones y seguridad</h3>${list(r.observaciones,false)}</section>`;
    body+=`<div class="detail-actions">${addBtn}${copyBtn}</div>`;
    $('detailContent').innerHTML=body;
    return true;
  }
  function openDetail(id,pushHash=true){
    if(!renderDetails(id))return;
    const dlg=$('detailDialog');
    if(!dlg.open)dlg.showModal();
    dlg.scrollTop=0;
    if(pushHash){const h='#ficha='+encodeURIComponent(id);if(location.hash!==h)history.pushState(null,'',h)}
  }
  function clearFichaHash(){if(!location.hash.startsWith('#ficha='))return;const base=location.pathname+location.search||location.href.split('#')[0];try{history.replaceState(null,'',base)}catch{/* some restricted preview origins prohibit history rewrites */}}
  function closeDetail(pushHash=true){if($('detailDialog').open)$('detailDialog').close();if(pushHash)clearFichaHash()}
  function syncHash(){const h=location.hash;if(h.startsWith('#ficha=')){let id;try{id=decodeURIComponent(h.slice(7))}catch{return}openDetail(id,false)}else if($('detailDialog').open)closeDetail(false)}
  function toggleFavoritesView(force){state.onlySaved=typeof force==='boolean'?force:!state.onlySaved;render();$('catalogo').scrollIntoView({behavior:'smooth'})}
  function reset(){Object.assign(state,{type:'todos',query:'',people:'',age:'',time:'',material:'',collection:'',onlySaved:false,sort:'recent'});['searchInput','groupFilter','ageFilter','timeFilter','materialFilter'].forEach(id=>$(id).value='');$('sortFilter').value='recent';render()}
  function renderSaved(){
    const items=data.filter(r=>saved.has(r.id));$('savedDialogCount').textContent=items.length;
    $('savedList').innerHTML=items.length?items.map(r=>`<div class="saved-row"><div><div class="saved-row-name">${safe(r.titulo)}</div><div class="saved-row-code">${safe(r.id)} · ${safe(r.duracion)}</div></div><div class="saved-row-actions"><button type="button" data-open="${safe(r.id)}">Ver ficha</button><button type="button" data-save="${safe(r.id)}" aria-label="Retirar ${safe(r.titulo)}">Quitar</button></div></div>`).join(''):'<div class="saved-placeholder">Todavía no has guardado ninguna actividad. Pulsa ♡ en cualquier ficha para añadirla aquí.</div>';
    $('exportSaved').disabled=!items.length;$('clearSaved').disabled=!items.length;
  }
  function openSaved(){renderSaved();$('savedDialog').showModal()}
  function downloadSaved(){const items=data.filter(r=>saved.has(r.id));if(!items.length)return;const txt='MI MOCHILA — SELECCIÓN DE ACTIVIDADES\n\n'+items.map((r,i)=>`${i+1}. ${r.titulo} (${r.id})\nTipo: ${kindNames[r.tipo]}\nEdad: ${r.edad} · Participantes: ${r.participantes} · Duración: ${r.duracion}\nMateriales: ${r.materiales.join(', ')||'Ninguno'}\n\n${r.pasos.map((s,j)=>`${j+1}) ${s}`).join('\n')}${r.letra?'\n\nLetra:\n'+r.letra:''}`).join('\n\n---\n\n')+'\n\nCatálogo A Mochila — uso personal.\n';const url=URL.createObjectURL(new Blob([txt],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='mi-mochila-actividades.txt';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1200);toast('Selección exportada')}
  async function copyLink(id){const url=location.href.split('#')[0]+'#ficha='+encodeURIComponent(id);try{await navigator.clipboard.writeText(url);toast('Enlace copiado')}catch{const field=document.createElement('textarea');field.value=url;document.body.appendChild(field);field.select();try{document.execCommand('copy');toast('Enlace copiado')}catch{toast('No ha sido posible copiar el enlace')}field.remove()}}
  function wire(){
    $('searchInput').addEventListener('input',e=>{state.query=e.target.value;render()});
    for(const [id,key] of [['groupFilter','people'],['ageFilter','age'],['timeFilter','time'],['materialFilter','material'],['sortFilter','sort']])$(id).addEventListener('change',e=>{state[key]=e.target.value;render()});
    $('resetFilters').addEventListener('click',reset);$('emptyReset').addEventListener('click',reset);
    document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>{state.type=b.dataset.type;state.collection='';render()}));
    document.querySelectorAll('[data-collection]').forEach(b=>b.addEventListener('click',()=>{reset();state.collection=b.dataset.collection;state.type=['Paracaídas','Orientación y exploración'].includes(state.collection)?'juego':'obradoiro';render();$('catalogo').scrollIntoView({behavior:'smooth'})}));
    $('favoritesToggle').addEventListener('click',()=>toggleFavoritesView());
    $('surpriseBtn').addEventListener('click',()=>{const r=data[Math.floor(Math.random()*data.length)];if(r)openDetail(r.id)});
    $('savedHeader').addEventListener('click',openSaved);$('closeSaved').addEventListener('click',()=>$('savedDialog').close());
    $('closeDialog').addEventListener('click',()=>closeDetail());
    $('exportSaved').addEventListener('click',downloadSaved);
    $('clearSaved').addEventListener('click',()=>{if(!saved.size)return;if(!confirm('¿Vaciar tu selección de actividades?'))return;saved.clear();persist();renderSaved();render();toast('Mochila vaciada')});
    document.addEventListener('click',e=>{const saveBtn=e.target.closest('[data-save]');if(saveBtn){toggleSaved(saveBtn.dataset.save);return}const openBtn=e.target.closest('[data-open]');if(openBtn){$('savedDialog').close();openDetail(openBtn.dataset.open);return}const copyBtn=e.target.closest('[data-copy]');if(copyBtn){copyLink(copyBtn.dataset.copy)}});
    document.querySelectorAll('dialog').forEach(dlg=>{dlg.addEventListener('click',e=>{if(e.target===dlg){if(dlg===$('detailDialog'))closeDetail();else dlg.close()}})});
    $('detailDialog').addEventListener('close',clearFichaHash);
    window.addEventListener('popstate',syncHash);window.addEventListener('hashchange',syncHash);
    document.addEventListener('keydown',e=>{if(e.key==='/'&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)&&!$('detailDialog').open&&!$('savedDialog').open){e.preventDefault();$('searchInput').focus()}});
  }
  syncCounts();updateSavedCounter();render();wire();syncHash();
})();
