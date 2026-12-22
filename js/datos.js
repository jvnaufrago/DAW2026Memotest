/* Catálogo de cartas y configuración de niveles. */
var Memotest = window.Memotest || {};

(function (M) {
  'use strict';

  var CARTAS = [
    { id: 1, categoria: 'hardware', nombre: 'Procesador', imagen: 'img/cartas/cpu.svg', descripcion: 'Unidad central de procesamiento' },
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
    { id: 12, categoria: 'refrigeracion', nombre: 'Water Cooler', imagen: 'img/cartas/cooler.svg', descripcion: 'Sistema de enfriamiento líquido' },
    { id: 13, categoria: 'perifericos', nombre: 'Auriculares', imagen: 'img/cartas/auriculares.svg', descripcion: 'Dispositivo de salida de audio' },
    { id: 14, categoria: 'perifericos', nombre: 'Webcam', imagen: 'img/cartas/webcam.svg', descripcion: 'Cámara para videollamadas' },
    { id: 15, categoria: 'perifericos', nombre: 'Impresora', imagen: 'img/cartas/impresora.svg', descripcion: 'Dispositivo de salida en papel' },
    { id: 16, categoria: 'equipos', nombre: 'Notebook', imagen: 'img/cartas/notebook.svg', descripcion: 'Computadora portátil' },
    { id: 17, categoria: 'almacenamiento', nombre: 'Pendrive', imagen: 'img/cartas/pendrive.svg', descripcion: 'Memoria USB extraíble' },
    { id: 18, categoria: 'perifericos', nombre: 'Parlantes', imagen: 'img/cartas/parlantes.svg', descripcion: 'Dispositivo de salida de sonido' }
  ];

  var NIVELES = {
    // multiplicador: multiplica los puntos de cada pareja encontrada.
    // penalizacion: puntos que resta un error; crece con los errores seguidos.
    // tiempoObjetivo: segundos por debajo de los cuales hay bonus de velocidad.
    facil: { nombre: 'Fácil', pares: 8, multiplicador: 1.0, penalizacion: 10, tiempoObjetivo: 60 },     // 4 x 4
    medio: { nombre: 'Medio', pares: 10, multiplicador: 1.5, penalizacion: 25, tiempoObjetivo: 90 },    // 5 x 4
    dificil: { nombre: 'Difícil', pares: 18, multiplicador: 2.0, penalizacion: 50, tiempoObjetivo: 180 } // 6 x 6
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
