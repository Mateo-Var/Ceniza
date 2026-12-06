/* =========================================================
   CENIZA — Lógica de la tienda (JavaScript puro, sin dependencias)
   Cada página declara <body data-page="..."> y aquí se inicia lo suyo.
   La bolsa se guarda en localStorage del navegador.
   ========================================================= */
(function () {
  'use strict';
  var D = window.CENIZA;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var params = new URLSearchParams(location.search);

  /* ---------- Utilidades ---------- */
  function money(n) {
    if (n == null) return '[PRECIO]';
    return '$' + Number(n).toLocaleString('es-CO');
  }
  function byId(id) { return D.products.filter(function (p) { return p.id === id; })[0]; }
  function siblings(p) { return D.products.filter(function (q) { return q.name === p.name; }); }
  function catName(id) { var c = D.categories.filter(function (c) { return c.id === id; })[0]; return c ? c.name : ''; }
  function tag(p) { return 'CH-' + String(D.products.indexOf(p) + 1).padStart(2, '0'); }
  function waLink(text) { return 'https://wa.me/' + (D.whatsapp || '') + (text ? '?text=' + encodeURIComponent(text) : ''); }

  // eager = foto visible apenas abre la página: se pide primero y sin esperar
  // Descarga en segundo plano las fotos que se verán al cambiar de diapositiva o de vista
  function precargar(srcs) {
    var ir = function () { srcs.forEach(function (s) { if (s) { var im = new Image(); im.decoding = 'async'; im.src = s; } }); };
    if (document.readyState === 'complete') ir(); else window.addEventListener('load', ir);
  }
  function photo(p, label, tone, eager) {
    var light = (tone || (p && p.tone)) === 'claro';
    var carga = eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"';
    var img = p && p.img ? '<img src="' + esc(p.img) + '" alt="' + esc(p.name + ' ' + (p.color || '')) + '" ' + carga + '>' : '';
    return '<div class="ph' + (light ? ' ph--light' : '') + '">' + (img || esc(label || 'Foto del producto')) + '</div>';
  }

  /* ---------- Bolsa (localStorage) ---------- */
  var KEY = 'ceniza-bolsa';
  function getCart() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  function setCart(c) { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} updateBagCount(); }
  function addToCart(id, size, qty) {
    var c = getCart();
    var line = c.filter(function (l) { return l.id === id && l.size === size; })[0];
    if (line) line.qty = Math.min(9, line.qty + qty); else c.push({ id: id, size: size, qty: qty });
    setCart(c);
  }
  function updateBagCount() {
    var n = getCart().reduce(function (s, l) { return s + l.qty; }, 0);
    $$('.bag-count').forEach(function (el) { el.textContent = n ? String(n) : ''; });
  }

  /* ---------- Componentes ---------- */
  function cardHTML(p, opts) {
    opts = opts || {};
    var href = 'producto.html?id=' + encodeURIComponent(p.id);
    var sale = opts.sale;
    var sib = siblings(p).filter(function (q) { return q !== p; })[0];
    var qv = opts.quickView ? (
      '<div class="qv">' +
        '<div class="qv__head"><span class="qv__title">Vista rápida</span><span class="muted" style="font-size:12px">' + (sib ? 'También en ' + esc(sib.color.toLowerCase()) : 'Edición única') + '</span></div>' +
        '<div class="qv__sizes" role="group" aria-label="Talla">' + D.sizes.slice(0, 4).map(function (z) { return '<button type="button" data-size="' + z + '">' + z + '</button>'; }).join('') + '</div>' +
        '<button type="button" class="btn" data-add="' + esc(p.id) + '">Agregar a la bolsa</button>' +
        '<a class="qv__more" href="' + href + '">Ver prenda →</a>' +
      '</div>') : '';
    var price = sale
      ? '<span class="card__price"><span class="old-price">' + money(p.price) + '</span>' + (p.salePrice != null ? money(p.salePrice) : '[PRECIO SALE]') + '</span>'
      : '<span class="card__meta">' + esc(p.color) + ' · ' + money(p.price) + '</span>';
    return '<article class="card">' +
      '<div class="card__media">' + photo(p) +
        (sale ? '<span class="card__badge card__badge--sale">' + (opts.off || '-[X]%') + '</span>' : '<span class="card__badge">' + esc(p.badge) + '</span>') +
        '<span class="card__tag">' + tag(p) + '</span>' + qv +
      '</div>' +
      '<a class="card__name" href="' + href + '">' + esc(p.name) + (sale ? ' — ' + esc(p.color) : '') + '</a>' +
      price + (opts.extra || '') +
    '</article>';
  }

  // Delegación: vista rápida (talla + agregar)
  document.addEventListener('click', function (e) {
    var sizeBtn = e.target.closest('.qv__sizes button');
    if (sizeBtn) {
      $$('button', sizeBtn.parentNode).forEach(function (b) { b.classList.toggle('is-on', b === sizeBtn); });
      return;
    }
    var add = e.target.closest('[data-add]');
    if (add) {
      var qv = add.closest('.qv');
      var on = qv && $('.qv__sizes .is-on', qv);
      if (!on) { add.textContent = 'Elige una talla'; setTimeout(function () { add.textContent = 'Agregar a la bolsa'; }, 1400); return; }
      addToCart(add.getAttribute('data-add'), on.getAttribute('data-size'), 1);
      add.textContent = 'Agregado ✓';
      setTimeout(function () { add.textContent = 'Agregar a la bolsa'; }, 1600);
    }
  });

  // Acordeones genéricos
  function initAccordions(root) {
    $$('.acc__btn', root).forEach(function (btn) {
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      btn.addEventListener('click', function () {
        var open = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!open));
        if (panel) panel.hidden = open;
      });
    });
  }

  // Desplazamiento horizontal con la rueda del mouse
  function wheelScroll(el) {
    el.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      var max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return;
      if ((el.scrollLeft <= 0 && e.deltaY < 0) || (el.scrollLeft >= max - 1 && e.deltaY > 0)) return;
      e.preventDefault();
      el.scrollBy({ left: e.deltaY, behavior: 'auto' });
    }, { passive: false });
  }

  /* ---------- Páginas ---------- */
  var pages = {};

  pages.inicio = function () {
    // Carrusel de la portada
    var slides = D.collections;
    var i = 0;
    function paint() {
      var c = slides[i];
      $('#hero-num').textContent = '0' + (i + 1);
      $('#hero-kicker').textContent = 'Colección ' + c.num;
      $('#hero-title').textContent = c.name;
      $('#hero-text').textContent = c.text;
      $('#hero-img').innerHTML = photo(c, 'Foto · ' + c.name, c.tone, true);
    }
    $('#hero-prev').addEventListener('click', function () { i = (i + slides.length - 1) % slides.length; paint(); });
    $('#hero-next').addEventListener('click', function () { i = (i + 1) % slides.length; paint(); });
    paint();
    precargar(slides.map(function (c) { return c.img; }));

    // Lo nuevo + filtro de tono
    var row = $('#nuevo-row');
    function renderRow(tone) {
      row.innerHTML = D.products.filter(function (p) { return tone === 'todo' || p.tone === tone; })
        .map(function (p) { return cardHTML(p, { quickView: true }); }).join('');
    }
    $$('#nuevo-tabs .chip').forEach(function (b) {
      b.addEventListener('click', function () {
        $$('#nuevo-tabs .chip').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        renderRow(b.getAttribute('data-tone'));
      });
    });
    renderRow('todo');
    wheelScroll(row);

    // Club
    var form = $('#club-form');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      $('button', form).textContent = 'Listo ✝ Te avisamos';
      form.reset();
    });
  };

  pages.tienda = function () {
    var st = { cat: params.get('cat') || 'todo', tone: 'todo', size: '' };
    var catsBox = $('#f-cats');
    var all = [{ id: 'todo', name: 'Todo' }].concat(D.categories);
    catsBox.innerHTML = all.map(function (c) {
      var n = c.id === 'todo' ? D.products.length : D.products.filter(function (p) { return p.cat === c.id; }).length;
      return '<button type="button" class="cat-btn" data-cat="' + c.id + '">' + esc(c.name) + '<span>' + n + '</span></button>';
    }).join('');
    function render() {
      $$('.cat-btn', catsBox).forEach(function (b) { var on = b.getAttribute('data-cat') === st.cat; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on)); });
      $$('#f-tones .chip').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-tone') === st.tone)); });
      $$('#f-sizes .chip').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-size') === st.size)); });
      var list = D.products.filter(function (p) {
        return (st.cat === 'todo' || p.cat === st.cat) && (st.tone === 'todo' || p.tone === st.tone) && (!st.size || (p.soldOut || []).indexOf(st.size) === -1);
      });
      var sort = $('#sort').value;
      if (sort === 'asc' || sort === 'desc') list = list.slice().sort(function (a, b) { return ((a.price || 0) - (b.price || 0)) * (sort === 'asc' ? 1 : -1); });
      $('#count').textContent = list.length + ' PRENDAS';
      $('#grid').innerHTML = list.map(function (p) { return cardHTML(p); }).join('');
      $('#empty').hidden = list.length > 0;
      $('#shop-title').textContent = st.cat === 'todo' ? 'Todo' : catName(st.cat);
    }
    catsBox.addEventListener('click', function (e) { var b = e.target.closest('.cat-btn'); if (b) { st.cat = b.getAttribute('data-cat'); render(); } });
    $('#f-tones').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (b) { st.tone = b.getAttribute('data-tone'); render(); } });
    $('#f-sizes').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (b) { var z = b.getAttribute('data-size'); st.size = st.size === z ? '' : z; render(); } });
    $('#sort').addEventListener('change', render);
    render();
  };

  pages.producto = function () {
    var p = byId(params.get('id')) || D.products[0];
    var views = ['Frente', 'Espalda', 'Detalle', 'En modelo'];
    var st = { photo: 0, size: '', qty: 1 };
    document.title = 'CENIZA — ' + p.name + ' ' + p.color;
    $('#crumb-cat').textContent = catName(p.cat);
    $('#crumb-cat').href = 'tienda.html?cat=' + p.cat;
    $('#crumb-name').textContent = p.name;
    $('#p-code').textContent = tag(p) + ' · ' + (D.collections.filter(function (c) { return c.id === p.collection; })[0] || {}).name;
    $('#p-name').textContent = p.name;
    $('#p-price').textContent = money(p.price);
    $('#p-color').textContent = p.color;
    $('#p-desc').textContent = p.desc;

    var fotos = p.imgs || (p.img ? [p.img] : []);
    function vista(k) { return Object.assign({}, p, { img: fotos[k] || p.img }); }
    function paintGallery() {
      $('#p-main').innerHTML = photo(vista(st.photo), 'Foto · ' + views[st.photo] + ' · ' + p.color, null, true) + '<span class="card__badge">' + esc(p.badge) + '</span><span class="card__tag">REC ● 0' + (st.photo + 1) + ' / 04</span>';
      $$('#p-thumbs .thumb').forEach(function (t, k) { t.classList.toggle('is-on', k === st.photo); t.setAttribute('aria-pressed', String(k === st.photo)); });
    }
    $('#p-thumbs').innerHTML = views.map(function (v, k) {
      return '<button type="button" class="thumb' + (p.tone === 'claro' ? ' thumb--light' : '') + '" aria-label="Ver foto: ' + v + '">' + (vista(k).img ? '<img src="' + esc(vista(k).img) + '" alt="" loading="lazy">' : '') + '<span>0' + (k + 1) + '</span></button>';
    }).join('');
    $$('#p-thumbs .thumb').forEach(function (t, k) { t.addEventListener('click', function () { st.photo = k; paintGallery(); }); });
    paintGallery();
    precargar(fotos);

    $('#p-swatches').innerHTML = siblings(p).map(function (q) {
      return '<a class="swatch' + (q === p ? ' is-on' : '') + '" href="producto.html?id=' + q.id + '" style="background:' + q.hex + '" aria-label="Color ' + esc(q.color) + '"' + (q === p ? ' aria-current="true"' : '') + '></a>';
    }).join('');

    var sizesBox = $('#p-sizes');
    sizesBox.innerHTML = D.sizes.map(function (z) {
      var off = (p.soldOut || []).indexOf(z) > -1;
      return '<button type="button" class="chip" data-size="' + z + '" aria-pressed="false"' + (off ? ' disabled aria-label="Talla ' + z + ', agotada"' : '') + '>' + z + '</button>';
    }).join('');
    sizesBox.addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b || b.disabled) return;
      st.size = b.getAttribute('data-size');
      $$('.chip', sizesBox).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      $('#p-size').textContent = st.size;
    });
    $('#q-dec').addEventListener('click', function () { st.qty = Math.max(1, st.qty - 1); $('#q-val').textContent = st.qty; });
    $('#q-inc').addEventListener('click', function () { st.qty = Math.min(9, st.qty + 1); $('#q-val').textContent = st.qty; });
    var addBtn = $('#p-add');
    addBtn.addEventListener('click', function () {
      if (!st.size) { $('#p-size').textContent = 'elige una talla'; sizesBox.querySelector('.chip:not(:disabled)').focus(); return; }
      addToCart(p.id, st.size, st.qty);
      addBtn.textContent = 'Agregado ✓';
      setTimeout(function () { addBtn.textContent = 'Agregar a la bolsa'; }, 1600);
    });
    $('#p-wa').addEventListener('click', function () {
      this.href = waLink('Hola CENIZA, quiero comprar: ' + p.name + ' (' + p.color + ')' + (st.size ? ', talla ' + st.size : '') + ', cantidad ' + st.qty + '.');
    });
    initAccordions($('#p-acc'));

    var look = D.products.filter(function (q) { return q.cat !== p.cat && q.tone !== p.tone; }).slice(0, 4);
    $('#look').innerHTML = look.map(function (q) { return cardHTML(q); }).join('');
  };

  pages.colecciones = function () {
    $('#cols').innerHTML = D.collections.map(function (c) {
      return '<article class="collection scan">' +
        '<div class="collection__media">' + photo(c, 'Foto de campaña', c.tone) + '<span class="collection__num">' + c.num + '</span></div>' +
        '<div class="collection__body"><p class="vhs">' + esc(c.code) + '</p><h2>' + esc(c.name) + '</h2>' +
        '<p class="lead">' + esc(c.text) + '</p><p class="eyebrow">' + esc(c.pieces) + '</p>' +
        '<a class="btn" href="tienda.html">Ver colección</a></div></article>';
    }).join('');
  };

  pages.flash = function () {
    var stocks = [['80%', 'Quedan pocas'], ['35%', 'Casi agotado'], ['60%', 'Quedan pocas'], ['20%', 'Últimas unidades'], ['50%', 'Quedan pocas'], ['70%', 'Disponible']];
    $('#sale-grid').innerHTML = D.flashSale.ids.map(byId).filter(Boolean).map(function (p, k) {
      var s = stocks[k % stocks.length];
      return cardHTML(p, { sale: true, extra: '<span class="stock"><i style="width:' + s[0] + '"></i></span><span class="card__meta">' + s[1] + '</span>' });
    }).join('');
    var end = D.flashSale.endsAt ? new Date(D.flashSale.endsAt).getTime() : Date.now() + (5 * 3600 + 59 * 60 + 30) * 1000;
    var pad = function (n) { return String(n).padStart(2, '0'); };
    function tick() {
      var left = Math.max(0, end - Date.now());
      $('#c-h').textContent = pad(Math.floor(left / 3600000));
      $('#c-m').textContent = pad(Math.floor(left / 60000) % 60);
      $('#c-s').textContent = pad(Math.floor(left / 1000) % 60);
    }
    tick(); setInterval(tick, 1000);
  };

  pages.buscar = function () {
    var input = $('#q');
    var norm = function (t) { return String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };
    function render() {
      var q = input.value.trim();
      var list = D.products.filter(function (p) { return !q || norm(p.name + ' ' + p.color).indexOf(norm(q)) > -1; });
      $('#res-label').textContent = q ? list.length + ' RESULTADOS PARA “' + q.toUpperCase() + '”' : 'SUGERIDOS PARA TI';
      $('#res').innerHTML = list.map(function (p) { return cardHTML(p); }).join('');
      $('#none').hidden = list.length > 0;
      $('#clear').hidden = !q;
    }
    input.value = params.get('q') || '';
    input.addEventListener('input', render);
    $('#clear').addEventListener('click', function () { input.value = ''; render(); input.focus(); });
    $$('#sugg .chip').forEach(function (b) { b.addEventListener('click', function () { input.value = b.textContent; render(); }); });
    render();
  };

  pages.cuenta = function () {
    $$('form[data-demo]').forEach(function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        $('.form-msg', f).textContent = 'Formulario de demostración: conecta aquí tu sistema de cuentas.';
      });
    });
  };

  pages.bolsa = function () {
    function render() {
      var cart = getCart();
      var list = $('#cart-list');
      list.innerHTML = cart.map(function (l, k) {
        var p = byId(l.id); if (!p) return '';
        return '<div class="cart-item">' +
          '<a class="cart-item__media" href="producto.html?id=' + p.id + '">' + photo(p, 'Foto') + '</a>' +
          '<div class="cart-item__body"><a class="card__name" href="producto.html?id=' + p.id + '">' + esc(p.name) + '</a>' +
          '<span class="card__meta">' + esc(p.color) + ' · Talla ' + esc(l.size) + '</span><span class="card__price">' + money(p.price) + '</span>' +
          '<div class="cart-item__actions"><div class="qty"><button type="button" data-k="' + k + '" data-d="-1" aria-label="Quitar una unidad">−</button><span>' + l.qty + '</span>' +
          '<button type="button" data-k="' + k + '" data-d="1" aria-label="Agregar una unidad">+</button></div>' +
          '<button type="button" class="text-btn" data-rm="' + k + '">Eliminar</button></div></div></div>';
      }).join('');
      $('#cart-empty').hidden = cart.length > 0;
      if (!cart.length && $('#cart-sugg')) $('#cart-sugg').innerHTML = D.products.filter(function (p) { return p.img; }).slice(0, 6).map(function (p) { return cardHTML(p); }).join('');
      var count = cart.reduce(function (s, l) { return s + l.qty; }, 0);
      var priced = cart.every(function (l) { var p = byId(l.id); return p && p.price != null; });
      var subtotal = cart.reduce(function (s, l) { var p = byId(l.id); return s + (p && p.price ? p.price * l.qty : 0); }, 0);
      $('#s-count').textContent = count;
      $('#s-sub').textContent = priced && cart.length ? money(subtotal) : '[SUBTOTAL]';
      $('#s-total').textContent = priced && cart.length ? money(subtotal) : '[TOTAL]';
      var msg = 'Hola CENIZA, quiero pedir contraentrega:\n' + cart.map(function (l) { var p = byId(l.id); return '- ' + l.qty + ' x ' + p.name + ' (' + p.color + ', talla ' + l.size + ')'; }).join('\n');
      $('#s-wa').href = waLink(msg);
    }
    $('#cart-list').addEventListener('click', function (e) {
      var cart = getCart();
      var b = e.target.closest('[data-d]');
      if (b) { var l = cart[+b.getAttribute('data-k')]; l.qty = Math.min(9, Math.max(1, l.qty + +b.getAttribute('data-d'))); setCart(cart); render(); return; }
      var r = e.target.closest('[data-rm]');
      if (r) { cart.splice(+r.getAttribute('data-rm'), 1); setCart(cart); render(); }
    });
    $('#checkout').addEventListener('click', function () {
      this.textContent = 'Conecta aquí tu pasarela de pago';
    });
    render();
  };

  pages.guia = function () {
    var TYPES = {
      hoodies: ['Pecho', 'Largo', 'Manga', 'Hombro'], camisetas: ['Pecho', 'Largo', 'Manga', 'Hombro'],
      pantalones: ['Cintura', 'Cadera', 'Largo', 'Bota'], chaquetas: ['Pecho', 'Largo', 'Manga', 'Hombro']
    };
    function render(type) {
      var cols = TYPES[type];
      $('#t-head').innerHTML = '<tr><th scope="col">Talla</th>' + cols.map(function (c) { return '<th scope="col">' + c + '</th>'; }).join('') + '</tr>';
      $('#t-body').innerHTML = D.sizes.map(function (z) { return '<tr><th scope="row">' + z + '</th>' + cols.map(function () { return '<td>— cm</td>'; }).join('') + '</tr>'; }).join('');
      $$('#g-tabs .chip').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-type') === type)); });
    }
    $('#g-tabs').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (b) render(b.getAttribute('data-type')); });
    render('hoodies');
  };

  pages.envios = function () { initAccordions(document); };

  /* ---------- Arranque ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    updateBagCount();
    $$('[data-wa]').forEach(function (a) { a.href = waLink(a.getAttribute('data-wa')); });
    var page = document.body.getAttribute('data-page');
    if (pages[page]) pages[page]();
  });
})();
