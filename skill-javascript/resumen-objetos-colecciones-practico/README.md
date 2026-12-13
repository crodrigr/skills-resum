# 🧰 Objetos y colecciones en 19 ejemplos prácticos

Resumen **rápido y práctico** del módulo 03 (objetos, spread y colecciones). Es una sola página: en cada ejemplo se ve **el HTML, el CSS, el JavaScript y el resultado en vivo, uno al lado del otro**, **sin servidor ni instalación**.

## ▶ Cómo abrirlo

Abrí [`index.html`](index.html) con doble clic en Chrome (F12 muestra la consola). No necesita Docker, Node ni servidor.

## 🧭 Qué contiene

| # | Ejemplo | Ejemplos del módulo |
|---|---|---|
| 1 | Objetos: declarar y cambiar propiedades | 01–02 |
| 2 | Métodos y `this` | 03, 05 |
| 3 | Acceso con punto, corchetes y `?.` | 04 |
| 4 | `this` perdido | 06 |
| 5 | Referencias y `const` | 07 |
| 6 | `JSON.stringify` | 08 |
| 7 | `JSON.parse` | 09–10 |
| 8 | Desestructuración | 11 |
| 9 | *Spread* y `Object.assign` | 12–13 |
| 10 | Copia superficial y profunda | 14 |
| 11 | Cuatro colecciones: ¿cuál elegir? | 15 |
| 12 | Arreglos: leer y recorrer | 16 |
| 13 | `push`, `splice`, `slice` | 17–18 |
| 14 | Buscar: `includes`, `find`, `filter` | 19–20 |
| 15 | Ordenar con `sort` | 21 |
| 16 | `Set` | 22 |
| 17 | `Map` | 23 |
| 18 | `FormData` | 24 |
| 19 | Todo junto: el inventario | 25 |

Al final hay una **chuleta** con cuatro tablas (objetos y copias, colecciones, métodos de arreglo y errores comunes) y los errores más comunes.

## 🧑‍🏫 Para explicarlo en clase

0. Cada ejemplo muestra sus bloques **en orden**: el HTML, el CSS (cuando el ejemplo lo usa), el JavaScript, el resultado en vivo y la consola.
1. Mostrá el ejemplo con **▶ Ejecutar** y pedí que adivinen la salida **antes** de pulsarlo.
2. En los ejemplos con botones, listas o cuadros de texto hay que **interactuar con el laboratorio** después de ejecutar.
3. **🙈 Ocultar código** agranda el laboratorio; el título de cada ejemplo lo **oculta o muestra** entero (también hay botones para todos a la vez).
4. Los ejemplos 3, 5 y 7 terminan con un **error a propósito** (se ve en rojo).
5. **↺ Reiniciar** devuelve el laboratorio a su estado inicial.

> ℹ️ **Cada laboratorio es una mini-página** (un `<iframe>`) que contiene solo el HTML de ese ejemplo. El código recibe esa mini-página con el nombre `document` y una consola con el nombre `console` (lo que escribe `console.log` sale en el panel negro **y** en la consola del navegador), de modo que se lee y se escribe como en un proyecto real.

## 📁 Archivos

- `index.html`: la página, la introducción y la chuleta final.
- `js/ejemplos.js`: los 19 ejemplos (HTML + CSS + código). **Lo que se muestra es la misma función que se ejecuta.**
- `js/app.js`: arma las tarjetas a partir de `ejemplos.js`.
- `css/estilos.css` y `css/laboratorio.css`: estilos de la página y base de los laboratorios.
