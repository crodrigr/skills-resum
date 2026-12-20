/* Modo clase en las unidades: se ve una sección a la vez, empezando por el mapa mental, y las demás se
   eligen en un menú lateral derecho que permanece escondido. Trabaja sobre lo que ya pintó cada curso. */
(() => {
  const contenido = document.getElementById("contenido");

  const estilo = document.createElement("style");
  estilo.textContent = `
    #contenido .mc-oculto { display: none !important; }
    #mc-abrir, #mc-menu { position: fixed; z-index: 8000; color: #e8ebff; background: #191c38; border: 1px solid #3b3f7a; box-shadow: 0 8px 30px #000a; }
    html body #mc-abrir { right: 0; top: 50%; transform: translateY(-50%); border-radius: 12px 0 0 12px; border-right: 0; padding: .9rem .45rem; font-size: 1.1rem; cursor: pointer; }
    #mc-menu { top: 0; right: 0; bottom: 0; width: min(20rem, 85vw); padding: .8rem; overflow-y: auto; display: flex; flex-direction: column; gap: .4rem;
      font-size: 1rem; transform: translateX(105%); visibility: hidden; transition: transform .25s, visibility .25s; }
    #mc-menu.abierto { transform: none; visibility: visible; }
    #mc-menu button { font: inherit; text-align: left; cursor: pointer; color: #e8ebff; background: #121429; border: 1px solid #3b3f7a; border-radius: 9px; padding: .55rem .7rem; }
    html body #mc-menu button[aria-current="true"] { background: #5a2fd0; border-color: #fff; }
    #mc-menu button:disabled { opacity: .4; cursor: default; }
    #mc-menu .mc-pasar { display: grid; grid-template-columns: 1fr 1fr; gap: .4rem; margin-bottom: .4rem; }
    #mc-menu .mc-pasar button { text-align: center; }`;
  document.head.append(estilo);

  const abrir = document.createElement("button");
  abrir.type = "button";
  abrir.id = "mc-abrir";
  abrir.textContent = "☰";
  abrir.title = "Secciones de la unidad (flechas ← → para pasar)";
  abrir.setAttribute("aria-label", "Secciones de la unidad");

  const menu = document.createElement("nav");
  menu.id = "mc-menu";
  menu.setAttribute("aria-label", "Secciones de la unidad");

  let secciones = [], actual = 0, pagina = "", abiertos = [];

  const rotulo = e => (e.querySelector(":scope > h2, :scope > summary h2")?.textContent || "").replace(/\s+/g, " ").trim();

  // Cada sección es un bloque con título; lo que venga suelto detrás se muestra con la anterior.
  function leer() {
    const lista = [];
    for (const e of contenido.children) {
      const titulo = rotulo(e) || (lista.length ? "" : "📌 Introducción");
      if (titulo) lista.push({ titulo, partes: [e], mapa: !!e.querySelector(":scope > .mapa") });
      else lista[lista.length - 1].partes.push(e);
    }
    return lista;
  }

  const desplegar = () => menu.classList.toggle("abierto");
  const plegar = () => menu.classList.remove("abierto");

  function ver(i) {
    if (i < 0 || i >= secciones.length) return;
    actual = i;
    secciones.forEach((s, k) => s.partes.forEach(e => e.classList.toggle("mc-oculto", k !== i)));
    const bloque = secciones[i].partes[0];
    if (bloque.tagName === "DETAILS" && !bloque.open) { bloque.open = true; abiertos.push(bloque); }
    menu.querySelectorAll("[data-i]").forEach(b => b.setAttribute("aria-current", Number(b.dataset.i) === i));
    menu.querySelector('[data-mover="-1"]').disabled = i === 0;
    menu.querySelector('[data-mover="1"]').disabled = i === secciones.length - 1;
    window.scrollTo(0, 0);
    window.dispatchEvent(new Event("resize"));
  }

  function quitar() {
    secciones.forEach(s => s.partes.forEach(e => e.classList.remove("mc-oculto")));
    abiertos.forEach(d => { d.open = false; });          // vuelven a quedar como estaban
    abiertos = [];
    secciones = [];
    plegar();
    abrir.remove();
    menu.remove();
  }

  // Se arma al activar el modo clase y cada vez que el curso pinta otra página.
  function revisar() {
    const enClase = document.body.classList.contains("clase");
    const esUnidad = !!contenido.querySelector(":scope > section > .mapa");
    if (!enClase || !esUnidad) { pagina = ""; quitar(); return; }
    if (secciones.length && secciones[0].partes[0].isConnected) return;

    const misma = pagina === location.hash;
    pagina = location.hash;
    abiertos = [];
    secciones = leer();
    const unidad = location.hash.match(/^#u(\d+)$/);
    const siguiente = unidad && document.querySelector(`#menu a[href="#u${Number(unidad[1]) + 1}"]`);
    menu.innerHTML = `<div class="mc-pasar"><button type="button" data-mover="-1">◀ Anterior</button><button type="button" data-mover="1">Siguiente ▶</button></div>
      ${secciones.map((s, i) => `<button type="button" data-i="${i}"></button>`).join("")}
      ${siguiente ? `<button type="button" data-unidad="${siguiente.getAttribute("href")}">⏭️ Siguiente unidad</button>` : ""}`;
    menu.querySelectorAll("[data-i]").forEach(b => { b.textContent = secciones[b.dataset.i].titulo; });
    document.body.append(abrir, menu);
    ver(misma && actual < secciones.length ? actual : Math.max(0, secciones.findIndex(s => s.mapa)));
  }

  abrir.addEventListener("click", () => { desplegar(); abrir.blur(); });
  menu.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    b.blur();
    if (b.dataset.mover) ver(actual + Number(b.dataset.mover));
    else if (b.dataset.unidad) location.hash = b.dataset.unidad;
    else ver(Number(b.dataset.i));
    plegar();
  });
  // Tocar fuera del menú lo esconde.
  document.addEventListener("pointerdown", e => { if (!e.target.closest("#mc-menu, #mc-abrir")) plegar(); }, true);
  // «Seguir con el taller ↓» y similares llevan a una sección que está escondida.
  contenido.addEventListener("click", e => {
    const destino = e.target.closest("[data-abrir]")?.dataset.abrir;
    const i = destino ? secciones.findIndex(s => s.partes[0].id === destino) : -1;
    if (i >= 0) ver(i);
  }, true);
  // Flechas y AvPág / RePág: sirven también con un pasador de diapositivas.
  window.addEventListener("keydown", e => {
    if (!secciones.length || e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.("input, textarea, select, dialog")) return;
    if (e.key === "Escape") return plegar();
    const paso = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[e.key];
    if (!paso) return;
    e.preventDefault();
    ver(actual + paso);
  });

  new MutationObserver(revisar).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  new MutationObserver(revisar).observe(contenido, { childList: true });
  revisar();
})();
