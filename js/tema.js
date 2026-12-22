/* Modo claro / oscuro. Se carga en el <head> para aplicar el tema antes
   de dibujar la página y evitar un parpadeo con el tema equivocado. */
var Memotest = window.Memotest || {};

(function (M) {
  'use strict';

  var raiz = document.documentElement;
  var tema = M.almacenamiento.obtenerTema();

  // Sin preferencia guardada, se respeta la del sistema operativo.
  if (tema !== 'claro' && tema !== 'oscuro') {
    tema = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'oscuro' : 'claro';
  }

  function aplicar(boton) {
    raiz.setAttribute('data-tema', tema);
    if (!boton) return;
    boton.setAttribute('aria-pressed', tema === 'oscuro' ? 'true' : 'false');
    boton.textContent = tema === 'oscuro' ? 'Modo claro' : 'Modo oscuro';
  }

  aplicar(null);

  document.addEventListener('DOMContentLoaded', function () {
    var boton = document.getElementById('btn-tema');
    if (!boton) return;
    aplicar(boton);
    boton.addEventListener('click', function () {
      tema = tema === 'oscuro' ? 'claro' : 'oscuro';
      M.almacenamiento.guardarTema(tema);
      aplicar(boton);
    });
  });
})(Memotest);
