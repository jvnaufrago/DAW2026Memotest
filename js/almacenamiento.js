/* Persistencia en localStorage: último jugador y ranking de partidas. */
var Memotest = window.Memotest || {};

(function (M) {
  'use strict';

  var CLAVE_NOMBRE = 'memotest_ultimo_jugador';
  var CLAVE_RANKING = 'memotest_ranking';
  var CLAVE_SILENCIO = 'memotest_silencio';
  var CLAVE_TEMA = 'memotest_tema';

  // localStorage puede no estar disponible (por ejemplo, con almacenamiento bloqueado).
  function leer(clave) {
    try {
      return window.localStorage.getItem(clave);
    } catch (e) {
      return null;
    }
  }

  function escribir(clave, valor) {
    try {
      window.localStorage.setItem(clave, valor);
      return true;
    } catch (e) {
      return false;
    }
  }

  function esPartidaValida(p) {
    return p !== null && typeof p === 'object' &&
      typeof p.jugador === 'string' && M.datos.esNivelValido(p.nivel) &&
      typeof p.puntos === 'number' && typeof p.movimientos === 'number' &&
      typeof p.tiempoSegundos === 'number' && typeof p.fecha === 'string';
  }

  function leerPartidas() {
    var texto = leer(CLAVE_RANKING);
    var datos;
    if (!texto) return [];
    try {
      datos = JSON.parse(texto);
    } catch (e) {
      return [];
    }
    return Array.isArray(datos) ? datos.filter(esPartidaValida) : [];
  }

  function generarId() {
    return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
  }

  M.almacenamiento = {
    obtenerUltimoJugador: function () {
      return leer(CLAVE_NOMBRE) || '';
    },

    guardarUltimoJugador: function (nombre) {
      escribir(CLAVE_NOMBRE, nombre);
    },

    obtenerTema: function () {
      return leer(CLAVE_TEMA);
    },

    guardarTema: function (tema) {
      escribir(CLAVE_TEMA, tema);
    },

    obtenerSilencio: function () {
      return leer(CLAVE_SILENCIO) === 'si';
    },

    guardarSilencio: function (silenciado) {
      escribir(CLAVE_SILENCIO, silenciado ? 'si' : 'no');
    },

    /* Agrega una partida al ranking. Devuelve false si no se pudo guardar. */
    guardarPuntaje: function (datos) {
      var partidas = leerPartidas();
      partidas.push({
        id: generarId(),
        jugador: datos.jugador,
        nivel: datos.nivel,
        movimientos: datos.movimientos,
        tiempoSegundos: datos.tiempoSegundos,
        puntos: datos.puntos,
        fecha: new Date().toISOString()
      });
      return escribir(CLAVE_RANKING, JSON.stringify(partidas));
    },

    /* Mejores partidas: más puntos primero y, a igual puntaje, menos tiempo. */
    obtenerRanking: function (nivel, top) {
      var partidas = leerPartidas();
      if (nivel) {
        partidas = partidas.filter(function (p) {
          return p.nivel === nivel;
        });
      }
      partidas.sort(function (a, b) {
        return (b.puntos - a.puntos) || (a.tiempoSegundos - b.tiempoSegundos);
      });
      return partidas.slice(0, top || 20);
    }
  };
})(Memotest);
