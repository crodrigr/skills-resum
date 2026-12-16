/* Explicación de las capas del proyecto final (se muestra antes del árbol completo). Editada a mano. */
(() => {
  const caja = (capa, que, clases, color) =>
    `<div class="capa" style="--c:${color}"><b>${capa}</b><span>${que}</span><code>${clases}</code></div>`;
  const flecha = t => `<div class="capa-flecha">${t}</div>`;

  window.CAPAS = `
    <p>Cada carpeta hace un solo trabajo y le pide el resto a la siguiente.</p>
    <div class="capas">
      ${caja("vista", "Habla con la persona.", "VistaConsola", "#1c7ed6")}
      ${flecha("▼")}
      ${caja("controlador", "Recibe el pedido.", "ControladorMediSalud", "#7048e8")}
      ${flecha("▼")}
      ${caja("service", "Aplica las reglas.", "ServicioCitas · ServicioPacientes", "#e8590c")}
      ${flecha("▼")}
      ${caja("repository", "Dice qué se guarda y se busca.", "RepositorioCitas · RepositorioPacientes", "#2f9e44")}
      ${flecha("▲ lo cumple")}
      ${caja("persistencia", "Guarda en MySQL.", "CitaDAO · PacienteDAO", "#c2255c")}
    </div>
    <p><b>entity</b> son los datos, <b>exception</b> los errores y <b>Principal</b> une todo.</p>`;

  window.CAPAS_MINI = `
    <p>Cada carpeta hace un solo trabajo y le pide el resto a la siguiente.</p>
    <div class="capas">
      ${caja("vista", "Habla con la persona.", "VistaConsola", "#1c7ed6")}
      ${flecha("▼")}
      ${caja("controlador", "Recibe el pedido.", "ControladorTienda", "#7048e8")}
      ${flecha("▼")}
      ${caja("service", "Aplica las reglas.", "ServicioProductos", "#e8590c")}
      ${flecha("▼")}
      ${caja("repository", "Guarda y busca: en memoria o en MySQL.", "RepositorioProductos", "#2f9e44")}
    </div>`;
})();
