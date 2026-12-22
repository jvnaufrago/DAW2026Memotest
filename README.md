# Memotest DAW

Juego de memoria (Memotest) con temática de componentes tecnológicos. Está hecho solo con HTML5, CSS3 y JavaScript ES5: no usa servidor, frameworks ni librerías.

## Ver online

- **Jugar:** <https://jvnaufrago.github.io/DAW2026Memotest/>
- **Repositorio:** <https://github.com/jvnaufrago/DAW2026Memotest>

## Cómo abrirlo

Abrir `index.html` con doble clic. Funciona en cualquier navegador actual (Chrome, Edge, Firefox).

## Páginas

- **Juego** (`index.html`): formulario de inicio, tablero, estadísticas de la partida, resumen final y ranking (en un modal que se abre con el botón «Ver Ranking» o desde el menú).
- **Contacto** (`contacto.html`): formulario validado que abre el programa de correo con el mensaje listo para enviar.

## Estructura

| Archivo | Contenido |
|---|---|
| `index.html` | Tablero de juego y modales de victoria, ranking y confirmación |
| `contacto.html` | Formulario de contacto |
| `css/variables.css` | Variables de color (modo claro y oscuro), tipografía y estilos base |
| `css/estilos.css` | Encabezado, formulario, HUD, modal y ranking |
| `css/cartas.css` | Tablero con Flexbox, giro 3D de las cartas y media queries |
| `js/datos.js` | Catálogo de cartas y configuración de niveles |
| `js/almacenamiento.js` | Ranking y último jugador en `localStorage` |
| `js/validaciones.js` | Validación del nombre del jugador |
| `js/ui.js` | Construcción y actualización del DOM |
| `js/tema.js` | Modo claro / oscuro |
| `js/sonidos.js` | Efectos de sonido y botón para silenciar |
| `js/juego.js` | Motor del juego |
| `js/ranking.js` | Modal de ranking: filtro, orden y borrado del historial |
| `js/contacto.js` | Validación y envío del formulario de contacto |
| `img/` | Ilustraciones SVG de las cartas y del dorso |
| `sonidos/` | Efectos de sonido en WAV |

Cada archivo JS agrega su parte al objeto global `Memotest` dentro de una función autoejecutable (IIFE), que es la forma de modularizar en ES5. Los scripts se cargan en orden al final del `<body>`.

## Cómo funciona

- **Mezcla:** las cartas se duplican y se mezclan con el algoritmo de Fisher-Yates.
- **Turnos:** mientras se evalúa un par erróneo, el tablero se bloquea para que no pueda girarse una tercera carta.
- **Estadísticas:** movimientos, errores (pares que no coinciden), parejas encontradas, tiempo y puntaje.
- **Cronómetro:** arranca con la primera carta y mide contra el reloj del navegador, porque contar ticks de `setInterval` acumula atraso.
- **Puntaje:** `1000 × multiplicador − penalización × errores − 2 × segundos`, con un mínimo de 100. Solo restan los pares que no coinciden: encontrar una pareja no descuenta.

  | Nivel | Multiplicador | Penalización por error |
  |---|---|---|
  | Fácil | 1 | 10 |
  | Medio | 1.5 | 25 |
  | Difícil | 2 | 50 |
- **Sonidos:** hay cuatro efectos: al dar vuelta una carta, al encontrar un par, al errar y al ganar. Se sintetizaron para este proyecto, así que no tienen derechos de terceros. El botón «Sonido» los silencia y la preferencia queda guardada en `localStorage`.
- **Modo claro / oscuro:** todos los colores están en variables CSS; el modo oscuro solo las redefine bajo `:root[data-tema="oscuro"]`. El botón del encabezado cambia el tema y la preferencia se guarda en `localStorage`. Sin preferencia guardada, se usa la del sistema operativo.
- **Ranking:** se abre en un modal y se guarda en el `localStorage` del navegador, así que cada navegador tiene el suyo. Se puede filtrar por nivel y ordenar por puntaje, fecha, duración o nivel. «Borrar historial» pregunta antes con un cartel propio (no con `confirm()` del navegador).
- **Seguridad:** el texto se inserta con `textContent`, nunca como HTML. El nombre solo acepta letras, números y espacios.

## Casos de prueba

1. **Nombre inválido:** enviar el formulario vacío, con 2 caracteres o con símbolos. Aparece el error junto al campo, sin `alert()`, y no empieza la partida.
2. **Clics rápidos:** elegir 3 cartas seguidas (las dos primeras distintas). La tercera no gira.
3. **Doble clic en una carta:** no suma movimientos ni cuenta como pareja.
4. **Persistencia:** terminar una partida, cerrar el navegador, volver a abrirlo y verificar que siga en el ranking.
5. **Contacto:** enviar el formulario vacío, con un correo sin `@` o con un mensaje de menos de 10 caracteres. Aparece el error junto a cada campo. Con los datos correctos, se abre el programa de correo.
6. **Responsive:** el tablero usa Flexbox (sin Grid). Fácil se ve en 4 x 4, medio en 5 x 4 y difícil en 6 x 6; hasta 480px medio pasa a 4 x 5 y difícil oculta los nombres para que entren las 6 columnas. No hay desborde horizontal.

## Autor

Gaston Pisana

Universidad Abierta Interamericana (UAI) - Desarrollo de Aplicaciones Web
