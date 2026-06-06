/* =====================================================================
   THUNDER — Catálogo de productos + ilustraciones SVG (monocromo)
   Precios en COP. Datos ficticios para demo (Bogotá, Colombia).
   ===================================================================== */

/* ---- Ilustraciones de prenda (line-art monocromo, viewBox 4:5) ---- */
const BOLT = '<path d="M112 92 L86 130 L101 130 L90 162 L122 118 L107 118 Z" fill="#FF4A22"/>';
const BOLT_L = '<path d="M112 92 L86 130 L101 130 L90 162 L122 118 L107 118 Z" fill="#FFB020"/>';

function svgWrap(inner, light){
  return `<svg viewBox="0 0 200 250" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <g fill="none" stroke="${light?'#fff':'#E9CDC0'}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
    ${inner}</g>${light?BOLT_L:BOLT}</svg>`;
}

const GARMENTS = {
  tshirt: i => svgWrap(`<path d="M80 46 L60 52 L36 78 L50 100 L70 86 L70 214 L130 214 L130 86 L150 100 L164 78 L140 52 L120 46 C117 62 104 66 100 66 C96 66 83 62 80 46 Z"/>`, i),
  tank:   i => svgWrap(`<path d="M84 44 L72 64 L72 214 L128 214 L128 64 L116 44 C113 60 104 64 100 64 C96 64 87 60 84 44 Z"/><path d="M84 44 C82 56 76 64 72 70"/><path d="M116 44 C118 56 124 64 128 70"/>`, i),
  hoodie: i => svgWrap(`<path d="M78 56 L58 62 L34 90 L50 112 L70 96 L70 220 L130 220 L130 96 L150 112 L166 90 L142 62 L122 56"/><path d="M78 56 C82 78 100 84 100 84 C100 84 118 78 122 56"/><path d="M78 56 C86 44 114 44 122 56"/><path d="M88 120 L88 156 L112 156 L112 120"/><path d="M96 84 L96 110 M104 84 L104 110"/>`, i),
  jacket: i => svgWrap(`<path d="M78 50 L56 58 L34 86 L50 108 L70 92 L70 218 L100 218 L100 70 M100 218 L130 218 L130 92 L150 108 L166 86 L144 58 L122 50 L100 70 L78 50 Z"/><path d="M100 70 L100 218"/><path d="M88 96 L88 200" stroke-dasharray="4 6"/><path d="M120 110 L120 150"/>`, i),
  legging:i => svgWrap(`<path d="M68 44 L132 44 L130 130 L116 220 L104 220 L100 132 L96 220 L84 220 L70 130 Z"/><path d="M68 58 L132 58"/><path d="M100 60 L100 120"/>`, i),
  short:  i => svgWrap(`<path d="M66 70 L134 70 L130 120 L120 168 L106 168 L100 116 L94 168 L80 168 L70 120 Z"/><path d="M66 84 L134 84"/><path d="M100 86 L100 128"/>`, i),
  cap:    i => svgWrap(`<path d="M44 150 C44 110 70 84 100 84 C130 84 156 110 156 150 L156 156 L60 156 Z"/><path d="M60 156 C40 158 30 168 26 178 L96 178 C96 168 80 158 60 156 Z"/><path d="M100 84 L100 100 M70 110 C82 100 118 100 130 110"/>`, i),
  bottle: i => svgWrap(`<path d="M82 70 L118 70 L118 84 L122 96 L122 210 C122 218 116 222 110 222 L90 222 C84 222 78 218 78 210 L78 96 L82 84 Z"/><path d="M86 56 L114 56 L114 70 L86 70 Z"/><path d="M78 132 L122 132 M78 168 L122 168"/>`, i),
  backpack:i => svgWrap(`<path d="M60 92 C60 70 80 56 100 56 C120 56 140 70 140 92 L140 200 C140 210 132 218 122 218 L78 218 C68 218 60 210 60 200 Z"/><path d="M84 92 L116 92 L116 150 L84 150 Z"/><path d="M84 56 C84 40 116 40 116 56"/><path d="M70 200 L130 200"/>`, i),
  straps: i => svgWrap(`<path d="M70 58 C70 58 78 110 78 150 C78 180 64 196 64 196"/><path d="M88 58 C88 58 84 110 92 150 C98 184 84 196 84 196"/><path d="M58 196 L90 196 L86 214 L62 214 Z"/><path d="M112 58 C112 58 120 110 120 150 C120 180 134 196 134 196"/><path d="M130 58 C130 58 134 110 126 150 C120 184 134 196 134 196"/><path d="M108 196 L140 196 L136 214 L112 214 Z"/>`, i),
};

/* ---- Catálogo ---- */
const PRODUCTS = [
  // CAMISETAS Y TOPS
  { id:'volt-tee', name:'Camiseta Volt Dry-Fit', cat:'camisetas', catLabel:'Camisetas y tops', garment:'tshirt',
    price:99000, compare:129000, rating:4.9, reviews:214, badge:'Best seller',
    sizes:['XS','S','M','L','XL'], colors:[['Negro','#0B0B0B'],['Blanco','#F4F4F2'],['Gris','#9A9A9A']],
    desc:'Tela técnica que evapora el sudor y te mantiene seco durante todo el entrenamiento. Corte atlético, costuras planas anti-rozaduras.' },
  { id:'storm-oversize', name:'Camiseta Storm Oversize', cat:'camisetas', catLabel:'Camisetas y tops', garment:'tshirt',
    price:109000, compare:null, rating:4.8, reviews:138, badge:'Nuevo',
    sizes:['S','M','L','XL'], colors:[['Negro','#0B0B0B'],['Blanco','#F4F4F2']],
    desc:'Algodón pesado 240 gsm con caída oversize para el día a día y el post-entreno. Estampado del rayo Thunder en el pecho.' },
  { id:'pulse-tank', name:'Esqueleto Pulse Training', cat:'camisetas', catLabel:'Camisetas y tops', garment:'tank',
    price:79000, compare:99000, rating:4.7, reviews:96, badge:null,
    sizes:['XS','S','M','L','XL'], colors:[['Negro','#0B0B0B'],['Gris','#9A9A9A']],
    desc:'Tank top de sisa amplia y tejido ultraligero. Libertad total de movimiento para pesas y funcional.' },
  { id:'apex-crop', name:'Top Apex Seamless', cat:'camisetas', catLabel:'Camisetas y tops', garment:'tank',
    price:89000, compare:null, rating:4.9, reviews:172, badge:'Mujer',
    sizes:['XS','S','M','L'], colors:[['Negro','#0B0B0B'],['Blanco','#F4F4F2'],['Gris','#9A9A9A']],
    desc:'Top sin costuras de soporte medio, tejido elástico en 4 direcciones. Segunda piel para yoga, pilates y gimnasio.' },

  // LEGGINGS Y SHORTS
  { id:'core-legging', name:'Leggings Core Compression', cat:'leggings', catLabel:'Leggings y shorts', garment:'legging',
    price:159000, compare:199000, rating:4.9, reviews:341, badge:'Best seller',
    sizes:['XS','S','M','L','XL'], colors:[['Negro','#0B0B0B'],['Gris','#9A9A9A']],
    desc:'Compresión de alto talle con efecto push-up y tejido opaco a prueba de sentadillas. Bolsillo lateral para el celular.' },
  { id:'flux-legging', name:'Leggings Flux Seamless', cat:'leggings', catLabel:'Leggings y shorts', garment:'legging',
    price:179000, compare:null, rating:4.8, reviews:208, badge:'Nuevo',
    sizes:['XS','S','M','L'], colors:[['Negro','#0B0B0B'],['Blanco','#F4F4F2']],
    desc:'Construcción sin costuras tejida en una sola pieza. Zonas de ventilación estratégicas y cintura que no se enrolla.' },
  { id:'charge-short', name:'Short Charge 2-en-1', cat:'leggings', catLabel:'Leggings y shorts', garment:'short',
    price:119000, compare:null, rating:4.7, reviews:127, badge:null,
    sizes:['S','M','L','XL'], colors:[['Negro','#0B0B0B'],['Gris','#9A9A9A']],
    desc:'Short exterior ligero con malla de compresión interna. Tres bolsillos con cierre y secado rápido.' },
  { id:'sprint-short', name:'Short Sprint 5"', cat:'leggings', catLabel:'Leggings y shorts', garment:'short',
    price:99000, compare:119000, rating:4.6, reviews:84, badge:null,
    sizes:['S','M','L','XL'], colors:[['Negro','#0B0B0B'],['Blanco','#F4F4F2']],
    desc:'Inspirado en el running: liviano, transpirable y con tiro de 5 pulgadas para máxima movilidad.' },

  // HOODIES Y CHAQUETAS
  { id:'thunder-hoodie', name:'Hoodie Thunder Heavyweight', cat:'hoodies', catLabel:'Hoodies y chaquetas', garment:'hoodie',
    price:219000, compare:269000, rating:4.9, reviews:296, badge:'Best seller',
    sizes:['S','M','L','XL','XXL'], colors:[['Negro','#0B0B0B'],['Gris','#9A9A9A']],
    desc:'Felpa perchada de 380 gsm con interior afelpado. Capucha de doble capa, bolsillo canguro y cordón con herrajes metálicos.' },
  { id:'rogue-zip', name:'Buzo Rogue Full-Zip', cat:'hoodies', catLabel:'Hoodies y chaquetas', garment:'hoodie',
    price:239000, compare:null, rating:4.8, reviews:151, badge:'Nuevo',
    sizes:['S','M','L','XL'], colors:[['Negro','#0B0B0B'],['Blanco','#F4F4F2']],
    desc:'Buzo con cierre completo y cuello alto. Tejido french terry premium para entrenar o salir.' },
  { id:'shell-jacket', name:'Chaqueta Shell Windbreaker', cat:'hoodies', catLabel:'Hoodies y chaquetas', garment:'jacket',
    price:259000, compare:299000, rating:4.7, reviews:103, badge:null,
    sizes:['S','M','L','XL'], colors:[['Negro','#0B0B0B'],['Gris','#9A9A9A']],
    desc:'Cortavientos ultraligero repelente al agua. Se pliega en su propio bolsillo. Ideal para el clima de Bogotá.' },
  { id:'track-jacket', name:'Chaqueta Track Thunder', cat:'hoodies', catLabel:'Hoodies y chaquetas', garment:'jacket',
    price:229000, compare:null, rating:4.8, reviews:89, badge:null,
    sizes:['S','M','L','XL'], colors:[['Negro','#0B0B0B'],['Blanco','#F4F4F2']],
    desc:'Chaqueta deportiva con franjas laterales y puños elásticos. Estilo retro-sport para calentar y para la calle.' },

  // ACCESORIOS
  { id:'bolt-cap', name:'Gorra Bolt Dad Hat', cat:'accesorios', catLabel:'Accesorios', garment:'cap',
    price:59000, compare:null, rating:4.8, reviews:176, badge:null,
    sizes:['Única'], colors:[['Negro','#0B0B0B'],['Blanco','#F4F4F2']],
    desc:'Gorra de algodón con cierre ajustable y rayo bordado. Visera curva clásica.' },
  { id:'hydro-bottle', name:'Botella Hydro 1L', cat:'accesorios', catLabel:'Accesorios', garment:'bottle',
    price:69000, compare:89000, rating:4.9, reviews:233, badge:'Best seller',
    sizes:['1 Litro'], colors:[['Negro','#0B0B0B'],['Blanco','#F4F4F2']],
    desc:'Botella libre de BPA con marca de medición y tapa a prueba de fugas. Mango ergonómico.' },
  { id:'raid-backpack', name:'Mochila Raid 25L', cat:'accesorios', catLabel:'Accesorios', garment:'backpack',
    price:189000, compare:229000, rating:4.7, reviews:118, badge:'Nuevo',
    sizes:['25 Litros'], colors:[['Negro','#0B0B0B'],['Gris','#9A9A9A']],
    desc:'Mochila resistente al agua con compartimento para portátil, bolsillo para zapatos y correas acolchadas.' },
  { id:'grip-straps', name:'Straps de Agarre Pro', cat:'accesorios', catLabel:'Accesorios', garment:'straps',
    price:39000, compare:null, rating:4.8, reviews:201, badge:null,
    sizes:['Única'], colors:[['Negro','#0B0B0B']],
    desc:'Correas de levantamiento de algodón reforzado con neopreno acolchado. Mejora tu agarre en peso muerto y jalones.' },
];

/* ---- Utilidades compartidas ---- */
const COP = n => '$' + Math.round(n).toLocaleString('es-CO');
const PRODUCT_MAP = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
const CATEGORIES = [
  { key:'camisetas',  label:'Camisetas y tops', garment:'tshirt' },
  { key:'leggings',   label:'Leggings y shorts', garment:'legging' },
  { key:'hoodies',    label:'Hoodies y chaquetas', garment:'hoodie' },
  { key:'accesorios', label:'Accesorios', garment:'backpack' },
];

if (typeof window !== 'undefined') {
  window.PRODUCTS = PRODUCTS; window.PRODUCT_MAP = PRODUCT_MAP;
  window.GARMENTS = GARMENTS; window.COP = COP; window.CATEGORIES = CATEGORIES;
}
}
