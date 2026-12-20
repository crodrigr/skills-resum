/* Pizarra de clase: lápiz, resaltador, texto, figuras, sellos ✔ ✖ y borrador, sobre la página o sobre una pizarra en blanco.
   Puntero láser, siempre disponible: se sostiene el clic izquierdo (Mayús + arrastrar: seleccionar texto).
   Con la pizarra abierta, para señalar se elige «Láser» en su barra.
   Se incluye con <script src="../pizarra.js"></script>; añade su botón a la barra del curso. */
(() => {
  const HERRAMIENTAS = [["laser", "🔴 Láser", "L"], ["lapiz", "✏️ Lápiz", "P"], ["resaltador", "🖍️ Resaltar", "R"],
                        ["texto", "🔤 Texto", "T"],
                        ["borrador", "🧽 Borrar", "E"], ["mouse", "🖱️ Usar la página", "V"]];
  // Las figuras van en un desplegable para que la barra quede corta: [herramienta, icono, tecla, nombre].
  const DIBUJOS = [["recta", "╱", "N", "Línea"], ["flecha", "➜", "F", "Flecha"], ["cuadro", "▭", "C", "Rectángulo"],
                   ["ovalo", "◯", "O", "Óvalo"], ["bien", "✅", "K", "Marcar bien"], ["mal", "❌", "X", "Marcar mal"]];
  // Fondos de la pizarra: [id, icono, tecla, nombre]. Sin fondo se ve la página.
  const FONDOS = [["blanco", "⬜", "B", "Blanca"], ["fondo", "⬛", "D", "Color de la página"], ["cuadro", "▦", "G", "Cuadriculada"]];
  const FIGURAS = ["recta", "flecha", "cuadro", "ovalo"], SELLOS = { bien: "#2fbf4a", mal: "#ff3b3b" };
  // La letra manuscrita viene partida en varios trozos; el navegador busca cada carácter en el que lo tenga.
  const FAMILIA = [0, 1, 2, 3, 4, 5, 6].map(i => `PzLetra${i}`).join(", ") + ', "Comic Neue", cursive';
  const LETRA = `30px ${FAMILIA}`;
  const origen = document.currentScript.src;
  const COLORES = ["#ff4d4f", "#ffd43b", "#51cf66", "#4dabf7", "#ffffff"];
  // Sobre fondo blanco los colores claros no se leen: cada uno tiene su versión oscura (el blanco pasa a negro).
  const EN_BLANCO = { "#ff4d4f": "#e03131", "#ffd43b": "#e8890c", "#51cf66": "#2f9e44", "#4dabf7": "#1971c2", "#ffffff": "#1e1e1e" };
  const DURA_RASTRO = 700;                       // milisegundos que tarda en apagarse el láser

  const estilo = document.createElement("style");
  estilo.textContent = `
    #pizarra[hidden] { display: none; }
    #pizarra canvas { position: fixed; inset: 0; width: 100vw; height: 100vh; z-index: 9000; touch-action: none; cursor: crosshair; }
    #pizarra-laser { position: fixed; inset: 0; width: 100vw; height: 100vh; margin: 0; padding: 0; border: 0; background: transparent; z-index: 9002; pointer-events: none; }
    html.pz-senalando, html.pz-senalando *, #pizarra.laser canvas { cursor: none !important; user-select: none !important; }
    #pizarra.blanco canvas { background: #fff; }
    #pizarra.blanco .pz-escribir { background: #fffffff2; }
    #pizarra.cuadro canvas { background-color: #fff; background-size: 32px 32px;
      background-image: linear-gradient(#c9d6ea 1px, transparent 1px), linear-gradient(90deg, #c9d6ea 1px, transparent 1px); }
    #pizarra.cuadro .pz-escribir { background: #fffffff2; }
    #pizarra.fondo canvas { background: var(--pz-fondo); }
    #pizarra.texto canvas { cursor: text; }
    #pizarra.mouse canvas { pointer-events: none; }
    #pizarra .pz-escribir { position: fixed; z-index: 9001; min-width: 12rem; padding: 0 .2rem; background: #0d0f1fee; border: 1px dashed currentColor;
      border-radius: 4px; outline: none; font: ${LETRA}; line-height: 40px; }
    #pizarra .pz-figuras { display: flex; position: relative; }
    #pizarra .pz-menu { position: absolute; bottom: calc(100% + 8px); left: 0; display: grid; grid-template-columns: repeat(2, 1fr); gap: .35rem; width: max-content;
      padding: .45rem; border-radius: 12px; background: #191c38; border: 1px solid #3b3f7a; box-shadow: 0 8px 30px #000a; }
    #pizarra .pz-menu[hidden] { display: none; }
    #pizarra .pz-menu-fondos { left: auto; right: 0; }
    html body #pizarra .pz-barra .pz-menu button { text-align: left; }
    #pizarra .pz-barra { position: fixed; left: 50%; bottom: 12px; transform: translateX(-50%); z-index: 9001; display: flex; flex-wrap: wrap;
      justify-content: center; gap: .35rem; width: max-content; max-width: calc(100vw - 24px); padding: .45rem; border-radius: 14px;
      background: #191c38; border: 1px solid #3b3f7a; box-shadow: 0 8px 30px #000a; }
    #pizarra .pz-barra button { font: inherit; font-size: .9rem; cursor: pointer; color: #e8ebff; background: #121429; border: 1px solid #3b3f7a; border-radius: 9px; padding: .35rem .7rem; }
    html body #pizarra .pz-barra button[aria-pressed="true"] { background: #5a2fd0; border-color: #fff; }
    #pizarra .pz-barra button.pz-color { width: 1.9rem; height: 1.9rem; padding: 0; border-radius: 50%; background: var(--c); border: 3px solid #191c38; box-shadow: 0 0 0 1px #9da4e7; }
    html body #pizarra .pz-barra button.pz-color[aria-pressed="true"] { background: var(--c); border-color: #fff; }`;
  document.head.append(estilo);

  const raiz = document.createElement("div");
  raiz.id = "pizarra";
  raiz.hidden = true;
  raiz.innerHTML = `<canvas></canvas>
    <div class="pz-barra" role="toolbar" aria-label="Pizarra">
      ${HERRAMIENTAS.slice(0, -2).map(([id, texto, tecla]) => `<button type="button" data-h="${id}" title="Tecla ${tecla}">${texto}</button>`).join("")}
      <span class="pz-figuras">
        <button type="button" data-a="figuras" aria-haspopup="true" aria-expanded="false" title="Figuras y marcas"></button>
        <span class="pz-menu" hidden>${DIBUJOS.map(([id, icono, tecla, nombre]) => `<button type="button" data-h="${id}" title="Tecla ${tecla}">${icono} ${nombre}</button>`).join("")}</span>
      </span>
      <button type="button" data-h="borrador" title="Tecla E">🧽 Borrar</button>
      <button type="button" data-h="mouse" title="Usar la página sin cerrar la pizarra · Tecla V" aria-label="Usar la página">🖱️</button>
      ${COLORES.map((c, i) => `<button type="button" class="pz-color" data-color="${c}" style="--c:${c}" aria-label="Color ${i + 1}" title="Tecla ${i + 1}"></button>`).join("")}
      <span class="pz-figuras">
        <button type="button" data-a="fondos" aria-haspopup="true" aria-expanded="false" title="Fondo de la pizarra"></button>
        <span class="pz-menu pz-menu-fondos" hidden>
          ${FONDOS.map(([id, icono, tecla, nombre]) => `<button type="button" data-f="${id}" title="Tecla ${tecla}">${icono} ${nombre}</button>`).join("")}
          <button type="button" data-f="" title="Volver a ver la página">📄 Ver la página</button>
        </span>
      </span>
      <button type="button" data-a="deshacer" title="Deshacer · Tecla Z" aria-label="Deshacer">↩️</button>
      <button type="button" data-a="limpiar" title="Limpiar · Tecla Supr" aria-label="Limpiar">🗑️</button>
      <button type="button" data-a="cerrar" title="Cerrar · Tecla Esc" aria-label="Cerrar">✖</button>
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
  const tinta = tono => tablero === "blanco" || tablero === "cuadro" ? EN_BLANCO[tono] : tono;   // tablero: false, "blanco", "fondo" o "cuadro"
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

  // Línea, flecha, rectángulo y óvalo: se definen con el punto donde empieza y donde termina el arrastre.
  function figura(tipo, x1, y1, x2, y2) {
    g.beginPath();
    if (tipo === "cuadro") g.rect(x1, y1, x2 - x1, y2 - y1);
    else if (tipo === "ovalo") g.ellipse((x1 + x2) / 2, (y1 + y2) / 2, Math.abs(x2 - x1) / 2, Math.abs(y2 - y1) / 2, 0, 0, Math.PI * 2);
    else {
      g.moveTo(x1, y1);
      g.lineTo(x2, y2);
      if (tipo === "flecha") {
        const angulo = Math.atan2(y2 - y1, x2 - x1);
        for (const lado of [-.5, .5]) {
          g.moveTo(x2, y2);
          g.lineTo(x2 - 20 * Math.cos(angulo + lado), y2 - 20 * Math.sin(angulo + lado));
        }
      }
    }
    g.stroke();
  }

  function sello(tipo, x, y) {
    g.lineWidth = 8;
    g.strokeStyle = SELLOS[tipo];
    g.beginPath();
    if (tipo === "bien") { g.moveTo(x - 18, y); g.lineTo(x - 5, y + 14); g.lineTo(x + 20, y - 16); }
    else { g.moveTo(x - 15, y - 15); g.lineTo(x + 15, y + 15); g.moveTo(x + 15, y - 15); g.lineTo(x - 15, y + 15); }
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
      g.strokeStyle = t.tipo === "resaltador" && t.color !== "#ffffff" ? t.color : tinta(t.color);
      const [x, y] = t.puntos[0], [xf, yf] = t.puntos.at(-1);
      if (t.tipo === "texto") {
        g.font = LETRA;
        g.textBaseline = "middle";
        g.fillStyle = tinta(t.color);
        g.fillText(t.texto, x - dx, y - dy);
      } else if (SELLOS[t.tipo]) sello(t.tipo, x - dx, y - dy);
      else if (FIGURAS.includes(t.tipo)) { g.lineWidth = 4; figura(t.tipo, x - dx, y - dy, xf - dx, yf - dy); }
      else linea(t.puntos, dx, dy);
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
  // Con la pizarra abierta el clic izquierdo dibuja o escribe, salvo con «Láser» o «Usar la página».
  const conLaser = () => raiz.hidden || herramienta === "laser" || herramienta === "mouse";
  // Sobre todo lo que se pulsa (botones, enlaces, ramas del mapa, campos) el ratón se comporta como siempre:
  // el láser no puede comerse un clic lento o con un pequeño movimiento.
  const esControl = e => !!e.target.closest?.("header, .pz-barra, #mc-menu, #mc-abrir, input, textarea, select, button, a, summary, label, iframe, [role=button], [data-rama], h2[tabindex]");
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

  // El texto se escribe en una casilla; Enter (o tocar fuera) lo deja en la pizarra y Esc lo descarta.
  let casilla = null;
  function fijarTexto(guardar = true) {
    if (!casilla) return;
    const { campo, punto, tono } = casilla;
    casilla = null;
    if (guardar && campo.value.trim()) trazos().push({ tipo: "texto", color: tono, texto: campo.value, puntos: [punto] });
    campo.remove();
    pintar();
  }
  function escribir(x, y) {
    fijarTexto();
    const [dx, dy] = desplazado();
    const campo = document.createElement("input");
    campo.className = "pz-escribir";
    campo.setAttribute("aria-label", "Texto de la pizarra");
    campo.style.cssText = `left:${x - 4}px;top:${y - 20}px;color:${tinta(color)};max-width:${Math.max(200, innerWidth - x - 12)}px`;
    campo.size = 30;
    casilla = { campo, punto: [x + dx, y + dy], tono: color };
    campo.addEventListener("keydown", e => {
      if (e.key === "Enter") fijarTexto();
      else if (e.key === "Escape") fijarTexto(false);
      e.stopPropagation();
    });
    campo.addEventListener("blur", () => { if (casilla?.campo === campo) fijarTexto(); });
    raiz.append(campo);
    campo.focus();
  }

  lienzo.addEventListener("pointerdown", e => {
    mostrarFiguras(false);
    mostrarFondos(false);
    if (e.button !== 0 || herramienta === "laser") return;
    if (herramienta === "texto") { e.preventDefault(); escribir(e.clientX, e.clientY); return; }
    const [dx, dy] = desplazado();
    const trazo = { tipo: herramienta, color, puntos: [[e.clientX + dx, e.clientY + dy]] };
    trazos().push(trazo);
    if (!SELLOS[herramienta]) {                             // los sellos se ponen con un solo clic
      lienzo.setPointerCapture(e.pointerId);
      actual = trazo;
    }
    pintar();
  });
  lienzo.addEventListener("pointermove", e => {
    if (!actual) return;
    const [dx, dy] = desplazado();
    const punto = [e.clientX + dx, e.clientY + dy];
    if (FIGURAS.includes(actual.tipo)) actual.puntos[1] = punto;
    else actual.puntos.push(punto);
    pintar();
  });
  const soltar = () => { actual = null; };
  lienzo.addEventListener("pointerup", soltar);
  lienzo.addEventListener("pointercancel", soltar);

  const figuras = raiz.querySelector('[data-a="figuras"]'), desplegable = raiz.querySelector(".pz-menu:not(.pz-menu-fondos)");
  const fondos = raiz.querySelector('[data-a="fondos"]'), menuFondos = raiz.querySelector(".pz-menu-fondos");
  function mostrarFiguras(si) {
    desplegable.hidden = !si;
    figuras.setAttribute("aria-expanded", si);
    if (si) mostrarFondos(false);
  }
  function mostrarFondos(si) {
    menuFondos.hidden = !si;
    fondos.setAttribute("aria-expanded", si);
    if (si) mostrarFiguras(false);
  }

  function marcar() {
    raiz.className = `${herramienta}${tablero ? ` ${tablero}` : ""}`;
    const pagina = getComputedStyle(document.body).backgroundColor;          // cada curso puede tener el suyo
    raiz.style.setProperty("--pz-fondo", pagina === "rgba(0, 0, 0, 0)" ? "#161933" : pagina);
    raiz.querySelectorAll("[data-h]").forEach(b => b.setAttribute("aria-pressed", b.dataset.h === herramienta));
    raiz.querySelectorAll("[data-color]").forEach(b => {
      b.style.setProperty("--c", tinta(b.dataset.color));
      b.setAttribute("aria-pressed", b.dataset.color === color);
    });
    if (casilla) casilla.campo.style.color = tinta(casilla.tono);
    const fondo = FONDOS.find(f => f[0] === tablero);
    fondos.textContent = `${fondo ? fondo[1] : "📄"} Fondo ▴`;
    fondos.setAttribute("aria-pressed", !!fondo);
    raiz.querySelectorAll("[data-f]").forEach(b => b.setAttribute("aria-pressed", b.dataset.f === (tablero || "")));
    const dibujo = DIBUJOS.find(d => d[0] === herramienta);
    figuras.textContent = dibujo ? `${dibujo[1]} ${dibujo[3]} ▴` : "▭ Figuras ▴";
    figuras.setAttribute("aria-pressed", !!dibujo);
    pintar();
  }

  function elegir(h) {
    fijarTexto();
    mostrarFiguras(false);
    mostrarFondos(false);
    herramienta = h;
    actual = null;
    marcar();
    apagar();
    if (h === "laser") alFrente();
  }

  function abrir(si) {
    fijarTexto();
    raiz.hidden = !si;
    boton.setAttribute("aria-pressed", si);
    actual = null;
    if (si) { elegir("lapiz"); medir(); }
    else apagar();
  }

  // Pulsar el fondo que ya está puesto lo quita; «Ver la página» también.
  function ponerTablero(cual) {
    fijarTexto();
    tablero = cual && tablero !== cual ? cual : false;
    if (tablero && herramienta === "mouse") herramienta = "lapiz";
    actual = null;
    marcar();
  }

  const ACCIONES = {
    figuras() { mostrarFiguras(desplegable.hidden); },
    fondos() { mostrarFondos(menuFondos.hidden); },
    deshacer() { fijarTexto(); trazos().pop(); pintar(); },
    limpiar() { fijarTexto(false); trazos().length = 0; pintar(); },
    cerrar() { abrir(false); },
  };

  raiz.querySelector(".pz-barra").addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.a !== "figuras") mostrarFiguras(false);
    if (b.dataset.a !== "fondos") mostrarFondos(false);
    if (b.dataset.f !== undefined) ponerTablero(b.dataset.f);
    else if (b.dataset.h) elegir(b.dataset.h);
    else if (b.dataset.color) colorear(b.dataset.color);
    else ACCIONES[b.dataset.a]();
    b.blur();
  });

  function colorear(tono) {
    color = tono;
    if (casilla) { casilla.tono = tono; casilla.campo.style.color = tinta(tono); casilla.campo.focus(); }
    if (["laser", "borrador", "bien", "mal", "mouse"].includes(herramienta)) elegir("lapiz");
    else marcar();
  }

  // En captura, para que las teclas de la pizarra no lleguen a la página mientras está abierta.
  window.addEventListener("keydown", e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (raiz.hidden) return;
    if (casilla && e.target === casilla.campo) return;       // está escribiendo en la pizarra
    if (herramienta === "mouse" && e.target.matches("input, textarea, select")) return;   // está escribiendo en la página
    const tecla = e.key.toUpperCase();
    const h = [...HERRAMIENTAS, ...DIBUJOS].find(x => x[2] === tecla);
    if (h) elegir(h[0]);
    else if (COLORES[tecla - 1]) colorear(COLORES[tecla - 1]);
    else if (FONDOS.some(f => f[2] === tecla)) ponerTablero(FONDOS.find(f => f[2] === tecla)[0]);
    else if (tecla === "Z") ACCIONES.deshacer();
    else if (tecla === "DELETE") ACCIONES.limpiar();
    else if (tecla === "ESCAPE" && (!desplegable.hidden || !menuFondos.hidden)) { mostrarFiguras(false); mostrarFondos(false); }
    else if (tecla === "ESCAPE") ACCIONES.cerrar();
    else return;
    e.preventDefault();
    e.stopPropagation();
  }, true);

  const letra = document.createElement("script");
  letra.src = new URL("pizarra-letra.js", origen).href;
  letra.onload = () => Promise.all(window.PIZARRA_LETRA.map((datos, i) => {
    const cara = new FontFace(`PzLetra${i}`, `url(data:font/woff2;base64,${datos})`);
    document.fonts.add(cara);
    return cara.load();
  })).then(() => { if (!raiz.hidden) pintar(); });
  document.head.append(letra);

  const boton = document.createElement("button");
  boton.type = "button";
  boton.textContent = "🖊️ Pizarra";
  boton.title = "Pizarra para explicar en clase";
  boton.addEventListener("click", () => { abrir(raiz.hidden); boton.blur(); });
  const referencia = document.getElementById("btn-proyectar");
  if (referencia) referencia.before(boton);
  else (document.querySelector("header") || document.body).append(boton);

  window.addEventListener("resize", () => { medirCapa(); if (!raiz.hidden) medir(); });
  window.addEventListener("scroll", () => { if (!raiz.hidden) { fijarTexto(); pintar(); } }, { passive: true });
  // Al cambiar de tema, lo dibujado sobre la página ya no coincide con nada.
  window.addEventListener("hashchange", () => { fijarTexto(false); trazosPagina = []; if (!raiz.hidden) pintar(); });
})();
