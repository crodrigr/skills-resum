/* Ejecuta JavaScript del estudiante en un iframe nuevo y aislado, y muestra su consola. */
(() => {
  const PUENTE = `<script>
    const enviar = t => parent.postMessage({ js: window.name, t }, "*");
    const ver = v => typeof v === "string" ? v : v instanceof Error ? v.name + ": " + v.message
      : v instanceof Set ? "Set(" + v.size + ") " + JSON.stringify([...v]) : v instanceof Map ? "Map(" + v.size + ") " + JSON.stringify([...v])
      : typeof v === "object" && v ? JSON.stringify(v) : String(v);
    for (const m of ["log", "info", "warn", "error"]) console[m] = (...a) => enviar(a.map(ver).join(" "));
    addEventListener("error", e => enviar("⛔ " + e.message));
    addEventListener("unhandledrejection", e => enviar("⛔ Promesa rechazada sin catch: " + ver(e.reason)));
    document.addEventListener("submit", e => setTimeout(() => e.preventDefault()), true);
  <\/script>`;
  const salidas = new Map();
  let serie = 0;
  addEventListener("message", e => {
    const s = e.data && salidas.get(e.data.js);
    if (s) s(e.data.t);
  });
  /* Sustituye el iframe por uno nuevo: const, customElements y temporizadores empiezan de cero. */
  window.ejecutar = (marco, html, codigo, alEscribir) => {
    const nuevo = marco.cloneNode(false), nombre = `js${++serie}`;
    salidas.delete(marco.name);
    salidas.set(nombre, alEscribir);
    nuevo.name = nombre;
    nuevo.setAttribute("sandbox", "allow-scripts allow-modals allow-forms");
    nuevo.srcdoc = `<!doctype html><meta charset="utf-8"><body style="font-family:system-ui,sans-serif">${PUENTE}${html || ""}\n<script>\n${codigo.replace(/<\/script/gi, "<\\/script")}\n<\/script>`;
    marco.replaceWith(nuevo);
    return nuevo;
  };
})();
