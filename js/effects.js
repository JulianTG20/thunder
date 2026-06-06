/* =====================================================================
   THUNDER — Efectos visuales: brasas, tilt 3D, parallax, progreso scroll
   Todo respeta prefers-reduced-motion.
   ===================================================================== */
(function(){
  'use strict';
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $$ = (s,c)=>Array.from((c||document).querySelectorAll(s));

  /* ---- Barra de progreso de scroll (fuego) ---- */
  function scrollBar(){
    const bar = document.createElement('div');
    bar.id = 'scrollProgress';
    bar.style.cssText = 'position:fixed;top:0;left:0;height:3px;width:0;z-index:200;'+
      'background:linear-gradient(90deg,#FFB020,#FF6A12,#FF3B1F);box-shadow:0 0 12px rgba(255,80,30,.8);'+
      'transition:width .1s linear;pointer-events:none';
    document.body.appendChild(bar);
    const upd=()=>{ const h=document.documentElement; const max=h.scrollHeight-h.clientHeight;
      bar.style.width = (max>0 ? (h.scrollTop/max*100) : 0)+'%'; };
    upd(); window.addEventListener('scroll',upd,{passive:true});
    window.addEventListener('resize',upd);
  }

  /* ---- Brasas flotantes en zonas oscuras ---- */
  function embers(host, count){
    if(reduce) return;
    const box = document.createElement('div'); box.className='embers'; box.setAttribute('aria-hidden','true');
    for(let i=0;i<count;i++){
      const e=document.createElement('span'); e.className='ember';
      const size=2+Math.random()*5;
      e.style.left=Math.random()*100+'%';
      e.style.width=e.style.height=size+'px';
      e.style.setProperty('--drift',(Math.random()*120-60)+'px');
      e.style.animationDuration=(6+Math.random()*8)+'s';
      e.style.animationDelay=(-Math.random()*10)+'s';
      e.style.opacity=(0.4+Math.random()*0.6).toFixed(2);
      box.appendChild(e);
    }
    if(getComputedStyle(host).position==='static') host.style.position='relative';
    host.appendChild(box);
  }

  /* ---- Tilt 3D en tarjetas de producto ---- */
  function tilt(){
    if(reduce) return;
    document.addEventListener('pointermove',e=>{
      const card=e.target.closest('.pcard'); if(!card){return;}
      const r=card.getBoundingClientRect();
      const px=(e.clientX-r.left)/r.width-0.5, py=(e.clientY-r.top)/r.height-0.5;
      card.style.transform='translateY(-7px) perspective(800px) rotateX('+(-py*6)+'deg) rotateY('+(px*8)+'deg)';
    });
    document.addEventListener('pointerleave',e=>{
      const card=e.target.closest&&e.target.closest('.pcard'); if(card) card.style.transform='';
    },true);
    // restablecer al salir de cada tarjeta
    document.addEventListener('mouseout',e=>{
      const card=e.target.closest&&e.target.closest('.pcard');
      if(card && !card.contains(e.relatedTarget)) card.style.transform='';
    });
  }

  /* ---- Parallax de la malla del hero (capa sin animación de transform) ---- */
  function parallax(){
    if(reduce) return;
    const grids=$$('.hero__grid');
    if(!grids.length) return;
    window.addEventListener('pointermove',e=>{
      const dx=(e.clientX/window.innerWidth-0.5), dy=(e.clientY/window.innerHeight-0.5);
      grids.forEach(g=>{ g.style.transform='translate('+(dx*22)+'px,'+(dy*18)+'px) scale(1.05)'; });
    },{passive:true});
  }

  /* ---- Glow que sigue al cursor en botones sólidos ---- */
  function magnetic(){
    if(reduce) return;
    $$('.btn--solid').forEach(b=>{
      b.addEventListener('pointermove',e=>{ const r=b.getBoundingClientRect();
        b.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%'); });
    });
  }

  document.addEventListener('DOMContentLoaded',()=>{
    scrollBar();
    const hero=document.querySelector('.hero'); if(hero) embers(hero,26);
    const ph=document.querySelector('.page-hero'); if(ph) embers(ph,16);
    const nl=document.querySelector('.newsletter'); if(nl) embers(nl,14);
    tilt(); parallax(); magnetic();
  });
})();

/* ===== Mejoras móvil: tab bar activa + filtros bottom sheet ===== */
(function(){
  function ready(fn){ if(document.readyState!=='loading'){ fn(); } else { document.addEventListener('DOMContentLoaded', fn); } }
  ready(function(){
    // Marcar pestaña activa en la tab bar
    var path = (location.pathname.split('/').pop() || 'index.html');
    if(path === '') path = 'index.html';
    Array.prototype.forEach.call(document.querySelectorAll('.tabbar__item[data-match]'), function(a){
      var list = (a.getAttribute('data-match') || '').split(',');
      if(list.indexOf(path) > -1) a.classList.add('active');
    });

    // Filtros como hoja inferior (bottom sheet) en móvil
    var panel = document.getElementById('filtersPanel');
    var toggle = document.getElementById('filterToggle');
    if(panel && toggle){
      var bd = document.createElement('div'); bd.className = 'sheet-backdrop';
      document.body.appendChild(bd);
      var done = document.createElement('button');
      done.type = 'button'; done.className = 'btn btn--solid sheet-done';
      done.innerHTML = '<span>Ver resultados</span>';
      document.body.appendChild(done);
      var openSheet = function(){ panel.classList.add('open'); bd.classList.add('open'); done.classList.add('show'); document.body.style.overflow = 'hidden'; };
      var closeSheet = function(){ panel.classList.remove('open'); bd.classList.remove('open'); done.classList.remove('show'); document.body.style.overflow = ''; };
      toggle.addEventListener('click', openSheet);
      bd.addEventListener('click', closeSheet);
      done.addEventListener('click', closeSheet);
      var fc = document.getElementById('filtersClose');
      if(fc) fc.addEventListener('click', closeSheet);
    }
  });
})();

/* ===== Scroll del banner: solo calcula --hp; el CSS conduce el efecto ===== */
(function(){
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce) return;
  function init(){
    var hero = document.querySelector('.hero'); if(!hero) return;
    var ticking = false;
    function update(){
      var y = window.scrollY || window.pageYOffset || 0;
      var h = window.innerHeight || 800;
      var p = Math.min(1, y / (h * 0.9));
      hero.style.setProperty('--hp', p.toFixed(3));
      ticking = false;
    }
    function onScroll(){ if(!ticking){ requestAnimationFrame(update); ticking = true; } }
    update();
    window.addEventListener('scroll', onScroll, {passive:true});
    window.addEventListener('resize', onScroll);
  }
  if(document.readyState !== 'loading') init(); else document.addEventListener('DOMContentLoaded', init);
})();

/* ===== Animaciones de impacto: preloader, stagger, chispas, fly-to-cart ===== */
(function(){
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Preloader: quitar nodo tras la animación (failsafe; el CSS ya lo oculta) */
  function killPreloader(){
    var pl = document.getElementById('preloader');
    if(!pl) return;
    var rm = function(){ if(pl && pl.parentNode) pl.parentNode.removeChild(pl); };
    setTimeout(rm, 2100);
  }
  if(document.readyState === 'complete') killPreloader();
  else window.addEventListener('load', killPreloader);

  function ready(fn){ if(document.readyState!=='loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }

  ready(function(){
    if(reduce) return;

    /* 2. Entrada escalonada con rebote en rejillas */
    function stagger(){
      var groups = document.querySelectorAll('.cat-grid,.grid-products,.values,.testi-grid,.steps');
      if(!groups.length || !('IntersectionObserver' in window)) return;
      var io = new IntersectionObserver(function(es){
        es.forEach(function(e){
          if(!e.isIntersecting) return;
          io.unobserve(e.target);
          var kids = e.target.children;
          for(var i=0;i<kids.length;i++){
            kids[i].style.animationDelay = (i*70) + 'ms';
            kids[i].classList.add('pop');
          }
        });
      },{threshold:.12});
      groups.forEach(function(g){ io.observe(g); });
    }
    setTimeout(stagger, 350); /* espera a que se rendericen las rejillas dinámicas */

    /* 3. Estela de chispas del cursor (solo desktop con puntero fino) */
    function sparks(){
      if(window.matchMedia && window.matchMedia('(pointer:coarse)').matches) return;
      var layer = document.createElement('div'); layer.className='spark-layer'; document.body.appendChild(layer);
      var last = 0;
      window.addEventListener('pointermove', function(e){
        if(e.pointerType === 'touch') return;
        var now = (window.performance && performance.now)?performance.now():Date.now();
        if(now - last < 14) return; last = now;
        var s = document.createElement('span'); s.className='spark';
        s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px';
        var a = Math.random()*6.283, d = 12 + Math.random()*34;
        s.style.setProperty('--dx', (Math.cos(a)*d) + 'px');
        s.style.setProperty('--dy', (Math.sin(a)*d - 22) + 'px');
        s.style.setProperty('--sz', (3 + Math.random()*4).toFixed(1) + 'px');
        layer.appendChild(s);
        setTimeout(function(){ if(s.parentNode) s.parentNode.removeChild(s); }, 700);
      }, {passive:true});
    }
    sparks();

    /* 4. Volar al carrito */
    function flyToCart(srcEl){
      var cart = document.querySelector('.header .js-cart-open');
      if(!cart || !srcEl) return;
      var card = srcEl.closest('.pcard') || srcEl.closest('.pdp') || srcEl;
      var media = card.querySelector('svg') || card;
      var r = media.getBoundingClientRect(), t = cart.getBoundingClientRect();
      if(!r.width) return;
      var ghost = document.createElement('div'); ghost.className='fly-ghost';
      ghost.style.left = r.left + 'px'; ghost.style.top = r.top + 'px';
      ghost.style.width = r.width + 'px'; ghost.style.height = r.height + 'px';
      ghost.innerHTML = media.outerHTML;
      document.body.appendChild(ghost);
      var dx = (t.left + t.width/2) - (r.left + r.width/2);
      var dy = (t.top + t.height/2) - (r.top + r.height/2);
      requestAnimationFrame(function(){
        ghost.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(.12) rotate(18deg)';
        ghost.style.opacity = '.25';
      });
      setTimeout(function(){
        if(ghost.parentNode) ghost.parentNode.removeChild(ghost);
        cart.classList.add('cart-pop'); setTimeout(function(){ cart.classList.remove('cart-pop'); }, 450);
      }, 720);
    }
    document.addEventListener('click', function(e){
      var add = e.target.closest('[data-add]');
      if(add){ flyToCart(add); return; }
      if(e.target.closest('#pAdd') || e.target.closest('#pBuy')){ flyToCart(document.getElementById('pdpMain')); }
    });
  });
})();
