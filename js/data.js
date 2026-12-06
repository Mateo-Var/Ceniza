/* =========================================================
   CENIZA — Catálogo
   Edita aquí productos, precios y fotos.
   - price / salePrice: número en pesos (null = muestra [PRECIO])
   - img: ruta de la foto, ej. 'img/hoodie-acid-negro.jpg' (null = placeholder)
   ========================================================= */

window.CENIZA = {
  whatsapp: '',            // ej. '573001234567' (sin + ni espacios)
  freeShippingFrom: null,  // ej. 200000

  categories: [
    { id: 'hoodies',    name: 'Hoodies y crewnecks' },
    { id: 'camisetas',  name: 'Camisetas oversize' },
    { id: 'chaquetas',  name: 'Chaquetas y abrigos' },
    { id: 'pantalones', name: 'Pantalones baggy' },
    { id: 'tejidos',    name: 'Camisas y tejidos' }
  ],

  collections: [
    { id: 'nueva-ola', num: 'I', code: 'SIDE A — 1984', name: 'Nueva Ola ’84',
      text: 'Sastrería de los ochenta pasada por la sombra: hombreras XL, terciopelo y pantalones de tiro alto.',
      pieces: 'Blazers · Pantalones plisados · Camisas', tone: 'oscuro', img: 'img/look-camiseta-metal.jpg' },
    { id: 'cuero-ceniza', num: 'II', code: 'SIDE B — CUERO', name: 'Cuero y Ceniza',
      text: 'Gabardinas largas, abrigos capa y cuero grafito. Siluetas que caen hasta el tobillo.',
      pieces: 'Gabardinas · Abrigos · Capas', tone: 'claro', img: 'img/look-hoodie-cadenas.jpg' },
    { id: 'acid-wash', num: 'III', code: 'SIDE C — LAVADO', name: 'Acid Wash',
      text: 'Hoodies pesados con lavado ácido a mano y camisetas boxy con estampado gótico.',
      pieces: 'Hoodies · Camisetas · Crewnecks', tone: 'oscuro', img: 'img/hoodie-cruz-acid.avif' }
  ],

  products: [
    /* ---- EJEMPLO: prendas temporales para ver la tienda con fotos.
            Bórralas cuando tengas tus fotos reales (todas empiezan por ejemplo-). ---- */
    { id: 'ejemplo-hoodie-tribal', name: 'Hoodie Tribal', color: 'Negro', hex: '#161616', tone: 'oscuro', cat: 'hoodies', collection: 'acid-wash', badge: 'Nuevo', price: null, salePrice: null, img: 'img/hoodie-tribal.jpg',
      desc: 'Hoodie oversize con vivos blancos en diseño tribal y cruz bordada en la espalda.', soldOut: [] },
    { id: 'ejemplo-zip-hoodie-tribal', name: 'Zip Hoodie Tribal', color: 'Grafito', hex: '#2E2E30', tone: 'oscuro', cat: 'hoodies', collection: 'acid-wash', badge: 'Nuevo', price: null, salePrice: null, img: 'img/zip-hoodie-tribal.webp',
      desc: 'Hoodie corto con cremallera, parches tribales en tono sobre tono y dije de cruz.', soldOut: [] },
    { id: 'ejemplo-hoodie-new-york', name: 'Hoodie New York', color: 'Negro', hex: '#161616', tone: 'oscuro', cat: 'hoodies', collection: 'acid-wash', badge: 'Pocas', price: null, salePrice: null, img: 'img/hoodie-new-york.jpg',
      desc: 'Hoodie de algodón pesado con estampado fotográfico al frente y bolsillo canguro.', soldOut: [] },
    { id: 'ejemplo-camiseta-euphoria', name: 'Camiseta Euphoria', color: 'Negro', hex: '#161616', tone: 'oscuro', cat: 'camisetas', collection: 'acid-wash', badge: 'Nuevo', price: null, salePrice: null, img: 'img/camiseta-euphoria.webp',
      desc: 'Camiseta oversize con estampado de ángel en la espalda.', soldOut: [] },
    { id: 'ejemplo-camiseta-manos', name: 'Camiseta Manos', color: 'Negro', hex: '#161616', tone: 'oscuro', cat: 'camisetas', collection: 'acid-wash', badge: 'Nuevo', price: null, salePrice: null, img: 'img/camiseta-manos.jpg',
      desc: 'Camiseta oversize con ilustración de manos y daga en la espalda.', soldOut: [] },
    /* ---- Fin de las prendas de ejemplo ---- */
    { id: 'hoodie-acid-negro', name: 'Hoodie Acid Wash', color: 'Negro', hex: '#161616', tone: 'oscuro', cat: 'hoodies', collection: 'acid-wash', badge: 'Nuevo', price: null, salePrice: null, img: 'img/hoodie-cruz-acid.avif',
      desc: 'Hoodie de algodón pesado con lavado ácido a mano: cada pieza queda única. Capucha doble, bolsillo canguro y hombros caídos para una caída amplia.', soldOut: ['XXL'] },
    { id: 'hoodie-acid-hueso', name: 'Hoodie Acid Wash', color: 'Hueso', hex: '#E6E1D7', tone: 'claro', cat: 'hoodies', collection: 'acid-wash', badge: 'Nuevo', price: null, salePrice: null, img: 'img/zip-hoodie-tribal.webp',
      desc: 'Hoodie de algodón pesado con lavado ácido a mano: cada pieza queda única. Capucha doble, bolsillo canguro y hombros caídos para una caída amplia.', soldOut: [] },
    { id: 'camiseta-cruz-negro', name: 'Camiseta Cruz', color: 'Negro', hex: '#161616', tone: 'oscuro', cat: 'camisetas', collection: 'acid-wash', badge: 'Nuevo', price: null, salePrice: null, img: 'img/camiseta-basica-negra.jpg',
      desc: 'Camiseta boxy fit de algodón pesado con cruz estampada en rojo vino al frente.', soldOut: [] },
    { id: 'camiseta-cruz-marfil', name: 'Camiseta Cruz', color: 'Marfil', hex: '#F1ECE3', tone: 'claro', cat: 'camisetas', collection: 'acid-wash', badge: 'Nuevo', price: null, salePrice: null, img: 'img/camiseta-euphoria.webp',
      desc: 'Camiseta boxy fit de algodón pesado con cruz estampada en negro al frente.', soldOut: [] },
    { id: 'blazer-terciopelo', name: 'Blazer Hombreras XL', color: 'Terciopelo negro', hex: '#1C1A22', tone: 'oscuro', cat: 'chaquetas', collection: 'nueva-ola', badge: 'Nuevo', price: null, salePrice: null, img: 'img/chaqueta-militar.jpg',
      desc: 'Blazer de terciopelo con hombreras amplias de inspiración ochentera, doble botón y corte largo.', soldOut: [] },
    { id: 'blazer-crema', name: 'Blazer Hombreras XL', color: 'Lana crema', hex: '#E4DDCF', tone: 'claro', cat: 'chaquetas', collection: 'nueva-ola', badge: 'Pocas', price: null, salePrice: null, img: 'img/look-camiseta-metal.jpg',
      desc: 'Blazer de lana con hombreras amplias de inspiración ochentera, doble botón y corte largo.', soldOut: [] },
    { id: 'gabardina-cuero', name: 'Gabardina de cuero', color: 'Grafito', hex: '#2E2E30', tone: 'oscuro', cat: 'chaquetas', collection: 'cuero-ceniza', badge: 'Nuevo', price: null, salePrice: null, img: 'img/abrigo-capucha-largo.jpg',
      desc: 'Gabardina larga hasta el tobillo con cinturón y solapas amplias.', soldOut: [] },
    { id: 'gabardina-arena', name: 'Gabardina', color: 'Arena', hex: '#D8C9AD', tone: 'claro', cat: 'chaquetas', collection: 'cuero-ceniza', badge: 'Nuevo', price: null, salePrice: null, img: 'img/look-vias-tren.jpg',
      desc: 'Gabardina larga hasta el tobillo con cinturón y solapas amplias.', soldOut: [] },
    { id: 'baggy-carbon', name: 'Pantalón Baggy Plisado', color: 'Carbón', hex: '#2A2A2C', tone: 'oscuro', cat: 'pantalones', collection: 'nueva-ola', badge: 'Nuevo', price: null, salePrice: null, img: 'img/look-falda-cuadros.jpg',
      desc: 'Pantalón de tiro alto con pliegues frontales y pierna ancha.', soldOut: [] },
    { id: 'baggy-perla', name: 'Pantalón Baggy Plisado', color: 'Gris perla', hex: '#D9D8D5', tone: 'claro', cat: 'pantalones', collection: 'nueva-ola', badge: 'Nuevo', price: null, salePrice: null, img: 'img/look-hoodie-cadenas.jpg',
      desc: 'Pantalón de tiro alto con pliegues frontales y pierna ancha.', soldOut: [] },
    { id: 'sueter-malla', name: 'Suéter de malla', color: 'Negro', hex: '#161616', tone: 'oscuro', cat: 'tejidos', collection: 'nueva-ola', badge: 'Últimas', price: null, salePrice: null, img: 'img/vestido-malla.jpg',
      desc: 'Suéter de tejido abierto con mangas largas, para llevar en capas.', soldOut: [] },
    { id: 'camisa-encaje', name: 'Camisa de encaje', color: 'Hueso', hex: '#E6E1D7', tone: 'claro', cat: 'tejidos', collection: 'nueva-ola', badge: 'Nuevo', price: null, salePrice: null, img: 'img/conjunto-terciopelo-vino.jpg',
      desc: 'Camisa de encaje con cuello de volantes, inspirada en la nueva ola de los ochenta.', soldOut: [] },
    { id: 'capa-negra', name: 'Abrigo capa', color: 'Lana negra', hex: '#161616', tone: 'oscuro', cat: 'chaquetas', collection: 'cuero-ceniza', badge: 'Pocas', price: null, salePrice: null, img: 'img/tunica-capucha-tejida.jpg',
      desc: 'Abrigo capa de lana con cuello alto y caída amplia.', soldOut: [] },
    { id: 'capa-marfil', name: 'Abrigo capa', color: 'Marfil', hex: '#EFEAE1', tone: 'claro', cat: 'chaquetas', collection: 'cuero-ceniza', badge: 'Nuevo', price: null, salePrice: null, img: 'img/hoodie-new-york.jpg',
      desc: 'Abrigo capa de lana con cuello alto y caída amplia.', soldOut: [] }
  ],

  // Productos en Flash sale (por id) y fin de la promoción
  flashSale: {
    ids: ['hoodie-acid-negro', 'camiseta-cruz-marfil', 'blazer-crema', 'baggy-carbon', 'sueter-malla', 'capa-marfil'],
    endsAt: null // ej. '2026-12-31T23:59:00-05:00' (null = 6 horas desde que se abre la página)
  },

  sizes: ['S', 'M', 'L', 'XL', 'XXL']
};

/* ---- EJEMPLO: vistas extra en la página de producto.
        Cada prenda puede tener imgs: [frente, espalda, detalle, en modelo].
        Mientras no las tengas, se rellenan con otras fotos de ejemplo.
        Borra este bloque cuando cargues tus fotos reales. ---- */
(function () {
  var pool = window.CENIZA.products.map(function (p) { return p.img; }).filter(Boolean);
  window.CENIZA.products.forEach(function (p, i) {
    if (p.imgs || !p.img) return;
    p.imgs = [p.img, pool[(i + 5) % pool.length], pool[(i + 9) % pool.length], pool[(i + 13) % pool.length]];
  });
})();
