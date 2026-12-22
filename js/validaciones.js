/* Validación del formulario de inicio, sin alert(). */
var Memotest = window.Memotest || {};

(function (M) {
  'use strict';

  var REGEX_NOMBRE = /^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑ ]+$/;
  // Deben coincidir con minlength y maxlength del campo en index.html.
  var MIN_NOMBRE = 3;
  var MAX_NOMBRE = 25;

  function validarNombre(valor) {
    if (valor.length < MIN_NOMBRE || valor.length > MAX_NOMBRE) {
      return 'El nombre debe contener entre ' + MIN_NOMBRE + ' y ' + MAX_NOMBRE + ' caracteres.';
    }
    if (!REGEX_NOMBRE.test(valor)) {
      return 'El nombre contiene caracteres especiales inválidos.';
    }
    return '';
  }

  M.validaciones = {
    inicializar: function (onFormularioValido) {
      var formulario = document.getElementById('form-jugador');
      var inputNombre = document.getElementById('nombre-jugador');
      var errorNombre = document.getElementById('error-nombre');
      var selectNivel = document.getElementById('nivel-dificultad');

      inputNombre.value = M.almacenamiento.obtenerUltimoJugador();

      formulario.addEventListener('submit', function (e) {
        var valor = inputNombre.value.trim();
        var error = validarNombre(valor);

        e.preventDefault();
        errorNombre.textContent = error;
        inputNombre.setAttribute('aria-invalid', error !== '' ? 'true' : 'false');
        if (error) {
          inputNombre.focus();
          return;
        }

        M.almacenamiento.guardarUltimoJugador(valor);
        onFormularioValido({ jugador: valor, nivel: selectNivel.value });
      });
    }
  };
})(Memotest);
