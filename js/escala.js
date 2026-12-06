/* =========================================================
   CENIZA — Escala para pantallas anchas y zoom alejado
   El diseño se ve como en la referencia hasta 2560 px de ancho.
   Si la ventana es más ancha, por un monitor grande o porque se
   alejó el zoom del navegador, toda la página se agranda en la
   misma proporción para llenar la pantalla. Acercar el zoom
   sigue funcionando normal.
   ========================================================= */
(function () {
  var ANCHO_DISENO = 2560;
  var root = document.documentElement;
  function ajustar() {
    var escala = window.innerWidth / ANCHO_DISENO;
    root.style.zoom = escala > 1 ? escala.toFixed(4) : '';
  }
  ajustar();
  window.addEventListener('resize', ajustar);
})();
