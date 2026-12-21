/* Pizarra de clase: seleccionar (mover y cambiar de tamaño), lápiz, resaltador, texto, figuras, sellos ✔ ✖ y borrador, sobre la página o sobre una pizarra en blanco.
   Puntero láser, siempre disponible: se sostiene el clic izquierdo (Mayús + arrastrar: seleccionar texto).
   Con la pizarra abierta, para señalar se elige «Láser» en su barra.
   Se incluye con <script src="../pizarra.js"></script>; añade su botón a la barra del curso. */
(() => {
  const HERRAMIENTAS = [["laser", "🔴 Láser", "L"], ["elegir", "↖️", "S"], ["lapiz", "✏️ Lápiz", "P"], ["resaltador", "🖍️", "R"],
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
    #pizarra.elegir canvas { cursor: default; }
    #pizarra .pz-sel { position: fixed; z-index: 9001; display: flex; gap: .25rem; padding: .25rem; border-radius: 10px; background: #191c38; border: 1px solid #3b3f7a; box-shadow: 0 8px 30px #000a; }
    #pizarra .pz-sel[hidden] { display: none; }
    #pizarra .pz-sel button { font: inherit; font-size: .95rem; cursor: pointer; color: #e8ebff; background: #121429; border: 1px solid #3b3f7a; border-radius: 8px; padding: .25rem .6rem; }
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
    <div class="pz-sel" hidden role="toolbar" aria-label="Objeto seleccionado">
      <button type="button" data-t="0.8" title="Achicar · Tecla -" aria-label="Achicar">➖</button>
      <button type="button" data-t="1.25" title="Agrandar · Tecla +" aria-label="Agrandar">➕</button>
      <button type="button" data-t="0" title="Borrar · Tecla Supr" aria-label="Borrar lo seleccionado">🗑️</button>
    </div>
    <div class="pz-barra" role="toolbar" aria-label="Pizarra">
      ${HERRAMIENTAS.slice(0, -2).filter(h => h[0] !== "elegir").map(([id, texto, tecla]) => `<button type="button" data-h="${id}" title="${id === "resaltador" ? "Resaltar · " : ""}Tecla ${tecla}">${texto}</button>`).join("")}
      <span class="pz-figuras">
        <button type="button" data-a="figuras" aria-haspopup="true" aria-expanded="false" title="Figuras y marcas"></button>
        <span class="pz-menu" hidden>${DIBUJOS.map(([id, icono, tecla, nombre]) => `<button type="button" data-h="${id}" title="Tecla ${tecla}">${icono} ${nombre}</button>`).join("")}</span>
      </span>
      <button type="button" data-h="borrador" title="Borrar · Tecla E" aria-label="Borrar">🧽</button>
      <button type="button" data-h="elegir" title="Seleccionar: mover, agrandar o achicar · Tecla S" aria-label="Seleccionar">↖️</button>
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

  function sello(tipo, x, y, s = 1) {
    g.lineWidth = 8 * s;
    g.strokeStyle = SELLOS[tipo];
    g.beginPath();
    if (tipo === "bien") { g.moveTo(x - 18 * s, y); g.lineTo(x - 5 * s, y + 14 * s); g.lineTo(x + 20 * s, y - 16 * s); }
    else { g.moveTo(x - 15 * s, y - 15 * s); g.lineTo(x + 15 * s, y + 15 * s); g.moveTo(x + 15 * s, y - 15 * s); g.lineTo(x - 15 * s, y + 15 * s); }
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
        g.font = letraDe(t);
        g.textBaseline = "middle";
        g.fillStyle = tinta(t.color);
        g.fillText(t.texto, x - dx, y - dy);
      } else if (SELLOS[t.tipo]) sello(t.tipo, x - dx, y - dy, t.escala);
      else if (FIGURAS.includes(t.tipo)) { g.lineWidth = 4; figura(t.tipo, x - dx, y - dy, xf - dx, yf - dy); }
      else linea(t.puntos, dx, dy);
    }
    g.globalCompositeOperation = "source-over";
    g.globalAlpha = 1;
    pintarSeleccion();
  }

  // ─── Seleccionar: mover, agrandar, achicar y borrar un objeto ───
  const letraDe = t => `${30 * (t.escala || 1)}px ${FAMILIA}`;
  let elegido = null, gesto = null;

  // Rectángulo que ocupa un objeto: [izquierda, arriba, derecha, abajo].
  function caja(t) {
    const s = t.escala || 1, [x, y] = t.puntos[0];
    if (t.tipo === "texto") {
      g.save();
      g.font = letraDe(t);
      const ancho = g.measureText(t.texto).width;
      g.restore();
      return [x, y - 20 * s, x + ancho, y + 20 * s];
    }
    if (SELLOS[t.tipo]) return [x - 22 * s, y - 20 * s, x + 24 * s, y + 20 * s];
    const xs = t.puntos.map(p => p[0]), ys = t.puntos.map(p => p[1]);
    return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
  }

  function distancia([px, py], [ax, ay], [bx, by]) {
    const largo = (bx - ax) ** 2 + (by - ay) ** 2;
    const k = largo ? Math.max(0, Math.min(1, ((px - ax) * (bx - ax) + (py - ay) * (by - ay)) / largo)) : 0;
    return Math.hypot(px - ax - k * (bx - ax), py - ay - k * (by - ay));
  }

  // El objeto de más arriba que esté bajo el punto (lo borrado con el borrador no se elige).
  function tocado(p) {
    return trazos().findLast(t => {
      if (t.tipo === "borrador") return false;
      if (["lapiz", "resaltador", "recta", "flecha"].includes(t.tipo))
        return t.puntos.some((a, i) => distancia(p, a, t.puntos[i + 1] || a) < 14);
      const [x1, y1, x2, y2] = caja(t);
      return p[0] >= x1 - 8 && p[0] <= x2 + 8 && p[1] >= y1 - 8 && p[1] <= y2 + 8;
    }) || null;
  }

  function pintarSeleccion() {
    if (!trazos().includes(elegido)) elegido = null;
    const barra = raiz.querySelector(".pz-sel");
    barra.hidden = !elegido;
    if (!elegido) return;
    const [dx, dy] = desplazado();
    const [x1, y1, x2, y2] = caja(elegido);
    const izq = x1 - dx - 8, arriba = y1 - dy - 8, der = x2 - dx + 8, abajo = y2 - dy + 8;
    g.save();
    g.strokeStyle = "#7c5cff";
    g.lineWidth = 2;
    g.setLineDash([6, 5]);
    g.strokeRect(izq, arriba, der - izq, abajo - arriba);
    g.setLineDash([]);
    g.fillStyle = "#fff";
    g.beginPath();
    g.rect(der - 7, abajo - 7, 14, 14);                     // agarradera para cambiar el tamaño
    g.fill();
    g.stroke();
    g.restore();
    barra.style.left = `${Math.max(8, Math.min(izq, innerWidth - 150))}px`;
    barra.style.top = `${Math.max(8, arriba > 56 ? arriba - 50 : abajo + 12)}px`;
  }

  // Escala un objeto desde un punto fijo; «base» es la copia de cómo estaba al empezar.
  function escalar(t, base, factor, [ax, ay]) {
    let f = factor;
    if (t.tipo === "texto" || SELLOS[t.tipo]) f = Math.max(.4, Math.min(8, (base.escala || 1) * factor)) / (base.escala || 1);
    else {
      const [x1, y1, x2, y2] = caja(base);
      f = Math.max(f, 12 / Math.max(x2 - x1, y2 - y1, 1));
    }
    t.escala = (base.escala || 1) * f;
    t.puntos = base.puntos.map(([x, y]) => [ax + (x - ax) * f, ay + (y - ay) * f]);
  }

  function cambiarTamano(factor) {
    if (!elegido) return;
    recordar();
    const [x1, y1, x2, y2] = caja(elegido);
    escalar(elegido, structuredClone(elegido), factor, [(x1 + x2) / 2, (y1 + y2) / 2]);
    alFondoDeLaLista(elegido);
    pintar();
  }

  function borrarElegido() {
    if (!elegido) return;
    recordar();
    trazos().splice(trazos().indexOf(elegido), 1);
    pintar();
  }

  // Lo que se transforma pasa al final, para que un borrado anterior no lo tape en su sitio nuevo.
  function alFondoDeLaLista(t) {
    const lista = trazos();
    lista.push(...lista.splice(lista.indexOf(t), 1));
  }

  // Deshacer: antes de cada cambio se guarda cómo estaba la lista.
  const historia = { pagina: [], tablero: [] };
  const pasado = () => historia[tablero ? "tablero" : "pagina"];
  function recordar() {
    pasado().push(structuredClone(trazos()));
    if (pasado().length > 80) pasado().shift();
  }
  function deshacer() {
    const antes = pasado().pop();
    if (!antes) return;
    trazos().splice(0, trazos().length, ...antes);
    elegido = null;
    pintar();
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
  const esControl = e => !!e.target.closest?.("header, .pz-barra, .pz-sel, #mc-menu, #mc-abrir, input, textarea, select, button, a, summary, label, iframe, [role=button], [data-rama], h2[tabindex]");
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
    if (guardar && campo.value.trim()) recordar(), trazos().push({ tipo: "texto", color: tono, texto: campo.value, puntos: [punto] });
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
    if (herramienta === "elegir") {
      const p = [e.clientX + dx, e.clientY + dy];
      const c = elegido && caja(elegido);
      const enAgarradera = c && Math.hypot(p[0] - c[2] - 8, p[1] - c[3] - 8) < 16;
      if (!enAgarradera) elegido = tocado(p);
      if (elegido) {
        lienzo.setPointerCapture(e.pointerId);
        gesto = { agrandar: !!enAgarradera, desde: p, base: structuredClone(elegido), caja: caja(elegido), hecho: false };
      }
      pintar();
      return;
    }
    const trazo = { tipo: herramienta, color, puntos: [[e.clientX + dx, e.clientY + dy]] };
    recordar();
    trazos().push(trazo);
    if (!SELLOS[herramienta]) {                             // los sellos se ponen con un solo clic
      lienzo.setPointerCapture(e.pointerId);
      actual = trazo;
    }
    pintar();
  });
  lienzo.addEventListener("pointermove", e => {
    const [dx, dy] = desplazado();
    if (gesto) {
      const p = [e.clientX + dx, e.clientY + dy];
      if (!gesto.hecho) {
        if (Math.hypot(p[0] - gesto.desde[0], p[1] - gesto.desde[1]) < 3) return;
        recordar();
        alFondoDeLaLista(elegido);
        gesto.hecho = true;
      }
      if (gesto.agrandar) {
        const [x1, y1, x2, y2] = gesto.caja;
        escalar(elegido, gesto.base, Math.hypot(p[0] - x1, p[1] - y1) / Math.max(1, Math.hypot(x2 - x1, y2 - y1)), [x1, y1]);
      } else {
        elegido.puntos = gesto.base.puntos.map(([x, y]) => [x + p[0] - gesto.desde[0], y + p[1] - gesto.desde[1]]);
      }
      pintar();
      return;
    }
    if (!actual) return;
    const punto = [e.clientX + dx, e.clientY + dy];
    if (FIGURAS.includes(actual.tipo)) actual.puntos[1] = punto;
    else actual.puntos.push(punto);
    pintar();
  });
  const soltar = () => { actual = gesto = null; };
  raiz.querySelector(".pz-sel").addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    const f = Number(b.dataset.t);
    f ? cambiarTamano(f) : borrarElegido();
    b.blur();
  });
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
    actual = gesto = elegido = null;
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
    gesto = elegido = null;
    if (tablero && herramienta === "mouse") herramienta = "lapiz";
    actual = null;
    marcar();
  }

  const ACCIONES = {
    figuras() { mostrarFiguras(desplegable.hidden); },
    fondos() { mostrarFondos(menuFondos.hidden); },
    deshacer() { fijarTexto(); deshacer(); },
    limpiar() { fijarTexto(false); if (trazos().length) recordar(); trazos().length = 0; pintar(); },
    cerrar() { abrir(false); },
  };

  raiz.querySelector(":scope > .pz-barra").addEventListener("click", e => {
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
    if (elegido && !SELLOS[elegido.tipo]) { recordar(); elegido.color = tono; }
    if (casilla) { casilla.tono = tono; casilla.campo.style.color = tinta(tono); casilla.campo.focus(); }
    if (["laser", "borrador", "bien", "mal", "mouse"].concat(elegido ? [] : ["elegir"]).includes(herramienta)) elegir("lapiz");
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
    else if (elegido && (tecla === "+" || tecla === "=")) cambiarTamano(1.25);
    else if (elegido && tecla === "-") cambiarTamano(.8);
    else if (elegido && (tecla === "DELETE" || tecla === "BACKSPACE")) borrarElegido();
    else if (elegido && tecla === "ESCAPE") { elegido = null; pintar(); }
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
  window.addEventListener("hashchange", () => { fijarTexto(false); trazosPagina = []; historia.pagina = []; elegido = gesto = null; if (!raiz.hidden) pintar(); });
})();
