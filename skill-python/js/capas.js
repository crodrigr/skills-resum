/* Explicación de las piezas de cada proyecto (se muestra antes del árbol completo). Editada a mano. */
(() => {
  const caja = (capa, que, clases, color) =>
    `<div class="capa" style="--c:${color}"><b>${capa}</b><span>${que}</span><code>${clases}</code></div>`;
  const flecha = t => `<div class="capa-flecha">${t}</div>`;

  window.CAPAS = `
    <p>Cada archivo hace un solo trabajo.</p>
    <div class="capas">
      ${caja("menú", "Habla con la persona.", "main.py", "#1c7ed6")}
      ${flecha("▼")}
      ${caja("reglas", "Opera sobre los libros.", "libros.py", "#e8590c")}
      ${flecha("▼")}
      ${caja("datos", "Guarda y carga.", "almacenamiento.py → biblioteca.txt", "#2f9e44")}
    </div>`;

  window.CAPAS_MINI = `
    <p>Cada archivo hace un solo trabajo.</p>
    <div class="capas">
      ${caja("menú", "Habla con la persona.", "main.py", "#1c7ed6")}
      ${flecha("▼")}
      ${caja("reglas", "Registra y vende.", "productos.py", "#e8590c")}
      ${flecha("▼")}
      ${caja("datos", "Guarda y carga.", "archivo.py → tienda.txt", "#2f9e44")}
    </div>`;
})();
