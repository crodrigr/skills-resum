/* Explicación de las piezas de cada proyecto (se muestra antes del árbol completo). Editada a mano. */
(() => {
  const caja = (capa, que, clases, color) =>
    `<div class="capa" style="--c:${color}"><b>${capa}</b><span>${que}</span><code>${clases}</code></div>`;
  const flecha = t => `<div class="capa-flecha">${t}</div>`;

  window.CAPAS_MINI = `
    <div class="capas">
      ${caja("contenido", "Qué hay en la página.", "index.html", "#1c7ed6")}
      ${flecha("▼")}
      ${caja("presentación", "Cómo se ve.", "css/estilos.css", "#e8590c")}
    </div>`;

  window.CAPAS = `
    <p>El HTML pone el contenido y cada hoja agrega una capa de estilo.</p>
    <div class="capas">
      ${caja("contenido", "Qué hay.", "4 páginas .html", "#1c7ed6")}
      ${flecha("▼")}
      ${caja("identidad", "Color y componentes.", "base.css · componentes.css", "#9c36b5")}
      ${flecha("▼")}
      ${caja("forma", "Letra y cajas.", "tipografia.css · cajas.css", "#e8590c")}
      ${flecha("▼")}
      ${caja("diseño", "Pantallas y movimiento.", "layout.css · animaciones.css", "#2f9e44")}
    </div>`;
})();
