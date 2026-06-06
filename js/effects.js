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
