/* Formulario de contacto: valida los campos y abre el programa de correo con el mensaje. */
(function () {
  'use strict';

  // Dirección que recibe los mensajes del formulario.
  var DESTINATARIO = 'gpisana@sanjoserosario.com.ar';

  var REGEX_NOMBRE = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ ]+$/;
  var REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  var formulario = document.getElementById('form-contacto');
  var estado = document.getElementById('contacto-estado');

  var campos = [
    {
      input: document.getElementById('contacto-nombre'),
      error: document.getElementById('error-contacto-nombre'),
      validar: function (valor) {
        if (valor.length < 2 || valor.length > 50) return 'El nombre debe contener entre 2 y 50 caracteres.';
        if (!REGEX_NOMBRE.test(valor)) return 'El nombre solo puede contener letras y espacios.';
        return '';
      }
    },
    {
      input: document.getElementById('contacto-email'),
      error: document.getElementById('error-contacto-email'),
      validar: function (valor) {
        if (valor === '') return 'Ingresá tu correo electrónico.';
        if (valor.length > 100 || !REGEX_EMAIL.test(valor)) return 'Ingresá un correo electrónico válido (ej: nombre@correo.com).';
        return '';
      }
    },
    {
      input: document.getElementById('contacto-mensaje'),
      error: document.getElementById('error-contacto-mensaje'),
      validar: function (valor) {
        if (valor.length < 10 || valor.length > 500) return 'El mensaje debe contener entre 10 y 500 caracteres.';
        return '';
      }
    }
  ];

  function validarCampo(campo) {
    var mensaje = campo.validar(campo.input.value.trim());
    campo.error.textContent = mensaje;
    campo.input.setAttribute('aria-invalid', mensaje !== '' ? 'true' : 'false');
    return mensaje === '';
  }

  function abrirCorreo(nombre, email, mensaje) {
    var asunto = 'Contacto desde Memotest DAW - ' + nombre;
    var cuerpo = 'Nombre: ' + nombre + '\nCorreo: ' + email + '\n\nMensaje:\n' + mensaje;
    window.location.href = 'mailto:' + DESTINATARIO +
      '?subject=' + encodeURIComponent(asunto) +
      '&body=' + encodeURIComponent(cuerpo);
  }

  formulario.addEventListener('submit', function (e) {
    var primerInvalido = null;
    var i;

    e.preventDefault();
    estado.textContent = '';

    for (i = 0; i < campos.length; i++) {
      if (!validarCampo(campos[i]) && primerInvalido === null) {
        primerInvalido = campos[i].input;
      }
    }
    if (primerInvalido) {
      primerInvalido.focus();
      return;
    }

    abrirCorreo(campos[0].input.value.trim(), campos[1].input.value.trim(), campos[2].input.value.trim());
    estado.textContent = 'Se abrió tu programa de correo con el mensaje listo para enviar.';
    formulario.reset();
  });

  // Una vez marcado un error, se vuelve a validar el campo al salir de él.
  for (var j = 0; j < campos.length; j++) {
    (function (campo) {
      campo.input.addEventListener('blur', function () {
        if (campo.input.getAttribute('aria-invalid') === 'true') validarCampo(campo);
      });
    })(campos[j]);
  }
})();
