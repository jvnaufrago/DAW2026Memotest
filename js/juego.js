/* Motor del juego: estado, turnos, cronómetro y puntaje. */
var Memotest = window.Memotest || {};

(function (M) {
  'use strict';

  var DEMORA_ERROR_MS = 800;
  var DEMORA_VICTORIA_MS = 700; // Deja ver el giro de la última pareja antes del modal.

  var ahora = window.performance && window.performance.now
    ? function () { return window.performance.now(); }
    : function () { return Date.now(); };

  var estado = {
    partida: 0, // Se incrementa en cada partida para descartar temporizadores de la anterior.
    jugador: '',
    nivel: 'medio',
    primeraCarta: null,
    tableroBloqueado: false,
    movimientos: 0,
    paresEncontrados: 0,
    totalPares: 0,
    segundos: 0,
    inicio: 0,
    intervalo: null,
    temporizador: null,
    juegoActivo: false
  };

  function mezclarFisherYates(array) {
    var resultado = array.slice();
    var i, j, temporal;
    for (i = resultado.length - 1; i > 0; i--) {
      j = Math.floor(Math.random() * (i + 1));
      temporal = resultado[i];
      resultado[i] = resultado[j];
      resultado[j] = temporal;
    }
    return resultado;
  }

  // Cada movimiento es una pareja encontrada o un error.
  function calcularErrores() {
    return estado.movimientos - estado.paresEncontrados;
  }

  // Solo restan los pares que no coinciden: acertar no descuenta puntos.
  function calcularPuntaje() {
    var nivel = M.datos.obtenerNivel(estado.nivel);
    var base = 1000 * nivel.multiplicador;
    var penalizacion = (calcularErrores() * nivel.penalizacion) + (estado.segundos * 2);
    return Math.max(100, Math.round(base - penalizacion));
  }

  function refrescarHUD() {
    M.ui.actualizarHUD({
      jugador: estado.jugador,
      movimientos: estado.movimientos,
      errores: calcularErrores(),
      paresEncontrados: estado.paresEncontrados,
      totalPares: estado.totalPares,
      segundos: estado.segundos,
      puntaje: calcularPuntaje()
    });
  }

  // Se mide contra el reloj en lugar de contar ticks: setInterval se atrasa,
  // sobre todo con la pestaña en segundo plano.
  function medirTiempo() {
    estado.segundos = Math.floor((ahora() - estado.inicio) / 1000);
  }

  function iniciarCronometro() {
    if (estado.intervalo) return;
    estado.inicio = ahora();
    estado.intervalo = setInterval(function () {
      medirTiempo();
      refrescarHUD();
    }, 200);
  }

  function detenerCronometro() {
    clearInterval(estado.intervalo);
    estado.intervalo = null;
  }

  function finalizarPartida() {
    var partida = estado.partida;
    var guardado;

    medirTiempo();
    detenerCronometro();
    estado.juegoActivo = false;
    refrescarHUD();

    guardado = M.almacenamiento.guardarPuntaje({
      jugador: estado.jugador,
      nivel: estado.nivel,
      movimientos: estado.movimientos,
      errores: calcularErrores(),
      tiempoSegundos: estado.segundos,
      puntos: calcularPuntaje()
    });

    setTimeout(function () {
      if (partida !== estado.partida) return; // Ya empezó otra partida.
      M.ui.mostrarVictoria({
        jugador: estado.jugador,
        nivel: M.datos.obtenerNivel(estado.nivel).nombre,
        segundos: estado.segundos,
        movimientos: estado.movimientos,
        errores: calcularErrores(),
        puntaje: calcularPuntaje(),
        errorGuardado: guardado ? '' : 'Tu puntaje no se pudo guardar en el ranking de este navegador.'
      });
    }, DEMORA_VICTORIA_MS);
  }

  function manejarClickCarta(elemento, carta) {
    var primera;

    if (estado.tableroBloqueado || !estado.juegoActivo) return;
    if (elemento.classList.contains('volteada') || elemento.classList.contains('encontrada')) return;

    iniciarCronometro();
    M.ui.voltearCarta(elemento, carta);
    M.sonidos.reproducir('voltear');

    if (!estado.primeraCarta) {
      estado.primeraCarta = { elemento: elemento, carta: carta };
      return;
    }

    primera = estado.primeraCarta;
    estado.primeraCarta = null;
    estado.movimientos++;

    if (primera.carta.id === carta.id) {
      M.ui.marcarEncontrada(primera.elemento, carta);
      M.ui.marcarEncontrada(elemento, carta);
      estado.paresEncontrados++;
      refrescarHUD();
      if (estado.paresEncontrados === estado.totalPares) {
        M.sonidos.reproducir('victoria');
        finalizarPartida();
      } else {
        M.sonidos.reproducir('acierto');
      }
      return;
    }

    M.sonidos.reproducir('error');
    refrescarHUD();
    estado.tableroBloqueado = true;
    M.ui.marcarError(primera.elemento);
    M.ui.marcarError(elemento);
    estado.temporizador = setTimeout(function () {
      M.ui.ocultarCarta(primera.elemento);
      M.ui.ocultarCarta(elemento);
      estado.tableroBloqueado = false;
    }, DEMORA_ERROR_MS);
  }

  function comenzarNuevoJuego(datos) {
    var cartasUnicas = M.datos.obtenerCartas(datos.nivel);
    var tablero = M.ui.porId('tablero');

    detenerCronometro();
    clearTimeout(estado.temporizador);

    estado.partida++;
    estado.jugador = datos.jugador;
    estado.nivel = datos.nivel;
    estado.primeraCarta = null;
    estado.tableroBloqueado = false;
    estado.movimientos = 0;
    estado.paresEncontrados = 0;
    estado.totalPares = cartasUnicas.length;
    estado.segundos = 0;
    estado.juegoActivo = true;

    tablero.className = 'tablero ' + datos.nivel;
    M.ui.renderizarTablero(mezclarFisherYates(cartasUnicas.concat(cartasUnicas)), tablero, manejarClickCarta);
    refrescarHUD();
  }

  // Los scripts están al final del <body>: el DOM ya está construido.
  M.validaciones.inicializar(comenzarNuevoJuego);
  M.ui.porId('btn-reiniciar').addEventListener('click', function () {
    M.ui.porId('modal-victoria').close();
    comenzarNuevoJuego({ jugador: estado.jugador, nivel: estado.nivel });
  });
})(Memotest);
