# 🏗️ El DOM avanzado en 17 ejemplos prácticos

Resumen **rápido y práctico** del módulo 07 (DOM avanzado). Es una sola página: en cada ejemplo se ve **el HTML, el CSS, el JavaScript y el resultado en vivo, uno al lado del otro**, igual que el ejemplo `callback-promesas-api-json-db` del módulo 05 y el resumen del módulo 06, pero **sin servidor ni instalación**.

## ▶ Cómo abrirlo

Abrí [`index.html`](index.html) con doble clic en Chrome (F12 muestra la consola). No necesita Docker, Node ni servidor.

## 🧭 Qué contiene

| # | Ejemplo | Ejemplos del módulo |
|---|---|---|
| 1 | Crear un elemento y agregarlo (`createElement`, `createTextNode`, `append`) | 01–02 |
| 2 | Insertar en un lugar exacto y mover (`prepend`, `before`, `after`) | 03–04 |
| 3 | Clonar nodos (`cloneNode`) | 05 |
| 4 | Reemplazar y eliminar (`replaceWith`, `remove`, `replaceChildren`) | 06–07 |
| 5 | Crear nodos o escribir con `innerHTML` (los oyentes se pierden) | 08 |
| 6 | Propiedades: `id`, `className`, `title`, `hidden`, `disabled` | 09 |
| 7 | `href`, `src` y `dataset` | 10 |
| 8 | `style` y estilo calculado (`getComputedStyle`) | 11–12 |
| 9 | Inserción adyacente: las cuatro posiciones | 14–18 |
| 10 | Navegar: padre, hijos y hermanos | 19–21 |
| 11 | `closest` | 22, 24 |
| 12 | Recorrer y eliminar sin romper la lista | 23 |
| 13 | Transición con una clase (y cuándo no se anima) | 25–27 |
| 14 | `element.animate()` y el control de la animación | 28–29 |
| 15 | `requestAnimationFrame` | 30 |
| 16 | `@keyframes` y `prefers-reduced-motion` | 31–32 |
| 17 | Todo junto: tarjetas que aparecen y se cierran | 33 |

Al final hay una **chuleta** con cuatro tablas (nodos, propiedades, navegación y animación) y los errores más comunes.

## 🧑‍🏫 Para explicarlo en clase

0. Cada ejemplo muestra sus bloques **en orden**: el HTML, el CSS (cuando el ejemplo lo usa), el JavaScript, el resultado en vivo y la consola.
1. Mostrá el ejemplo con **▶ Ejecutar** y pedí que adivinen la salida **antes** de pulsarlo.
2. En los ejemplos 11, 14 y 17 hay que **interactuar con el laboratorio** (clics y botones) después de ejecutar.
3. **🙈 Ocultar código** agranda el laboratorio; el título de cada ejemplo lo **oculta o muestra** entero (también hay botones para todos a la vez).
4. **↺ Reiniciar** devuelve el laboratorio a su estado inicial.

> ℹ️ **Cada laboratorio es una mini-página** (un `<iframe>`) que contiene solo el HTML de ese ejemplo. El código recibe esa mini-página con el nombre `document` y una consola con el nombre `console` (lo que escribe `console.log` sale en el panel negro **y** en la consola del navegador), de modo que se lee y se escribe como en un proyecto real.

## 📁 Archivos

- `index.html`: la página, la introducción y la chuleta final.
- `js/ejemplos.js`: los 17 ejemplos (HTML + CSS + código). **Lo que se muestra es la misma función que se ejecuta.**
- `js/app.js`: arma las tarjetas a partir de `ejemplos.js`.
- `css/estilos.css` y `css/laboratorio.css`: estilos de la página y base de los laboratorios.
