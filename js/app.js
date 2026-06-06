/* =====================================================================
   THUNDER — Lógica de interfaz: carrito, drawer, filtros, UI
   Carrito persistente con localStorage. Formato COP.
   ===================================================================== */
(function(){
  'use strict';
  // Activa las animaciones de aparición SOLO si el JS carga bien.
  // Si este archivo falla o se corta, el contenido se ve igual (no queda invisible).
  try{ document.documentElement.classList.add('js-reveal'); }catch(e){}
  const $  = (s,c=document)=>c.querySelector(s);
  const $$ = (s,c=document)=>Array.from(c.querySelectorAll(s));
  const KEY = 'thunder_cart_v1';
  const FREE_SHIP = 150000;

  /* ---------------- Estado del carrito ---------------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch(e){ cart = []; }
  const saveCart = () => { try{ localStorage.setItem(KEY, JSON.stringify(cart)); }catch(e){} };
  const cartCount = () => cart.reduce((n,i)=>n+i.qty,0);
  const cartTotal = () => cart.reduce((n,i)=>{ const p=window.PRODUCT_MAP[i.id]; return n + (p?p.price:0)*i.qty; },0);
  const lineKey = (id,size,color)=> id + '__' + (size||'') + '__' + (color||'');

  function addToCart(id,opts){
    opts = opts || {};
    const p = window.PRODUCT_MAP[id]; if(!p) return;
    const size  = opts.size  || p.sizes[0];
    const color = opts.color || p.colors[0][0];
    const qty   = opts.qty   || 1;
    const k = lineKey(id,size,color);
    const found = cart.find(i=>i.key===k);
    if(found){ found.qty += qty; } else { cart.push({key:k,id:id,size:size,color:color,qty:qty}); }
    saveCart(); renderCart(); bumpCart();
    toast('Agregado al carrito', p.name + ' · ' + size);
    openDrawer();
  }
  function setQty(key,delta){
    const it = cart.find(i=>i.key===key); if(!it) return;
    it.qty += delta; if(it.qty<=0) cart = cart.filter(i=>i.key!==key);
    saveCart(); renderCart();
  }
  function removeItem(key){ cart = cart.filter(i=>i.key!==key); saveCart(); renderCart(); }

  /* ---------------- Render del carrito ---------------- */
  function updateCounts(){
    const n = cartCount();
    $$('.cart-count').forEach(el=>{ el.textContent = n; el.classList.toggle('show', n>0); });
  }
  function bumpCart(){
    const btn = $('.js-cart-open');
    if(btn && typeof btn.animate==='function'){ btn.animate(
      [{transform:'scale(1)'},{transform:'scale(1.18)'},{transform:'scale(1)'}],
      {duration:380,easing:'cubic-bezier(.2,.7,.2,1)'}); }
  }
  function itemSVG(p){ return window.GARMENTS[p.garment](false); }

  function renderDrawer(){
    const wrap = $('#drawerItems'); if(!wrap) return;
    if(cart.length===0){
      wrap.innerHTML = '<div class="drawer__empty">'+
        '<svg viewBox="0 0 24 24" fill="none" stroke="#FF5A3C" stroke-width="1.4"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>'+
        '<div><b style="font-family:var(--head)">Tu carrito está vacío</b><br><span>Suma energía a tu entrenamiento.</span></div>'+
        '<a href="tienda.html" class="btn btn--solid"><span>Ir a la tienda</span></a></div>';
      const foot=$('#drawerFoot'); if(foot) foot.hidden = true; return;
    }
    const foot=$('#drawerFoot'); if(foot) foot.hidden = false;
    wrap.innerHTML = cart.map(function(it){
      const p = window.PRODUCT_MAP[it.id]; if(!p) return '';
      return '<div class="cart-item">'+
        '<div class="cart-item__media">'+itemSVG(p)+'</div>'+
        '<div><div class="cart-item__name">'+p.name+'</div>'+
        '<div class="cart-item__meta">Talla '+it.size+' · '+it.color+'</div>'+
        '<div class="cart-item__price">'+window.COP(p.price*it.qty)+'</div>'+
        '<div class="qty" data-key="'+it.key+'"><button aria-label="Restar" data-d="-1">−</button><span>'+it.qty+'</span><button aria-label="Sumar" data-d="1">+</button></div>'+
        '</div>'+
        '<button class="cart-item__remove" data-remove="'+it.key+'">Quitar</button></div>';
    }).join('');
    const total = cartTotal();
    $('#drawerSubtotal').textContent = window.COP(total);
    const fill = $('#freeFill'), label = $('#freeLabel');
    if(fill){
      const pct = Math.min(100, total/FREE_SHIP*100);
      fill.style.width = pct+'%';
      label.innerHTML = total>=FREE_SHIP
        ? '⚡ ¡Tienes <b>envío gratis</b>!'
        : 'Te faltan <b>'+window.COP(FREE_SHIP-total)+'</b> para envío gratis';
    }
  }
  function renderCartPage(){
    const body = $('#cartBody'); if(!body) return;
    const empty = $('#cartEmpty'), grid = $('#cartGrid');
    if(cart.length===0){ if(empty)empty.hidden=false; if(grid)grid.hidden=true; return; }
    if(empty)empty.hidden=true; if(grid)grid.hidden=false;
    body.innerHTML = cart.map(function(it){
      const p=window.PRODUCT_MAP[it.id]; if(!p)return'';
      return '<tr class="cart-row">'+
        '<td><div class="cart-row__product">'+
        '<a class="cart-row__media" href="producto.html?id='+p.id+'">'+itemSVG(p)+'</a>'+
        '<div><div class="cart-item__name">'+p.name+'</div>'+
        '<div class="cart-item__meta">Talla '+it.size+' · '+it.color+'</div>'+
        '<button class="cart-item__remove" data-remove="'+it.key+'">Quitar</button></div></div></td>'+
        '<td>'+window.COP(p.price)+'</td>'+
        '<td><div class="qty" data-key="'+it.key+'"><button data-d="-1">−</button><span>'+it.qty+'</span><button data-d="1">+</button></div></td>'+
        '<td style="text-align:right;font-family:var(--head);font-weight:700">'+window.COP(p.price*it.qty)+'</td></tr>';
    }).join('');
    const total=cartTotal();
    const ship = (total>=FREE_SHIP||total===0) ? 0 : 12000;
    $('#sumSubtotal').textContent = window.COP(total);
    $('#sumShip').textContent = ship===0 ? 'Gratis' : window.COP(ship);
    $('#sumTotal').textContent = window.COP(total+ship);
  }
  function renderCart(){ updateCounts(); renderDrawer(); renderCartPage(); }

  /* ---------------- Drawer ---------------- */
  function openDrawer(){ const d=$('#cartDrawer'),o=$('#overlay'); if(!d)return; d.classList.add('open'); o.classList.add('open'); document.body.style.overflow='hidden'; }
  function closeDrawer(){ const d=$('#cartDrawer'),o=$('#overlay'); if(!d)return; d.classList.remove('open'); o.classList.remove('open'); document.body.style.overflow=''; }

  /* ---------------- Toasts ---------------- */
  function toast(title, sub){
    let host = $('.toasts');
    if(!host){ host=document.createElement('div'); host.className='toasts'; document.body.appendChild(host); }
    const el = document.createElement('div'); el.className='toast';
    el.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M20 6 9 17l-5-5"/></svg>'+
      '<div><b>'+title+'</b><small>'+(sub||'')+'</small></div>';
    host.appendChild(el); requestAnimationFrame(function(){ el.classList.add('show'); });
    setTimeout(function(){ el.classList.remove('show'); setTimeout(function(){ el.remove(); },400); }, 2600);
  }

  /* ---------------- Tarjeta de producto ---------------- */
  function cardHTML(p){
    const badge = p.badge ? '<span class="pcard__badge '+(p.badge==='Nuevo'?'pcard__badge--soft':'')+'">'+p.badge+'</span>' : '';
    const compare = p.compare ? '<s>'+window.COP(p.compare)+'</s>' : '';
    const swatches = p.colors.map(function(c){ return '<span class="swatch" style="background:'+c[1]+'" title="'+c[0]+'"></span>'; }).join('');
    return '<article class="pcard" data-id="'+p.id+'">'+
      '<div class="pcard__media">'+badge+
        '<button class="pcard__fav" aria-label="Favorito" data-fav><svg viewBox="0 0 24 24"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg></button>'+
        '<a href="producto.html?id='+p.id+'" aria-label="'+p.name+'">'+window.GARMENTS[p.garment](false)+'</a>'+
        '<div class="pcard__quick"><button class="btn btn--solid btn--block" data-add="'+p.id+'"><span>Añadir al carrito</span></button></div>'+
      '</div>'+
      '<div class="pcard__body">'+
        '<span class="pcard__cat">'+p.catLabel+'</span>'+
        '<h3 class="pcard__name"><a href="producto.html?id='+p.id+'">'+p.name+'</a></h3>'+
        '<div class="pcard__rate"><svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.3 6.9.7-5.1 4.7 1.4 6.8L12 17.8 5.9 20.5l1.4-6.8L2.2 9l6.9-.7z"/></svg> '+p.rating+' <span style="color:var(--muted-2)">('+p.reviews+')</span></div>'+
        '<div class="pcard__row"><div class="pcard__price">'+compare+' '+window.COP(p.price)+'</div><div class="pcard__swatches">'+swatches+'</div></div>'+
      '</div></article>';
  }
  window.THUNDER_cardHTML = cardHTML;

  /* ---------------- Header + nav móvil ---------------- */
  function initHeader(){
    const header = $('.header');
    if(header){ const onScroll=function(){ header.classList.toggle('is-stuck', window.scrollY>10); };
      onScroll(); window.addEventListener('scroll',onScroll,{passive:true}); }
    const burger = $('.burger'), mnav = $('#mobileNav');
    if(burger&&mnav){
      burger.addEventListener('click',function(){
        const open = mnav.classList.toggle('open'); burger.classList.toggle('active',open);
        burger.setAttribute('aria-expanded',open); document.body.style.overflow=open?'hidden':'';
      });
      $$('a',mnav).forEach(function(a){ a.addEventListener('click',function(){
        mnav.classList.remove('open'); burger.classList.remove('active'); document.body.style.overflow=''; }); });
    }
  }

  /* ---------------- Scroll reveal ---------------- */
  function initReveal(){
    const els = $$('[data-reveal]'); if(!els.length) return;
    const revealAll=function(){ els.forEach(function(e){ e.classList.add('in'); }); };
    try{
      if(!('IntersectionObserver' in window)){ revealAll(); return; }
      const io = new IntersectionObserver(function(ents){ ents.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } }); },{threshold:.08});
      els.forEach(function(e){ io.observe(e); });
      // a prueba de fallos: nada queda invisible para siempre
      setTimeout(revealAll, 4000);
    }catch(err){ revealAll(); }
  }

  /* ---------------- Acordeones ---------------- */
  function initAccordions(){
    $$('.acc-head').forEach(function(h){ h.addEventListener('click',function(){
      const item=h.closest('.acc-item'); const body=$('.acc-body',item);
      const open=item.classList.toggle('open');
      body.style.maxHeight = open ? body.scrollHeight+'px' : 0;
      h.setAttribute('aria-expanded',open);
    }); });
  }

  /* ---------------- Contadores animados ---------------- */
  function initCounters(){
    const els=$$('[data-count]'); if(!els.length||!('IntersectionObserver'in window))return;
    const io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(!e.isIntersecting)return; io.unobserve(e.target);
      const el=e.target, target=parseFloat(el.dataset.count), dur=1200, t0=performance.now(), suf=el.dataset.suffix||'';
      const tick=function(t){ const k=Math.min(1,(t-t0)/dur); const v=target*(1-Math.pow(1-k,3));
        el.textContent=(target%1?v.toFixed(1):Math.round(v).toLocaleString('es-CO'))+suf; if(k<1)requestAnimationFrame(tick); };
      requestAnimationFrame(tick); }); },{threshold:.5});
    els.forEach(function(e){ io.observe(e); });
  }

  /* ---------------- Formularios demo ---------------- */
  function initForms(){
    $$('form[data-demo]').forEach(function(f){ f.addEventListener('submit',function(e){
      e.preventDefault();
      const msg = f.dataset.demo || 'Enviado correctamente';
      f.reset();
      toast(msg, 'Te contactaremos pronto ⚡');
      const ok = $('.form-ok', f.parentElement);
      if(ok){ ok.hidden=false; setTimeout(function(){ ok.hidden=true; },4000); }
    }); });
  }

  /* ---------------- Delegación global ---------------- */
  document.addEventListener('click',function(e){
    const add=e.target.closest('[data-add]'); if(add){ addToCart(add.dataset.add); return; }
    const fav=e.target.closest('[data-fav]'); if(fav){ fav.classList.toggle('active'); return; }
    if(e.target.closest('.js-cart-open')){ e.preventDefault(); openDrawer(); return; }
    if(e.target.closest('#drawerClose')||e.target===$('#overlay')){ closeDrawer(); return; }
    const qbtn=e.target.closest('.qty button'); if(qbtn){ const key=qbtn.closest('.qty').dataset.key; setQty(key, parseInt(qbtn.dataset.d,10)); return; }
    const rm=e.target.closest('[data-remove]'); if(rm){ removeItem(rm.dataset.remove); return; }
  });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'){ closeDrawer();
    const mnav=$('#mobileNav'); if(mnav&&mnav.classList.contains('open')){ mnav.classList.remove('open'); $('.burger').classList.remove('active'); document.body.style.overflow=''; } } });

  /* ---------------- API pública ---------------- */
  window.THUNDER = { addToCart:addToCart, openDrawer:openDrawer, closeDrawer:closeDrawer, toast:toast, renderCart:renderCart, get cart(){return cart;} };

  /* ---------------- Init ---------------- */
  document.addEventListener('DOMContentLoaded',function(){
    initHeader(); initReveal(); initAccordions(); initCounters(); initForms(); renderCart();
    $$('.js-year').forEach(function(el){ el.textContent=new Date().getFullYear(); });
  });
})();
