# CENIZA — Tienda web

Tienda de ropa oscura, gótica y oversize con detalles ochenteros. El sitio está hecho en HTML, CSS y JavaScript puro, sin instalaciones ni dependencias.

## Cómo verla

- **Mientras desarrollas (recomendado):** doble clic en `Ver pagina.bat`. Abre la tienda en http://localhost:5500 y la recarga sola cada vez que guardas un archivo. Para apagarlo, cierra la ventana negra. Necesita Node.js. La carpeta `_dev` y el `.bat` son solo para desarrollo y no se suben a la web.
- **Rápido:** abre `index.html` con doble clic.
- **Otro servidor local**, con Node instalado:
  ```bash
  npx serve .
  ```
  Luego abre la dirección que te muestre, por ejemplo http://localhost:3000.

## Estructura

```
ceniza-web/
├── index.html          Inicio: portada con carrusel, Lo nuevo, categorías, manifiesto y club
├── tienda.html         Catálogo con filtros de categoría, tono y talla
├── producto.html       Detalle de prenda (producto.html?id=hoodie-acid-negro)
├── colecciones.html    Las 3 colecciones
├── flash-sale.html     Ofertas con cuenta regresiva
├── galeria.html        Lookbook
├── buscar.html         Buscador en vivo
├── cuenta.html         Iniciar sesión y crear cuenta (formularios de demostración)
├── bolsa.html          Carrito guardado en el navegador
├── guia-tallas.html    Tabla de medidas por tipo de prenda
├── envios.html         Envíos, pago contraentrega y preguntas frecuentes
├── css/styles.css      Todos los estilos y la versión para celular
├── js/data.js          Catálogo: productos, colecciones, precios, fotos y WhatsApp
├── js/app.js           Lógica de cada página
└── img/                Aquí van las fotos de las prendas
```

## Qué editar primero

1. **`js/data.js`**
   - `whatsapp`: tu número con indicativo, sin + ni espacios (ej. `573001234567`). Lo usan el botón flotante, "Comprar por WhatsApp" y "Pagar contraentrega".
   - `price` y `salePrice` de cada producto: número en pesos (ej. `159900`). Mientras sea `null`, se muestra `[PRECIO]`.
   - `img` de cada producto: ruta de la foto (ej. `'img/hoodie-acid-negro.jpg'`).
   - `soldOut`: tallas agotadas de cada prenda (ej. `['XXL']`).
   - `flashSale.endsAt`: fecha y hora en que termina la oferta.
2. **Textos entre corchetes** en los `.html`: `[MONTO]`, `[TIEMPO DE ENTREGA]`, `[CONDICIONES]`, `[ALTURA]`, `[COMPOSICIÓN]`, `[GRAMAJE]`, `-[X]%` y `#[HASHTAG]`.
3. **Guía de tallas:** las medidas reales van en `js/app.js`, en `pages.guia`.
4. **Redes:** en el pie de página de cada `.html` cambia los enlaces de Instagram y TikTok por los de tu cuenta.

## Colores y letras

Están en las variables al inicio de `css/styles.css`:

| Variable | Uso | Valor |
|---|---|---|
| `--accent` | Rojo vino: barra superior, botones y detalles | `#8E1B24` |
| `--neon` | Violeta VHS: códigos, contador y Flash sale | `#9B82FF` |
| `--bg` | Fondo | `#0A0A0A` |
| `--fg` | Texto principal (hueso) | `#EDEAE4` |

Tipografías de Google Fonts:
- **Unbounded** (gruesa, en minúsculas) para el logo junto a la calavera.
- **Metal Mania** para los títulos grandes.
- **UnifrakturMaguntia** para los títulos de sección.
- **Inter** para el texto.
- **VT323** para los detalles VHS.

## Lo que falta para vender de verdad

- **Pagos:** el botón "Finalizar compra" de la bolsa está listo para conectarlo a una pasarela, como Wompi, Mercado Pago o ePayco.
- **Cuentas de usuario:** los formularios de `cuenta.html` son de demostración.
- **Publicación:** al ser un sitio estático, se puede subir gratis a Netlify, Vercel o GitHub Pages.
