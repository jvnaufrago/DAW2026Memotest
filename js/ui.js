/* Construcción y actualización del DOM. Todo el texto se inserta con textContent. */
var Memotest = window.Memotest || {};

(function (M) {
  'use strict';

  function porId(id) {
    return document.getElementById(id);
  }

  function dosDigitos(numero) {
    return (numero < 10 ? '0' : '') + numero;
  }

  function crearElemento(etiqueta, clase) {
    var elemento = document.createElement(etiqueta);
    if (clase) elemento.className = clase;
    return elemento;
  }

  function crearImagen(src) {
    var img = crearElemento('img');
    img.src = src;
    img.alt = ''; // El nombre accesible lo da el aria-label del botón.
    img.draggable = false;
    return img;
  }

  function etiquetar(boton, texto) {
    boton.setAttribute('aria-label', 'Carta ' + (Number(boton.getAttribute('data-indice')) + 1) + ': ' + texto);
  }

  function crearCarta(carta, indice, onCartaClick) {
    var boton = crearElemento('button', 'carta');
    var interior = crearElemento('span', 'carta-inner');
    var dorso = crearElemento('span', 'carta-dorso');
    var frente = crearElemento('span', 'carta-frente');
    var nombre = crearElemento('span', 'carta-nombre');

    boton.type = 'button';
    boton.setAttribute('data-indice', String(indice));
    nombre.textContent = carta.nombre;

    dorso.appendChild(crearImagen('img/reverso.svg'));
    frente.appendChild(crearImagen(carta.imagen));
    frente.appendChild(nombre);
    interior.appendChild(dorso);
    interior.appendChild(frente);
    boton.appendChild(interior);

    boton.addEventListener('click', function () {
      onCartaClick(boton, carta);
    });
    etiquetar(boton, 'oculta');
    return boton;
  }

  function formatearTiempo(segundosTotales) {
    return dosDigitos(Math.floor(segundosTotales / 60)) + ':' + dosDigitos(segundosTotales % 60);
  }

  M.ui = {
    porId: porId,
    crearElemento: crearElemento,
    formatearTiempo: formatearTiempo,

    formatearFecha: function (iso) {
      var f = new Date(iso);
      if (isNaN(f.getTime())) return '--';
      return dosDigitos(f.getDate()) + '/' + dosDigitos(f.getMonth() + 1) + '/' + f.getFullYear() +
        ' ' + dosDigitos(f.getHours()) + ':' + dosDigitos(f.getMinutes());
    },

    renderizarTablero: function (cartas, contenedor, onCartaClick) {
      var fragmento = document.createDocumentFragment();
      var i;
      for (i = 0; i < cartas.length; i++) {
        fragmento.appendChild(crearCarta(cartas[i], i, onCartaClick));
      }
      contenedor.innerHTML = '';
      contenedor.appendChild(fragmento);
    },

    voltearCarta: function (boton, carta) {
      boton.classList.add('volteada');
      etiquetar(boton, carta.nombre);
    },

    ocultarCarta: function (boton) {
      boton.classList.remove('volteada');
      boton.classList.remove('error');
      etiquetar(boton, 'oculta');
    },

    marcarEncontrada: function (boton, carta) {
      boton.classList.add('encontrada');
      etiquetar(boton, carta.nombre + ', pareja encontrada');
    },

    marcarError: function (boton) {
      boton.classList.add('error');
    },

    actualizarHUD: function (datos) {
      var valores = {
        'hud-jugador': datos.jugador,
        'hud-nivel': datos.nivel,
        'hud-movimientos': String(datos.movimientos),
        'hud-errores': String(datos.errores),
        'hud-pares': datos.paresEncontrados + ' / ' + datos.totalPares,
        'hud-tiempo': formatearTiempo(datos.segundos),
        'hud-puntaje': String(datos.puntaje)
      };
      var id, elemento;
      for (id in valores) {
        if (valores.hasOwnProperty(id)) {
          elemento = porId(id);
          // Solo se toca el DOM si cambió, para no repetir anuncios en lectores de pantalla.
          if (elemento.textContent !== valores[id]) elemento.textContent = valores[id];
        }
      }
    },

    /* Lista de [concepto, valor] del cálculo del puntaje. */
    mostrarDetalle: function (lista, filas) {
      var i, item, concepto, valor;
      lista.innerHTML = '';
      for (i = 0; i < filas.length; i++) {
        item = crearElemento('li');
        concepto = crearElemento('span');
        valor = crearElemento('span');
        concepto.textContent = filas[i][0];
        valor.textContent = filas[i][1];
        item.appendChild(concepto);
        item.appendChild(valor);
        lista.appendChild(item);
      }
    },

    mostrarIntermedio: function (datos) {
      porId('titulo-nivel').textContent = '¡Nivel ' + datos.nivelSuperado + ' superado!';
      porId('nivel-puntaje').textContent = String(datos.puntajeNivel);
      porId('nivel-acumulado').textContent = String(datos.acumulado);
      porId('nivel-siguiente').textContent = datos.siguiente;
      porId('nivel-cuenta').textContent = String(datos.segundos);
      porId('modal-nivel').showModal();
    },

    actualizarCuentaRegresiva: function (segundos) {
      porId('nivel-cuenta').textContent = String(Math.max(0, segundos));
    },

    mostrarVictoria: function (datos) {
      porId('titulo-victoria').textContent = datos.titulo;
      porId('texto-victoria').textContent = datos.texto;
      porId('titulo-detalle').textContent = datos.tituloDetalle;
      porId('resumen-jugador').textContent = datos.jugador;
      porId('resumen-nivel').textContent = datos.nivel;
      porId('resumen-tiempo').textContent = formatearTiempo(datos.segundos);
      porId('resumen-movimientos').textContent = String(datos.movimientos);
      porId('resumen-errores').textContent = String(datos.errores);
      porId('resumen-puntaje').textContent = String(datos.puntaje);
      this.mostrarDetalle(porId('detalle-puntaje'), datos.detalle);
      porId('error-guardado').textContent = datos.errorGuardado;
      porId('modal-victoria').showModal();
    }
  };
})(Memotest);
