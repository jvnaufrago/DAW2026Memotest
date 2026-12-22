/* Catálogo de cartas y configuración de niveles. */
var Memotest = window.Memotest || {};

(function (M) {
  'use strict';

  var CARTAS = [
    { id: 1, categoria: 'hardware', nombre: 'Microprocesador', imagen: 'img/cartas/cpu.svg', descripcion: 'Unidad central de procesamiento' },
    { id: 2, categoria: 'hardware', nombre: 'Memoria RAM', imagen: 'img/cartas/ram.svg', descripcion: 'Memoria principal de acceso aleatorio' },
    { id: 3, categoria: 'hardware', nombre: 'Placa de Video', imagen: 'img/cartas/gpu.svg', descripcion: 'Unidad de procesamiento gráfico' },
    { id: 4, categoria: 'almacenamiento', nombre: 'Disco Sólido', imagen: 'img/cartas/ssd.svg', descripcion: 'Unidad de almacenamiento de estado sólido' },
    { id: 5, categoria: 'hardware', nombre: 'Placa Madre', imagen: 'img/cartas/motherboard.svg', descripcion: 'Plataforma de interconexión de componentes' },
    { id: 6, categoria: 'energia', nombre: 'Fuente de Poder', imagen: 'img/cartas/fuente.svg', descripcion: 'Unidad de transformación eléctrica' },
    { id: 7, categoria: 'redes', nombre: 'Router WiFi', imagen: 'img/cartas/router.svg', descripcion: 'Dispositivo de enrutamiento de paquetes' },
    { id: 8, categoria: 'redes', nombre: 'Switch', imagen: 'img/cartas/switch.svg', descripcion: 'Conmutador de red local por cable' },
    { id: 9, categoria: 'perifericos', nombre: 'Teclado Mecánico', imagen: 'img/cartas/teclado.svg', descripcion: 'Periférico de entrada de alta precisión' },
    { id: 10, categoria: 'perifericos', nombre: 'Mouse Óptico', imagen: 'img/cartas/mouse.svg', descripcion: 'Dispositivo de señalización y control' },
    { id: 11, categoria: 'pantallas', nombre: 'Monitor Gamer', imagen: 'img/cartas/monitor.svg', descripcion: 'Pantalla de alta tasa de refresco' },
    { id: 12, categoria: 'refrigeracion', nombre: 'Water Cooler', imagen: 'img/cartas/cooler.svg', descripcion: 'Sistema de enfriamiento líquido' }
  ];

  var NIVELES = {
    facil: { nombre: 'Fácil', pares: 6, multiplicador: 1.0 },
    medio: { nombre: 'Medio', pares: 8, multiplicador: 1.5 },
    dificil: { nombre: 'Difícil', pares: 12, multiplicador: 2.0 }
  };

  M.datos = {
    esNivelValido: function (nivel) {
      return NIVELES.hasOwnProperty(nivel);
    },
    obtenerNivel: function (nivel) {
      return NIVELES[nivel];
    },
    /* Devuelve las primeras N cartas según el nivel. */
    obtenerCartas: function (nivel) {
      return CARTAS.slice(0, NIVELES[nivel].pares);
    }
  };
})(Memotest);
