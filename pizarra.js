/* Pizarra de clase: lápiz, resaltador y borrador, sobre la página o sobre una pizarra en blanco.
   Puntero láser, siempre disponible: se sostiene el clic izquierdo (Mayús + arrastrar: seleccionar texto).
   Con la pizarra abierta, para señalar se elige «Láser» en su barra.
   Se incluye con <script src="../pizarra.js"></script>; añade su botón a la barra del curso. */
(() => {
  const HERRAMIENTAS = [["laser", "🔴 Láser", "L"], ["lapiz", "✏️ Lápiz", "P"], ["resaltador", "🖍️ Resaltar", "R"],
                        ["borrador", "🧽 Borrar", "E"], ["mouse", "🖱️ Usar la página", "V"]];
  const COLORES = ["#ff4d4f", "#ffd43b", "#51cf66", "#4dabf7", "#ffffff"];
  const DURA_RASTRO = 700;                       // milisegundos que tarda en apagarse el láser

  const estilo = document.createElement("style");
  estilo.textContent = `
    #pizarra[hidden] { display: none; }
    #pizarra canvas { position: fixed; inset: 0; width: 100vw; height: 100vh; z-index: 9000; touch-action: none; cursor: crosshair; }
    #pizarra-laser { position: fixed; inset: 0; width: 100vw; height: 100vh; margin: 0; padding: 0; border: 0; background: transparent; z-index: 9002; pointer-events: none; }
    html.pz-senalando, html.pz-senalando *, #pizarra.laser canvas { cursor: none !important; user-select: none !important; }
    #pizarra .pz-barra { position: fixed; left: 50%; bottom: 12px; transform: translateX(-50%); z-index: 9001; display: flex; flex-wrap: wrap;
      justify-content: center; gap: .35rem; width: max-content; max-width: calc(100vw - 24px); padding: .45rem; border-radius: 14px;
      background: #191c38; border: 1px solid #3b3f7a; box-shadow: 0 8px 30px #000a; }
    #pizarra .pz-barra button { font: inherit; font-size: .9rem; cursor: pointer; color: #e8ebff; background: #121429; border: 1px solid #3b3f7a; border-radius: 9px; padding: .35rem .7rem; }
    html body #pizarra .pz-barra button[aria-pressed="true"] { background: #5a2fd0; border-color: #fff; }
    #pizarra .pz-barra button.pz-color { width: 1.9rem; height: 1.9rem; padding: 0; border-radius: 50%; background: var(--c); border: 3px solid #191c38; }
    html body #pizarra .pz-barra button.pz-color[aria-pressed="true"] { background: var(--c); border-color: #fff; }`;
  document.head.append(estilo);

  const raiz = document.createElement("div");
  raiz.id = "pizarra";
  raiz.hidden = true;
  raiz.innerHTML = `<canvas></canvas>
    <div class="pz-barra" role="toolbar" aria-label="Pizarra">
      ${HERRAMIENTAS.map(([id, texto, tecla]) => `<button type="button" data-h="${id}" title="Tecla ${tecla}">${texto}</button>`).join("")}
      ${COLORES.map((c, i) => `<button type="button" class="pz-color" data-color="${c}" style="--c:${c}" aria-label="Color ${i + 1}" title="Tecla ${i + 1}"></button>`).join("")}
      <button type="button" data-a="tablero" title="Tecla B">⬛ Pizarra en blanco</button>
      <button type="button" data-a="deshacer" title="Tecla Z">↩️ Deshacer</button>
      <button type="button" data-a="limpiar" title="Tecla Supr">🗑️ Limpiar</button>
      <button type="button" data-a="cerrar" title="Tecla Esc">✖ Cerrar</button>
    </div>`;
  document.body.append(raiz);

  const lienzo = raiz.querySelector("canvas"), g = lienzo.getContext("2d");
  let herramienta = "lapiz", color = COLORES[0], tablero = false;
  let trazosPagina = [], trazosTablero = [], actual = null;
  // El láser va en su propia capa, encima de todo (también de las ventanas emergentes) y sin recibir clics.
  const capa = document.createElement("canvas"), l = capa.getContext("2d");
  capa.id = "pizarra-laser";
  if (capa.showPopover) capa.popover = "manual";
  document.body.append(capa);
  let rastro = [], puntero = null, animando = false;
  let pulsado = null, arrastro = false, espera = 0;
  const ESPERA = 180;                              // milisegundos sostenidos para que salga el láser

  const trazos = () => tablero ? trazosTablero : trazosPagina;
  // Sobre la página los trazos se guardan con el desplazamiento, para que suban y bajen con el texto.
  const desplazado = () => tablero ? [0, 0] : [window.scrollX, window.scrollY];

  function medir() {
    const escala = window.devicePixelRatio || 1;
    lienzo.width = innerWidth * escala;
    lienzo.height = innerHeight * escala;
    g.setTransform(escala, 0, 0, escala, 0, 0);
    pintar();
  }

  function medirCapa() {
    const escala = window.devicePixelRatio || 1;
    capa.width = innerWidth * escala;
    capa.height = innerHeight * escala;
    l.setTransform(escala, 0, 0, escala, 0, 0);
  }

  function linea(puntos, dx, dy) {
    g.beginPath();
    g.moveTo(puntos[0][0] - dx, puntos[0][1] - dy);
    for (const [x, y] of puntos.length > 1 ? puntos.slice(1) : puntos) g.lineTo(x - dx, y - dy);
    g.stroke();
  }

  function pintar() {
    g.clearRect(0, 0, innerWidth, innerHeight);
    g.lineCap = g.lineJoin = "round";
    const [dx, dy] = desplazado();
    for (const t of trazos()) {
      g.globalCompositeOperation = t.tipo === "borrador" ? "destination-out" : "source-over";
      g.globalAlpha = t.tipo === "resaltador" ? .35 : 1;
      g.lineWidth = { lapiz: 4, resaltador: 22, borrador: 34 }[t.tipo];
      g.strokeStyle = t.color;
      linea(t.puntos, dx, dy);
    }
    g.globalCompositeOperation = "source-over";
    g.globalAlpha = 1;
  }

  function pintarLaser() {
    const ahora = performance.now();
    rastro = rastro.filter(p => ahora - p.t < DURA_RASTRO);
    l.clearRect(0, 0, innerWidth, innerHeight);
    l.save();
    l.lineCap = "round";
    l.strokeStyle = l.shadowColor = "#ff2d55";
    l.shadowBlur = 14;
    for (let i = 1; i < rastro.length; i++) {
      if (rastro[i].corte) continue;
      const vida = 1 - (ahora - rastro[i].t) / DURA_RASTRO;
      l.globalAlpha = vida;
      l.lineWidth = 2 + 6 * vida;
      l.beginPath();
      l.moveTo(rastro[i - 1].x, rastro[i - 1].y);
      l.lineTo(rastro[i].x, rastro[i].y);
      l.stroke();
    }
    if (puntero) {
      l.globalAlpha = 1;
      for (const [radio, tono] of [[8, "#ff2d55"], [3, "#fff"]]) {
        l.fillStyle = tono;
        l.beginPath();
        l.arc(puntero.x, puntero.y, radio, 0, Math.PI * 2);
        l.fill();
      }
    }
    l.restore();
  }

  // Mientras quede rastro, se vuelve a dibujar en cada cuadro para que se vaya apagando.
  function animar() {
    pintarLaser();
    animando = rastro.length > 0;
    if (animando) requestAnimationFrame(animar);
  }

  // Se sube la capa al frente para que quede sobre una ventana abierta después.
  function alFrente() {
    medirCapa();
    if (!capa.popover) return;
    if (capa.matches(":popover-open")) capa.hidePopover();
    capa.showPopover();
  }
  // Con la pizarra abierta el clic izquierdo dibuja, salvo con «Láser» o «Usar la página».
  const conLaser = () => raiz.hidden || herramienta === "laser" || herramienta === "mouse";
  // Las barras de botones y los campos de texto se comportan como siempre.
  const esControl = e => !!e.target.closest?.("header, .pz-barra, input, textarea, select");
  const enBarraDesplazamiento = e => {
    const el = e.target;
    return el.clientWidth > 0 && (el.scrollWidth > el.clientWidth || el.scrollHeight > el.clientHeight)
      && (e.offsetX > el.clientWidth || e.offsetY > el.clientHeight);
  };

  function apagar() {
    clearTimeout(espera);
    pulsado = puntero = null;
    rastro = [];
    document.documentElement.classList.remove("pz-senalando");
    pintarLaser();
  }

  function apuntar(x, y) {
    rastro.push({ x, y, t: performance.now(), corte: !puntero });
    puntero = { x, y };
    if (!animando) { animando = true; requestAnimationFrame(animar); }
  }

  function encender() {
    if (!pulsado || puntero) return;
    clearTimeout(espera);
    document.documentElement.classList.add("pz-senalando");
    window.getSelection()?.removeAllRanges();
    arrastro = true;                                        // al soltar no cuenta como clic
    alFrente();
    apuntar(pulsado.x, pulsado.y);
  }

  window.addEventListener("pointerdown", e => {
    arrastro = false;
    if (e.button !== 0 || e.shiftKey || e.pointerType === "touch" || !conLaser() || esControl(e) || enBarraDesplazamiento(e)) return;
    apagar();
    pulsado = { x: e.clientX, y: e.clientY };
    if (herramienta === "laser" && !raiz.hidden) encender();
    else espera = setTimeout(encender, ESPERA);             // un clic normal no enciende nada
  }, true);
  window.addEventListener("pointermove", e => {
    const señalandoEnPizarra = !raiz.hidden && herramienta === "laser" && !esControl(e);
    if (pulsado && !(e.buttons & 1)) apagar();              // se soltó fuera de la ventana
    if (pulsado) {
      if (!puntero && Math.hypot(e.clientX - pulsado.x, e.clientY - pulsado.y) > 6) encender();
      if (puntero) apuntar(e.clientX, e.clientY);
    } else if (señalandoEnPizarra) {                        // «Láser» de la pizarra: el punto sigue al ratón
      puntero = { x: e.clientX, y: e.clientY };
      pintarLaser();
    } else if (puntero) apagar();
  }, true);
  window.addEventListener("pointerup", e => {
    const punto = !raiz.hidden && herramienta === "laser" ? { x: e.clientX, y: e.clientY } : null;
    clearTimeout(espera);
    pulsado = null;
    document.documentElement.classList.remove("pz-senalando");
    puntero = punto;
    if (!animando) pintarLaser();
  }, true);
  window.addEventListener("pointercancel", apagar, true);
  // Si se sostuvo para señalar, al soltar no se abre ni se activa lo que había debajo.
  window.addEventListener("click", e => {
    if (!arrastro) return;
    arrastro = false;
    e.preventDefault();
    e.stopPropagation();
  }, true);
  const frenar = e => { if (pulsado) e.preventDefault(); };
  window.addEventListener("selectstart", frenar, true);
  window.addEventListener("dragstart", frenar, true);
  document.documentElement.addEventListener("pointerleave", () => { if (!pulsado) apagar(); });

  lienzo.addEventListener("pointerdown", e => {
    if (e.button !== 0 || herramienta === "laser") return;
    lienzo.setPointerCapture(e.pointerId);
    const [dx, dy] = desplazado();
    actual = { tipo: herramienta, color, puntos: [[e.clientX + dx, e.clientY + dy]] };
    trazos().push(actual);
    pintar();
  });
  lienzo.addEventListener("pointermove", e => {
    if (!actual) return;
    const [dx, dy] = desplazado();
    actual.puntos.push([e.clientX + dx, e.clientY + dy]);
    pintar();
  });
  const soltar = () => { actual = null; };
  lienzo.addEventListener("pointerup", soltar);
  lienzo.addEventListener("pointercancel", soltar);

  function marcar() {
    raiz.className = `${herramienta}${tablero ? " tablero" : ""}`;
    raiz.querySelectorAll("[data-h]").forEach(b => b.setAttribute("aria-pressed", b.dataset.h === herramienta));
    raiz.querySelectorAll("[data-color]").forEach(b => b.setAttribute("aria-pressed", b.dataset.color === color));
    raiz.querySelector('[data-a="tablero"]').setAttribute("aria-pressed", tablero);
    pintar();
  }

  function elegir(h) {
    herramienta = h;
    actual = null;
    marcar();
    apagar();
    if (h === "laser") alFrente();
  }

  function abrir(si) {
    raiz.hidden = !si;
    boton.setAttribute("aria-pressed", si);
    actual = null;
    if (si) { elegir("lapiz"); medir(); }
    else apagar();
  }

  const ACCIONES = {
    tablero() { tablero = !tablero; if (tablero && herramienta === "mouse") herramienta = "lapiz"; actual = null; marcar(); },
    deshacer() { trazos().pop(); pintar(); },
    limpiar() { trazos().length = 0; pintar(); },
    cerrar() { abrir(false); },
  };

  raiz.querySelector(".pz-barra").addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.h) elegir(b.dataset.h);
    else if (b.dataset.color) { color = b.dataset.color; if (herramienta !== "lapiz" && herramienta !== "resaltador") herramienta = "lapiz"; marcar(); }
    else ACCIONES[b.dataset.a]();
    b.blur();
  });

  // En captura, para que las teclas de la pizarra no lleguen a la página mientras está abierta.
  window.addEventListener("keydown", e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (raiz.hidden) return;
    if (herramienta === "mouse" && e.target.matches("input, textarea, select")) return;   // está escribiendo en la página
    const tecla = e.key.toUpperCase();
    const h = HERRAMIENTAS.find(x => x[2] === tecla);
    if (h) elegir(h[0]);
    else if (COLORES[tecla - 1]) { color = COLORES[tecla - 1]; if (herramienta !== "resaltador") herramienta = "lapiz"; marcar(); }
    else if (tecla === "B") ACCIONES.tablero();
    else if (tecla === "Z") ACCIONES.deshacer();
    else if (tecla === "DELETE") ACCIONES.limpiar();
    else if (tecla === "ESCAPE") ACCIONES.cerrar();
    else return;
    e.preventDefault();
    e.stopPropagation();
  }, true);

  const boton = document.createElement("button");
  boton.type = "button";
  boton.textContent = "🖊️ Pizarra";
  boton.title = "Pizarra para explicar en clase";
  boton.addEventListener("click", () => { abrir(raiz.hidden); boton.blur(); });
  const referencia = document.getElementById("btn-proyectar");
  if (referencia) referencia.before(boton);
  else (document.querySelector("header") || document.body).append(boton);

  window.addEventListener("resize", () => { medirCapa(); if (!raiz.hidden) medir(); });
  window.addEventListener("scroll", () => { if (!raiz.hidden) pintar(); }, { passive: true });
  // Al cambiar de tema, lo dibujado sobre la página ya no coincide con nada.
  window.addEventListener("hashchange", () => { trazosPagina = []; if (!raiz.hidden) pintar(); });
})();
