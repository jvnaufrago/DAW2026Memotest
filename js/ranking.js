/* Ranking en un modal: filtro por nivel, cuatro órdenes y borrado del
   historial con un cartel de confirmación propio (sin confirm()). */
var Memotest = window.Memotest || {};

(function (M) {
  'use strict';

  var TOP = 50;
  var modal = M.ui.porId('modal-ranking');
  var confirmacion = M.ui.porId('modal-confirmar');
  var selectOrden = M.ui.porId('orden-ranking');
  var botonesNivel = document.querySelectorAll('#modal-ranking .filtros button');
  var nivelActual = '';
  var i;

  function crearCelda(etiqueta, texto) {
    var celda = M.ui.crearElemento(etiqueta);
    celda.textContent = texto;
    return celda;
  }

  function mostrar() {
    var partidas = M.almacenamiento.obtenerRanking(nivelActual, selectOrden.value, TOP);
    var cuerpo = M.ui.porId('cuerpo-ranking');
    var j, p, fila, nombre;

    for (j = 0; j < botonesNivel.length; j++) {
      botonesNivel[j].setAttribute('aria-pressed',
        botonesNivel[j].getAttribute('data-nivel') === nivelActual ? 'true' : 'false');
    }

    cuerpo.innerHTML = '';
    for (j = 0; j < partidas.length; j++) {
      p = partidas[j];
      fila = M.ui.crearElemento('tr');
      nombre = crearCelda('th', p.jugador);
      nombre.setAttribute('scope', 'row');
      fila.appendChild(crearCelda('td', String(j + 1)));
      fila.appendChild(nombre);
      fila.appendChild(crearCelda('td', M.datos.obtenerNivel(p.nivel).nombre));
      fila.appendChild(crearCelda('td', String(p.puntos)));
      fila.appendChild(crearCelda('td', String(p.movimientos)));
      // Las partidas guardadas antes de registrar los errores no los tienen.
      fila.appendChild(crearCelda('td', typeof p.errores === 'number' ? String(p.errores) : '--'));
      fila.appendChild(crearCelda('td', M.ui.formatearTiempo(p.tiempoSegundos)));
      fila.appendChild(crearCelda('td', M.ui.formatearFecha(p.fecha)));
      cuerpo.appendChild(fila);
    }

    M.ui.porId('ranking-vacio').hidden = partidas.length > 0;
    M.ui.porId('tabla-contenedor').hidden = partidas.length === 0;
    M.ui.porId('btn-borrar-ranking').disabled = M.almacenamiento.obtenerRanking('', 'puntaje', 1).length === 0;
  }

  function abrir() {
    mostrar();
    if (!modal.open) modal.showModal();
  }

  function alElegirNivel(e) {
    nivelActual = e.currentTarget.getAttribute('data-nivel');
    mostrar();
  }

  for (i = 0; i < botonesNivel.length; i++) {
    botonesNivel[i].addEventListener('click', alElegirNivel);
  }
  selectOrden.addEventListener('change', mostrar);

  M.ui.porId('btn-ranking').addEventListener('click', abrir);
  M.ui.porId('enlace-ranking').addEventListener('click', function (e) {
    e.preventDefault();
    abrir();
  });
  M.ui.porId('btn-cerrar-ranking').addEventListener('click', function () {
    modal.close();
  });

  // Borrar historial: primero pregunta con el cartel propio.
  M.ui.porId('btn-borrar-ranking').addEventListener('click', function () {
    confirmacion.showModal();
  });
  M.ui.porId('btn-cancelar-borrado').addEventListener('click', function () {
    confirmacion.close();
  });
  M.ui.porId('btn-confirmar-borrado').addEventListener('click', function () {
    M.almacenamiento.borrarRanking();
    confirmacion.close();
    mostrar();
  });

  // Desde el cartel de victoria se pasa directo al ranking.
  M.ui.porId('btn-ver-ranking').addEventListener('click', function () {
    M.ui.porId('modal-victoria').close();
    abrir();
  });

  // Desde otra página se llega con index.html#ranking.
  if (window.location.hash === '#ranking') abrir();

  M.ranking = {
    abrir: abrir
  };
})(Memotest);
