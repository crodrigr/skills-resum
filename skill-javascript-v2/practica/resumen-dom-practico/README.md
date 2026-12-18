# 🌳 El DOM en 15 ejemplos prácticos

Resumen **rápido y práctico** del módulo 06 (Fundamentos del DOM). Es una sola página: en cada ejemplo se ve **el código y el resultado en vivo, uno al lado del otro**, igual que el ejemplo `callback-promesas-api-json-db` del módulo 05, pero **sin servidor ni instalación**.

## ▶ Cómo abrirlo

Abrí [`index.html`](index.html) con doble clic en Chrome (F12 muestra la consola). No necesita Docker, Node ni servidor.

## 🧭 Qué contiene

| # | Ejemplo | Ejemplos del módulo |
|---|---|---|
| 1 | El DOM es un árbol | 01 |
| 2 | El script va al final del body | 02 |
| 3 | `getElementById` | 03 |
| 4 | `getElementsByClassName` y `getElementsByTagName` | 04–05 |
| 5 | `querySelector` y `querySelectorAll` (imprime todo lo que selecciona) | 06–07 |
| 6 | Colección viva y colección estática | 08 |
| 7 | Recorrer colecciones | 09–10 |
| 8 | **Modificar un elemento seleccionado** (por id, clase, atributo y posición) | 06 |
| 9 | **Modificar varios elementos seleccionados** (bucle, filtros, condición y coma) | 07 |
| 10 | Atributos: leer, cambiar, quitar y alternar | 11–14 |
| 11 | `classList` | 15–21 |
| 12 | `textContent`, `innerText`, `outerText` | 22–23 |
| 13 | `innerHTML` y `outerHTML` | 24–25 |
| 14 | El riesgo de `innerHTML` y cómo evitarlo (`textContent`, `setHTML`) | 26–27 |
| 15 | Todo junto: un menú con vida | 28 |

Al final hay una **chuleta** con tres tablas: qué método de búsqueda usar, cómo cambiar cada cosa y los errores más comunes.

## 🧑‍🏫 Para explicarlo en clase

0. Cada ejemplo muestra sus bloques **en orden**: el HTML, el CSS (solo en los ejemplos 5, 8, 9, 11, 14 y 15, que lo necesitan para verse completos), el JavaScript, el resultado en vivo y la consola.
1. Mostrá el ejemplo con **▶ Ejecutar** y pedí que adivinen la salida **antes** de pulsarlo.
2. **🙈 Ocultar código** agranda el laboratorio; el título de cada ejemplo lo **oculta o muestra** entero (también hay botones para todos a la vez).
3. **↺ Reiniciar** devuelve el laboratorio a su estado inicial.
4. Cada ejemplo tiene una analogía y una lista de «qué observar».

## 📁 Archivos

- `index.html`: la página, la introducción y la chuleta final.
- `js/ejemplos.js`: los 15 ejemplos (HTML del laboratorio + código). **Lo que se muestra es la misma función que se ejecuta**: si lo editás, la página lo refleja.
- `js/app.js`: arma las tarjetas a partir de `ejemplos.js`.
- `css/estilos.css`: estilos.

> ℹ️ **Cada laboratorio es una mini-página** (un `<iframe>`) que contiene solo el HTML de ese ejemplo. El código recibe esa mini-página con el nombre `document` y una consola con el nombre `console` (lo que escribe `console.log` sale en el panel negro **y** en la consola del navegador), de modo que se lee y se escribe exactamente como en un proyecto real: `document.getElementsByTagName('li')` trae los `<li>` de **ese** ejemplo y de ningún otro.
