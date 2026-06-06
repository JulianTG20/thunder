/* THUNDER — Tienda: filtros, orden y render dinámico */
(function(){
  const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>Array.from(c.querySelectorAll(s));
  const params = new URLSearchParams(location.search);

  const state = {
    cats: new Set(params.get('cat') ? [params.get('cat')] : []),
    sizes: new Set(),
    price: 'all',
    q: (params.get('q')||'').toLowerCase().trim(),
    sort: 'rel',
  };

  const ALL_SIZES = ['XS','S','M','L','XL','XXL','Única'];

  function matches(p){
    if(state.cats.size && !state.cats.has(p.cat)) return false;
    if(state.sizes.size && !p.sizes.some(s=>state.sizes.has(s))) return false;
    if(state.q && !(p.name.toLowerCase().includes(state.q)||p.catLabel.toLowerCase().includes(state.q))) return false;
    if(state.price==='lt100' && !(p.price<100000)) return false;
    if(state.price==='100-200' && !(p.price>=100000&&p.price<=200000)) return false;
    if(state.price==='gt200' && !(p.price>200000)) return false;
    return true;
  }
  function sortList(list){
    const s=state.sort;
    if(s==='price-asc') return list.sort((a,b)=>a.price-b.price);
    if(s==='price-desc') return list.sort((a,b)=>b.price-a.price);
    if(s==='rating') return list.sort((a,b)=>b.rating-a.rating);
    if(s==='new') return list.sort((a,b)=>(b.badge==='Nuevo')-(a.badge==='Nuevo'));
    return list; // relevancia = orden original
  }

  function render(){
    const list = sortList(window.PRODUCTS.filter(matches));
    const grid = $('#shopGrid');
    grid.innerHTML = list.length
      ? list.map(p=>window.THUNDER_cardHTML(p)).join('')
      : `<div class="empty-state" style="grid-column:1/-1">
          <svg viewBox="0 0 24 24" fill="none" stroke="#0B0B0B" stroke-width="1.4"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
          <h3 style="font-family:var(--display);text-transform:uppercase;font-size:1.6rem">Sin resultados</h3>
          <p style="color:var(--muted)">Prueba quitar algún filtro o explora toda la tienda.</p>
          <button class="btn btn--solid" id="clearAll" style="margin-top:1rem"><span>Limpiar filtros</span></button>
        </div>`;
    $('#resultCount').textContent = list.length;
    renderChips();
    // reveal inmediato
    $$('[data-reveal]',grid).forEach(e=>e.classList.add('in'));
  }

  function renderChips(){
    const host = $('#activeChips'); if(!host) return;
    const chips=[];
    state.cats.forEach(c=>{ const lbl=window.CATEGORIES.find(x=>x.key===c); chips.push(['cat',c,lbl?lbl.label:c]); });
    state.sizes.forEach(s=>chips.push(['size',s,'Talla '+s]));
    if(state.price!=='all'){ const m={lt100:'Menos de $100.000','100-200':'$100.000 – $200.000',gt200:'Más de $200.000'}; chips.push(['price',state.price,m[state.price]]); }
    if(state.q) chips.push(['q',state.q,'“'+state.q+'”']);
    host.innerHTML = chips.length
      ? chips.map(c=>`<span class="chip">${c[2]}<button data-chip-type="${c[0]}" data-chip-val="${c[1]}" aria-label="Quitar">✕</button></span>`).join('')
        + `<button class="link-underline" id="clearChips" style="align-self:center">Limpiar todo</button>`
      : '';
  }

  function buildFilters(){
    // categorías con conteo
    const cg=$('#fCats');
    cg.innerHTML = window.CATEGORIES.map(c=>{
      const n=window.PRODUCTS.filter(p=>p.cat===c.key).length;
      const checked = state.cats.has(c.key)?'checked':'';
      return `<label class="filter-opt"><input type="checkbox" data-cat="${c.key}" ${checked}>${c.label}<span class="count">${n}</span></label>`;
    }).join('');
    // tallas
    $('#fSizes').innerHTML = ALL_SIZES.map(s=>`<span class="size-chip" data-size="${s}">${s}</span>`).join('');
  }

  function syncUI(){
    $$('#fCats input').forEach(i=>i.checked=state.cats.has(i.dataset.cat));
    $$('#fSizes .size-chip').forEach(c=>c.classList.toggle('active',state.sizes.has(c.dataset.size)));
    $$('#fPrice input').forEach(i=>i.checked=(i.value===state.price));
  }

  document.addEventListener('DOMContentLoaded',()=>{
    buildFilters();
    $$('#fPrice input').forEach(i=>{ if(i.value===state.price) i.checked=true; });
    syncUI(); render();

    // título según categoría
    if(state.cats.size===1){
      const c=window.CATEGORIES.find(x=>x.key===[...state.cats][0]);
      if(c){ $('#shopTitle').textContent=c.label; document.title=`${c.label} | Thunder`; }
    }

    // eventos filtros
    $('#fCats').addEventListener('change',e=>{ const cb=e.target.closest('[data-cat]'); if(!cb)return;
      cb.checked?state.cats.add(cb.dataset.cat):state.cats.delete(cb.dataset.cat); render(); });
    $('#fSizes').addEventListener('click',e=>{ const ch=e.target.closest('[data-size]'); if(!ch)return;
      const s=ch.dataset.size; state.sizes.has(s)?state.sizes.delete(s):state.sizes.add(s); ch.classList.toggle('active'); render(); });
    $('#fPrice').addEventListener('change',e=>{ if(e.target.name==='price'){ state.price=e.target.value; render(); } });
    $('#sortSelect').addEventListener('change',e=>{ state.sort=e.target.value; render(); });

    // chips / limpiar
    $('#activeChips').addEventListener('click',e=>{
      if(e.target.id==='clearChips'){ clearAll(); return; }
      const b=e.target.closest('[data-chip-type]'); if(!b)return;
      const t=b.dataset.chipType,v=b.dataset.chipVal;
      if(t==='cat')state.cats.delete(v); if(t==='size')state.sizes.delete(v);
      if(t==='price')state.price='all'; if(t==='q')state.q='';
      syncUI(); render();
    });
    document.addEventListener('click',e=>{ if(e.target.id==='clearAll'){ clearAll(); } });

    // toggle filtros móvil
    const toggle=$('#filterToggle'), panel=$('#filtersPanel');
    if(toggle){ toggle.addEventListener('click',()=>panel.classList.add('open'));
      $('#filtersClose').addEventListener('click',()=>panel.classList.remove('open')); }

    function clearAll(){ state.cats.clear(); state.sizes.clear(); state.price='all'; state.q='';
      $('#shopTitle').textContent='Toda la tienda'; syncUI(); render(); }
  });
})();
