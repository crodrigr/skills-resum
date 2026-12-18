/* Explicación de las capas de cada proyecto (se muestra antes del árbol completo). Editada a mano. */
(() => {
  const caja = (capa, que, clases, color) =>
    `<div class="capa" style="--c:${color}"><b>${capa}</b><span>${que}</span><code>${clases}</code></div>`;
  const flecha = t => `<div class="capa-flecha">${t}</div>`;

  window.CAPAS = `
    <p>Cada capa hace un solo trabajo y le pide el resto a la siguiente.</p>
    <div class="capas">
      ${caja("security", "Revisa quién hace la petición.", "JwtAuthenticationFilter · SecurityConfig", "#7048e8")}
      ${flecha("▼")}
      ${caja("presentation", "Recibe la petición y responde.", "controller · dto · mapper", "#1c7ed6")}
      ${flecha("▼")}
      ${caja("business", "Aplica las reglas.", "service · impl · exception", "#e8590c")}
      ${flecha("▼")}
      ${caja("persistence", "Guarda y busca en PostgreSQL.", "repository · entity", "#2f9e44")}
    </div>`;

  window.CAPAS_MINI = `
    <p>Cada paquete hace un solo trabajo y le pide el resto al siguiente.</p>
    <div class="capas">
      ${caja("controller", "Recibe la petición y responde.", "ProductoController", "#1c7ed6")}
      ${flecha("▼")}
      ${caja("service", "Aplica las reglas.", "ProductoService · ProductoServiceImpl", "#e8590c")}
      ${flecha("▼")}
      ${caja("repository", "Guarda y busca: en H2 o en PostgreSQL.", "ProductoRepository", "#2f9e44")}
    </div>
    <p><b>entity</b> son los datos y <b>exception</b> los errores.</p>`;
})();
