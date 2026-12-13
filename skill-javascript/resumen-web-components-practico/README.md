# 🧩 Los Web Components en 14 ejemplos prácticos

Resumen **rápido y práctico** del módulo 09 (Web Components). Es una sola página: en cada ejemplo se ve **el HTML, el CSS, el JavaScript y el resultado en vivo, uno al lado del otro**, igual que el ejemplo `callback-promesas-api-json-db` del módulo 05 y los resúmenes de los módulos 06, 07 y 08, pero **sin servidor ni instalación**.

## ▶ Cómo abrirlo

Abrí [`index.html`](index.html) con doble clic en Chrome (F12 muestra la consola). No necesita Docker, Node ni servidor.

## 🧭 Qué contiene

| # | Ejemplo | Ejemplos del módulo |
|---|---|---|
| 1 | Repaso mínimo de clases: `constructor`, `get`, `set`, `static`, `extends` | 02–04 |
| 2 | Tu primer Custom Element: `define` y el nombre con guion | 05–07 |
| 3 | Ciclo de vida: `constructor`, `connectedCallback`, `disconnectedCallback` | 08–10 |
| 4 | `observedAttributes` y `attributeChangedCallback` | 11 |
| 5 | Atributos y propiedades sincronizados con `get` / `set` | 12–13 |
| 6 | Shadow DOM: estilos aislados | 14–15 |
| 7 | Selectores, `:host` y variables CSS | 16–19 |
| 8 | Modo `open` frente a `closed` | 20–21 |
| 9 | Eventos y *retargeting*: `composedPath` | 22–23 |
| 10 | Eventos propios: `bubbles` y `composed` | 24–25 |
| 11 | `<template>` y `cloneNode(true)` | 26–28 |
| 12 | Slots con nombre y contenido de reserva | 29–30 |
| 13 | Renderizar datos: `textContent` y `replaceChildren` | 31–35 |
| 14 | Todo junto: el menú de Aroma con dos componentes | 36 |

Al final hay una **chuleta** con seis tablas (ciclo de vida, atributo y propiedad, CSS y sombra, eventos, templates y slots, errores comunes).

## 🧑‍🏫 Para explicarlo en clase

1. Mostrá el ejemplo con **▶ Ejecutar** y pedí que adivinen la salida **antes** de pulsarlo.
2. Cada ▶ Ejecutar y cada ↺ Reiniciar crean el laboratorio **de nuevo** (una etiqueta solo se puede registrar una vez por página), así que se puede ejecutar tantas veces como se quiera.
3. En el ejemplo 14 se puede hacer clic en **Pedir** y en **Quitar / poner el carrito** para ver el `disconnectedCallback` en la consola.
4. **🙈 Ocultar código** agranda el laboratorio; el título de cada ejemplo lo oculta o muestra entero.

> ℹ️ Cada laboratorio es una mini-página (un `<iframe>`) y el código corre como un `<script>` real al final de su `<body>`. Solo `console` se reemplaza, para que lo que escribe `console.log` salga también en el panel negro de la página.

## 📁 Archivos

- `index.html`: la página, la introducción y la chuleta final.
- `js/ejemplos.js`: los 14 ejemplos (HTML + CSS + código). **Lo que se muestra es la misma función que se ejecuta.**
- `js/app.js`: arma las tarjetas a partir de `ejemplos.js`.
- `css/estilos.css` y `css/laboratorio.css`: estilos de la página y base de los laboratorios.
