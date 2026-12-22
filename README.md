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
| `js/almacenamiento.js` | Ranking, último jugador, tema y sonido en `localStorage` |
| `js/validaciones.js` | Validación del nombre del jugador |
| `js/ui.js` | Construcción y actualización del DOM |
| `js/tema.js` | Modo claro / oscuro |
| `js/sonidos.js` | Efectos de sonido y botón para silenciar |
| `js/juego.js` | Motor del juego |
| `js/ranking.js` | Modal de ranking: filtro, orden y borrado del historial |
| `js/contacto.js` | Validación y envío del formulario de contacto |
| `img/` | Ilustraciones SVG de las cartas y del dorso |
| `sonidos/` | Efectos de sonido en WAV |

Cada archivo JS agrega su parte al objeto global `Memotest` dentro de una función autoejecutable (IIFE), que es la forma de modularizar en ES5. Los scripts se cargan en orden al final del `<body>`, salvo `almacenamiento.js` y `tema.js`, que van en el `<head>` para aplicar el tema antes de dibujar la página.

## Niveles

| Nivel | Tablero | Cartas | Pares |
|---|---|---|---|
| Fácil | 4 x 4 | 16 | 8 |
| Medio | 5 x 4 | 20 | 10 |
| Difícil | 6 x 6 | 36 | 18 |
| Progresivo | Fácil, medio y difícil seguidos | 72 | 36 |

Hay 18 ilustraciones distintas, una por cada par del nivel difícil.

## Requisitos

| Requisito | Dónde está |
|---|---|
| Niveles de 16, 20 y 36 cartas | `NIVELES` en `js/datos.js` |
| Cartel final con jugador, nivel, tiempo, movimientos, errores y puntaje | Modal de victoria en `index.html` y `mostrarVictoria` en `js/ui.js` |
| Nombre de 3 caracteres como mínimo | `minlength="3"` en `index.html` y `MIN_NOMBRE` en `js/validaciones.js` |
| Tablero con Flexbox, sin Grid | `css/cartas.css` |
| Penalización por error según el nivel | `registrarError` en `js/juego.js` |
| Sonidos y botón para silenciar | `js/sonidos.js` y `sonidos/` |
| Modo oscuro / claro con preferencia guardada | `css/variables.css` y `js/tema.js` |
| Ranking en modal, 4 órdenes y borrado con confirmación propia | `js/ranking.js` y `js/almacenamiento.js` |
| Puntaje avanzado (rachas, errores seguidos, velocidad, intentos) | `js/juego.js`, explicado en «Sistema de puntaje» |
| Modo progresivo | `comenzarNuevoJuego` y `mostrarIntermedio` en `js/juego.js` |

## Cómo funciona

- **Mezcla:** las cartas se duplican y se mezclan con el algoritmo de Fisher-Yates.
- **Turnos:** mientras se evalúa un par erróneo, el tablero se bloquea para que no pueda girarse una tercera carta.
- **Estadísticas:** movimientos, errores (pares que no coinciden), parejas encontradas, tiempo y puntaje.
- **Cronómetro:** arranca con la primera carta y mide contra el reloj del navegador, porque contar ticks de `setInterval` acumula atraso.
- **Puntaje:** ver la sección «Sistema de puntaje».
- **Modo progresivo:** se elige en «Dificultad». El jugador arranca en fácil y, al ganar, aparece un mensaje con el puntaje del nivel y el acumulado; a los 4 segundos (o con «Continuar ahora») empieza el nivel siguiente sin recargar la página. El panel muestra el nivel actual (por ejemplo «Medio (2/3)») y el puntaje acumulado. Al terminar difícil se muestra el resultado general: tiempo, movimientos, errores y puntaje sumados, y el puntaje de cada nivel. Cada nivel también se guarda en el ranking.
- **Sonidos:** hay cuatro efectos: al dar vuelta una carta, al encontrar un par, al errar y al ganar. Se sintetizaron para este proyecto, así que no tienen derechos de terceros. El botón «Sonido» los silencia y la preferencia queda guardada en `localStorage`.
- **Modo claro / oscuro:** todos los colores están en variables CSS; el modo oscuro solo las redefine bajo `:root[data-tema="oscuro"]`. El botón del encabezado cambia el tema y la preferencia se guarda en `localStorage`. Sin preferencia guardada, se usa la del sistema operativo.
- **Ranking:** se abre en un modal y se guarda en el `localStorage` del navegador, así que cada navegador tiene el suyo. Se puede filtrar por nivel y ordenar por puntaje, fecha, duración o nivel. «Borrar historial» pregunta antes con un cartel propio (no con `confirm()` del navegador).
- **Seguridad:** el texto se inserta con `textContent`, nunca como HTML. El nombre solo acepta letras, números y espacios.

## Sistema de puntaje

El puntaje arranca en 0 y se calcula así:

```
puntaje = parejas + bonus por rachas − penalización por errores
          + bonus por velocidad + bonus por pocos intentos      (mínimo 0)
```

| Concepto | Cuándo se aplica | Cálculo |
|---|---|---|
| Parejas | En cada acierto | `100 × multiplicador del nivel` |
| Bonus por racha | En cada acierto seguido | `25 × (racha − 1)`: el 2.º acierto seguido suma 25, el 3.º 50, el 4.º 75… |
| Penalización por error | En cada par que no coincide | `penalización del nivel × errores seguidos`: en fácil, el 1.er error resta 10, el 2.º seguido 20, el 3.º 30… Un acierto reinicia la cuenta. |
| Bonus por velocidad | Al terminar | `5 × segundos por debajo del tiempo objetivo` (0 si se pasa) |
| Bonus por pocos intentos | Al terminar | `20 × movimientos por debajo de 2 × pares` (0 si se pasa) |

| Nivel | Multiplicador | Penalización | Tiempo objetivo |
|---|---|---|---|
| Fácil | 1 | 10 | 60 s |
| Medio | 1.5 | 25 | 90 s |
| Difícil | 2 | 50 | 180 s |

Acertar nunca resta puntos. Los valores de cada nivel están en `NIVELES` (`js/datos.js`) y las constantes del cálculo al principio de `js/juego.js`. El cartel final muestra el detalle en «Cómo se calculó el puntaje».

**Ejemplo (fácil):** acierto, acierto, error, error, acierto, error y luego 5 aciertos seguidos, en 3 segundos y 11 movimientos:

- Parejas: 8 × 100 = 800
- Rachas: 25 (2.º acierto) + 0 + 25 + 50 + 75 + 100 (los 5 finales) = 275
- Errores: 10 + 20 (seguidos) + 10 = 40
- Velocidad: (60 − 3) × 5 = 285
- Intentos: (16 − 11) × 20 = 100
- **Total: 800 + 275 − 40 + 285 + 100 = 1420**

## Casos de prueba

1. **Nombre inválido:** enviar el formulario vacío, con 2 caracteres o con símbolos. Aparece el error junto al campo, sin `alert()`, y no empieza la partida.
2. **Clics rápidos:** elegir 3 cartas seguidas (las dos primeras distintas). La tercera no gira.
3. **Doble clic en una carta:** no suma movimientos ni cuenta como pareja.
4. **Persistencia:** terminar una partida, cerrar el navegador, volver a abrirlo y verificar que siga en el ranking.
5. **Contacto:** enviar el formulario vacío, con un correo sin `@` o con un mensaje de menos de 10 caracteres. Aparece el error junto a cada campo. Con los datos correctos, se abre el programa de correo.
6. **Responsive:** el tablero usa Flexbox (sin Grid). Fácil se ve en 4 x 4, medio en 5 x 4 y difícil en 6 x 6; hasta 480px medio pasa a 4 x 5 y difícil oculta los nombres para que entren las 6 columnas. No hay desborde horizontal.
7. **Penalización:** encontrar una pareja nunca baja el puntaje. Un error resta 10 en fácil, 25 en medio y 50 en difícil, y dos errores seguidos restan el doble en el segundo.
8. **Sonidos:** cada acción tiene su sonido. Con «Sonido: apagado» no suena nada, y la preferencia sigue después de recargar.
9. **Modo oscuro:** cambiar el tema, pasar a la página de contacto y recargar. El tema elegido se mantiene.
10. **Ranking:** abrir el modal, probar los 4 órdenes y el filtro por nivel. «Borrar historial» muestra el cartel de confirmación; «Cancelar» no borra nada.
11. **Modo progresivo:** al ganar fácil aparece el mensaje entre niveles y a los 4 segundos empieza medio sin recargar. Al terminar difícil, el puntaje general es la suma de los tres niveles.

## Autor

Gaston Pisana

Universidad Abierta Interamericana (UAI) - Desarrollo de Aplicaciones Web
