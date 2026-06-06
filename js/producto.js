/* THUNDER — Página de producto (PDP) */
(function(){
  const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>Array.from(c.querySelectorAll(s));
  const params=new URLSearchParams(location.search);
  const id=params.get('id')||'volt-tee';
  const p=window.PRODUCT_MAP[id];

  document.addEventListener('DOMContentLoaded',()=>{
    if(!p){ document.querySelector('main').innerHTML='<div class="container section text-center"><h1 class="section-title">Producto no encontrado</h1><a class="btn btn--solid mt-2" href="tienda.html"><span>Ir a la tienda</span></a></div>'; return; }

    let selSize=p.sizes[0], selColor=p.colors[0][0], qty=1;
    document.title=`${p.name} | Thunder`;
    const md=$('#metaDesc'); if(md) md.setAttribute('content', p.desc.slice(0,155));
    $('#crumbCat').textContent=p.catLabel;
    $('#crumbCat').href=`tienda.html?cat=${p.cat}`;
    $('#crumbName').textContent=p.name;

    // galería
    const svg=window.GARMENTS[p.garment](false);
    $('#pdpMain').innerHTML=svg;
    $('#pdpThumbs').innerHTML=[1,2,3].map((n,i)=>`<div class="pdp__thumb ${i===0?'active':''}" data-thumb="${i}">${svg}</div>`).join('');
    $$('#pdpThumbs .pdp__thumb').forEach(t=>t.addEventListener('click',()=>{
      $$('#pdpThumbs .pdp__thumb').forEach(x=>x.classList.remove('active')); t.classList.add('active');
      const main=$('#pdpMain'); main.innerHTML=''; void main.offsetWidth; main.innerHTML=svg;
    }));

    // info
    $('#pCatLabel').textContent=p.catLabel;
    $('#pTitle').textContent=p.name;
    $('#pRating').innerHTML=`<span class="stars">★★★★★</span> <span>${p.rating} · ${p.reviews} reseñas</span>`;
    $('#pPrice').innerHTML = p.compare
      ? `<b>${window.COP(p.price)}</b><s>${window.COP(p.compare)}</s><span class="save">-${Math.round((1-p.price/p.compare)*100)}%</span>`
      : `<b>${window.COP(p.price)}</b>`;
    $('#pDesc').textContent=p.desc;

    // colores
    $('#pColors').innerHTML=p.colors.map((c,i)=>`<button class="color-dot ${i===0?'active':''}" style="background:${c[1]}" data-color="${c[0]}" title="${c[0]}" aria-label="${c[0]}"></button>`).join('');
    $('#pColorLabel').textContent=selColor;
    $('#pColors').addEventListener('click',e=>{ const d=e.target.closest('[data-color]'); if(!d)return;
      $$('#pColors .color-dot').forEach(x=>x.classList.remove('active')); d.classList.add('active');
      selColor=d.dataset.color; $('#pColorLabel').textContent=selColor; });

    // tallas
    $('#pSizes').innerHTML=p.sizes.map((s,i)=>`<span class="size-chip ${i===0?'active':''}" data-size="${s}">${s}</span>`).join('');
    $('#pSizes').addEventListener('click',e=>{ const ch=e.target.closest('[data-size]'); if(!ch)return;
      $$('#pSizes .size-chip').forEach(x=>x.classList.remove('active')); ch.classList.add('active'); selSize=ch.dataset.size; });

    // cantidad
    const qEl=$('#pQty');
    $('#pQtyBox').addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b)return;
      qty=Math.max(1,qty+parseInt(b.dataset.d,10)); qEl.textContent=qty; });

    // añadir
    $('#pAdd').addEventListener('click',()=>window.THUNDER.addToCart(p.id,{size:selSize,color:selColor,qty}));
    $('#pBuy').addEventListener('click',()=>{ window.THUNDER.addToCart(p.id,{size:selSize,color:selColor,qty}); setTimeout(()=>location.href='carrito.html#checkout',400); });

    // relacionados
    const rel=window.PRODUCTS.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,4);
    const fill=rel.length<4?window.PRODUCTS.filter(x=>x.id!==p.id&&!rel.includes(x)).slice(0,4-rel.length):[];
    $('#relatedGrid').innerHTML=[...rel,...fill].map(x=>window.THUNDER_cardHTML(x)).join('');

    // JSON-LD producto
    const ld={"@context":"https://schema.org","@type":"Product","name":p.name,"image":"https://thunder.com.co/assets/logos/thunder-mark.png","description":p.desc,"brand":{"@type":"Brand","name":"Thunder"},"sku":p.id.toUpperCase(),"aggregateRating":{"@type":"AggregateRating","ratingValue":p.rating,"reviewCount":p.reviews},"offers":{"@type":"Offer","priceCurrency":"COP","price":p.price,"availability":"https://schema.org/InStock","url":location.href,"itemCondition":"https://schema.org/NewCondition"}};
    const s=document.createElement('script'); s.type='application/ld+json'; s.textContent=JSON.stringify(ld); document.head.appendChild(s);

    $$('[data-reveal]').forEach(e=>e.classList.add('in'));
  });
})();
