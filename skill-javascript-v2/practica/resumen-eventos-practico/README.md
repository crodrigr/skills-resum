# ⚡ Los eventos en 16 ejemplos prácticos

Resumen **rápido y práctico** del módulo 08 (Eventos). Es una sola página: en cada ejemplo se ve **el HTML, el CSS, el JavaScript y el resultado en vivo, uno al lado del otro**, igual que el ejemplo `callback-promesas-api-json-db` del módulo 05 y los resúmenes de los módulos 06 y 07, pero **sin servidor ni instalación**.

## ▶ Cómo abrirlo

Abrí [`index.html`](index.html) con doble clic en Chrome (F12 muestra la consola). No necesita Docker, Node ni servidor.

## 🧭 Qué contiene

| # | Ejemplo | Ejemplos del módulo |
|---|---|---|
| 1 | Qué es un evento: `onclick` escrito en el HTML | 01–03 |
| 2 | Pasar parámetros, `this` y `event` al manejador | 06–07 |
| 3 | La propiedad `onclick` frente a `addEventListener` | 04–05, 08, 11 |
| 4 | `once` y `removeEventListener` | 09–10 |
| 5 | Eventos del ratón: clic, doble clic, coordenadas y botones | 13, 16 |
| 6 | El objeto del evento: `target` y `currentTarget` | 14–15 |
| 7 | Eventos del teclado: `keydown`, `key` y `code` | 17 |
| 8 | Eventos de formulario: `input`, `change` y `submit` | 18 |
| 9 | `preventDefault` y eventos cancelables | 19–21 |
| 10 | Eventos del navegador: carga, `scroll`, `resize`, conexión y visibilidad | 22–24 |
| 11 | Eventos personalizados: `CustomEvent` y `detail` | 26–28 |
| 12 | Un emisor propio con `EventTarget` y eventos cancelables | 29, 35 |
| 13 | Propagación: captura, objetivo y burbujeo | 30–32 |
| 14 | Detener la propagación: `stopPropagation` | 33 |
| 15 | Delegación de eventos | 34 |
| 16 | Todo junto: un panel de pedidos con eventos | 36 |

Al final hay una **chuleta** con cinco tablas (cómo registrar, qué trae el evento, qué evento usar, cómo viaja y errores comunes).

## 🧑‍🏫 Para explicarlo en clase

0. Cada ejemplo muestra sus bloques **en orden**: el HTML, el CSS (cuando el ejemplo lo usa), el JavaScript, el resultado en vivo y la consola.
1. Mostrá el ejemplo con **▶ Ejecutar** y pedí que adivinen la salida **antes** de pulsarlo.
2. Los eventos los provoca una persona; el código de cada ejemplo **también los provoca** (`click()`, `dispatchEvent`, `requestSubmit`) para tener salida enseguida. Después de ejecutar, **interactuá con el laboratorio** y se ven los mismos mensajes.
3. **🙈 Ocultar código** agranda el laboratorio; el título de cada ejemplo lo **oculta o muestra** entero (también hay botones para todos a la vez).
4. **↺ Reiniciar** crea el laboratorio de nuevo, y se puede **ejecutar tantas veces** como se quiera.

> ℹ️ **Cada laboratorio es una mini-página** (un `<iframe>`) con solo el HTML de ese ejemplo, y el código se ejecuta como un **`<script>` real** al final de su `<body>`: `document`, `window` y las funciones globales (necesarias para `onclick="saludar()"`) son los de esa mini-página. Solo `console` se reemplaza, para que lo que escribe `console.log` salga también en el panel negro de la página.

## 📁 Archivos

- `index.html`: la página, la introducción y la chuleta final.
- `js/ejemplos.js`: los 16 ejemplos (HTML + CSS + código). **Lo que se muestra es la misma función que se ejecuta.**
- `js/app.js`: arma las tarjetas a partir de `ejemplos.js`.
- `css/estilos.css` y `css/laboratorio.css`: estilos de la página y base de los laboratorios.
