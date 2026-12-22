/* Página de ranking: tabla de mejores puntajes con filtro por nivel. */
var Memotest = window.Memotest || {};

(function (M) {
  'use strict';

  var TOP = 50;
  var botones = document.querySelectorAll('.filtros button');

  function crearCelda(etiqueta, texto) {
    var celda = M.ui.crearElemento(etiqueta);
    celda.textContent = texto;
    return celda;
  }

  function mostrar(nivel) {
    var partidas = M.almacenamiento.obtenerRanking(nivel, TOP);
    var cuerpo = M.ui.porId('cuerpo-ranking');
    var i, p, fila, nombre;

    for (i = 0; i < botones.length; i++) {
      botones[i].setAttribute('aria-pressed', botones[i].getAttribute('data-nivel') === nivel ? 'true' : 'false');
    }

    cuerpo.innerHTML = '';
    for (i = 0; i < partidas.length; i++) {
      p = partidas[i];
      fila = M.ui.crearElemento('tr');
      nombre = crearCelda('th', p.jugador);
      nombre.setAttribute('scope', 'row');
      fila.appendChild(crearCelda('td', String(i + 1)));
      fila.appendChild(nombre);
      fila.appendChild(crearCelda('td', M.datos.obtenerNivel(p.nivel).nombre));
      fila.appendChild(crearCelda('td', String(p.puntos)));
      fila.appendChild(crearCelda('td', String(p.movimientos)));
      // Errores = movimientos que no encontraron pareja; la partida terminada encontró todas.
      fila.appendChild(crearCelda('td', String(p.movimientos - M.datos.obtenerNivel(p.nivel).pares)));
      fila.appendChild(crearCelda('td', M.ui.formatearTiempo(p.tiempoSegundos)));
      fila.appendChild(crearCelda('td', M.ui.formatearFecha(p.fecha)));
      cuerpo.appendChild(fila);
    }

    M.ui.porId('ranking-vacio').hidden = partidas.length > 0;
    M.ui.porId('tabla-contenedor').hidden = partidas.length === 0;
  }

  function alHacerClick(e) {
    mostrar(e.currentTarget.getAttribute('data-nivel'));
  }

  for (var i = 0; i < botones.length; i++) {
    botones[i].addEventListener('click', alHacerClick);
  }
  mostrar('');
})(Memotest);
