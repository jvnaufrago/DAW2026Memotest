/* Efectos de sonido del juego y botón para silenciarlos. */
var Memotest = window.Memotest || {};

(function (M) {
  'use strict';

  // Sonidos sintetizados para este proyecto: no tienen derechos de terceros.
  var ARCHIVOS = {
    voltear: 'sonidos/voltear.wav',
    acierto: 'sonidos/acierto.wav',
    error: 'sonidos/error.wav',
    victoria: 'sonidos/victoria.wav'
  };

  var audios = {};
  var silenciado = M.almacenamiento.obtenerSilencio();
  var boton = document.getElementById('btn-sonido');
  var nombre;

  if (typeof window.Audio === 'function') {
    for (nombre in ARCHIVOS) {
      if (ARCHIVOS.hasOwnProperty(nombre)) {
        audios[nombre] = new window.Audio(ARCHIVOS[nombre]);
        audios[nombre].preload = 'auto';
      }
    }
  }

  function actualizarBoton() {
    boton.setAttribute('aria-pressed', silenciado ? 'true' : 'false');
    boton.textContent = silenciado ? 'Sonido: apagado' : 'Sonido: encendido';
  }

  function reproducir(clave) {
    var audio = audios[clave];
    var promesa;
    if (silenciado || !audio) return;
    try {
      audio.currentTime = 0; // Permite repetir el sonido aunque no haya terminado.
      promesa = audio.play();
      // play() devuelve una promesa que se rechaza si el navegador bloquea el audio.
      if (promesa && typeof promesa['catch'] === 'function') promesa['catch'](function () {});
    } catch (e) {
      // Sin sonido el juego sigue funcionando.
    }
  }

  boton.addEventListener('click', function () {
    silenciado = !silenciado;
    M.almacenamiento.guardarSilencio(silenciado);
    actualizarBoton();
  });
  actualizarBoton();

  M.sonidos = {
    reproducir: reproducir
  };
})(Memotest);
