(() => {
  const unidades = window.UNIDADES;
  const contenido = document.getElementById("contenido");
  const menu = document.getElementById("menu");
  const COLORES = ["#e8590c", "#1c7ed6", "#2f9e44", "#9c36b5", "#d6336c", "#0c8599"];
  const CLAVE = "resumen-html-hechas";

  const leer = () => { try { return new Set(JSON.parse(localStorage.getItem(CLAVE)) || []); } catch { return new Set(); } };
  const hechas = leer();
  const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify([...hechas])); } catch { /* sin almacenamiento */ } };

  const escapar = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const texto = t => escapar(t).replace(/`([^`]+)`/g, "<code>$1</code>");

  const HTML_P = /(?<c><!--[\s\S]*?-->)|(?<s>"[^"\n]*")|(?<k><!DOCTYPE|<\/?[\w-]+|\/?>)|(?<t>\b[\w-]+(?==))/g;
  const CSS_P = /(?<c>\/\*[\s\S]*?\*\/)|(?<s>"[^"\n]*"|'[^'\n]*')|(?<k>@[\w-]+)|(?<t>(?<=(?:^|[{;])[ \t]*)-{0,2}[a-z][\w-]*(?=\s*:[^{}]*(?:;|\}|$)))|(?<n>#[0-9a-fA-F]{3,8}\b|(?<![\w-])-?\d*\.?\d+(?:px|rem|em|%|ms|s|vw|vh|fr|deg|ch|lh)?(?![\w-]))/gm;
  const colorear = codigo => pintar(codigo, /^\s*</.test(codigo) ? HTML_P : CSS_P);

  // Colorea con una expresión cuyos grupos se llaman como la clase CSS: c, s, k, t, n
  function pintar(codigo, patron) {
    let html = "", fin = 0;
    for (const m of codigo.matchAll(patron)) {
      const clase = Object.keys(m.groups).find(g => m.groups[g] !== undefined);
      html += escapar(codigo.slice(fin, m.index)) + `<span class="${clase}">${escapar(m[0])}</span>`;
      fin = m.index + m[0].length;
    }
    return html + escapar(codigo.slice(fin));
  }
  const SQL = /(?<c>--[^\n]*|\/\*[\s\S]*?\*\/)|(?<s>'(?:''|[^'\n])*')|\b(?<t>INT|INTEGER|BIGINT|VARCHAR|CHAR|TEXT|DECIMAL|DOUBLE|FLOAT|BOOLEAN|DATE|DATETIME|TIMESTAMP|TIME|ENUM)\b|\b(?<k>ADD|ALTER|AND|AS|ASC|AUTO_INCREMENT|BY|CHARACTER|CHECK|COLUMN|CONSTRAINT|CREATE|DATABASE|DEFAULT|DELETE|DESC|DROP|EXISTS|FOREIGN|FROM|GROUP|IF|IGNORE|IN|INDEX|INSERT|INTO|IS|JOIN|KEY|LEFT|LIMIT|NAMES|NOT|NULL|ON|OR|ORDER|PRIMARY|REFERENCES|SELECT|SET|TABLE|UNIQUE|UPDATE|USE|VALUES|WHERE)\b|\b(?<n>\d+(?:\.\d+)?)\b/gi;
  const XML = /(?<c><!--[\s\S]*?-->)|(?<s>"[^"\n]*")|(?<k><\/?[\w.:-]+|<\?xml|\/?>|\?>)|(?<t>\b[\w:-]+(?==))/g;
  const resaltar = (nombre, t) => /\.(html|css)$/.test(nombre) ? colorear(t) : escapar(t);

  const documento = (html, css) => /^\s*<!DOCTYPE/i.test(html)
    ? html.replace("</head>", `<style>${css}</style></head>`)
    : `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>body{font-family:system-ui,sans-serif;margin:10px;color:#1f2937;background:#fff}</style><style>${css}</style></head><body>${html}</body></html>`;

  /* La vista en vivo: cada .demo guarda su página aquí hasta que se ve. */
  const paginas = [];
  const ANCHOS = [[0, "↔️ Ajustado"], [400, "📱 400"], [800, "📟 800"], [1200, "🖥️ 1200"]];
  function demo(doc, { base = "", titulo = "👁️ Así se ve", alto = 0, anchos = true } = {}) {
    // sin scripts en la vista; la base permite cargar las imágenes y hojas de cada carpeta
    const cabeza = `<meta http-equiv="Content-Security-Policy" content="script-src 'none'">` + (base ? `<base href="${new URL(base, location.href).href}">` : "");
    const i = paginas.push(/<head[^>]*>/i.test(doc) ? doc.replace(/<head[^>]*>/i, m => m + cabeza) : cabeza + doc) - 1;
    return `<div class="demo" data-doc="${i}" data-alto="${alto}" data-ancho="0">
      <div class="demo-barra"><span class="rotulo">${titulo}</span>
        ${anchos ? ANCHOS.map(([a, t]) => `<button type="button" data-ancho-ver="${a}" aria-pressed="${a === 0}">${t}</button>`).join("") : ""}
        <button type="button" data-reiniciar title="Volver a cargar">↺</button></div>
      <div class="demo-marco"><iframe title="Vista del resultado"></iframe></div></div>`;
  }
  function medir(caja) {
    const marco = caja.querySelector(".demo-marco"), f = marco.firstElementChild, d = f.contentDocument;
    if (!d || !d.body || !marco.clientWidth) return;
    const ancho = Number(caja.dataset.ancho) || marco.clientWidth, escala = Math.min(1, marco.clientWidth / ancho);
    f.style.width = `${ancho}px`;
    let alto = Number(caja.dataset.alto);
    if (!alto) {
      f.style.height = "240px";                       // alto de referencia para vh
      const fin = Math.max(d.body.getBoundingClientRect().bottom + 12, d.body.scrollHeight);
      alto = Math.min(560, Math.max(90, Math.ceil(fin)));
    }
    f.style.height = `${alto}px`;
    f.style.transform = `scale(${escala})`;
    marco.style.height = `${Math.ceil(alto * escala)}px`;
  }
  function cargar(caja) {
    const f = caja.querySelector("iframe");
    f.onload = () => {
      const d = f.contentDocument;
      d.addEventListener("click", e => {              // los enlaces no sacan de la vista
        const a = e.target.closest("a[href]");
        if (!a) return;
        e.preventDefault();
        const h = a.getAttribute("href");
        if (h.startsWith("#")) d.scrollingElement.scrollTop = h.length > 1 ? (d.getElementById(h.slice(1))?.offsetTop ?? 0) : 0;
      });
      d.addEventListener("submit", e => e.preventDefault());
      medir(caja);
      d.querySelectorAll("img").forEach(img => img.addEventListener("load", () => medir(caja)));
    };
    f.srcdoc = paginas[caja.dataset.doc];
  }
  function montarVistas() {
    contenido.querySelectorAll(".demo:not([data-lista])").forEach(c => {
      if (!c.offsetParent) return;                    // oculta: se carga al abrirla
      c.dataset.lista = "1";
      cargar(c);
    });
  }
  document.addEventListener("toggle", () => montarVistas(), true);
  window.addEventListener("resize", () => contenido.querySelectorAll(".demo[data-lista]").forEach(medir));

  const bloqueCodigo = (html, css) =>
    (html ? `<p class="rotulo">🧱 HTML</p><pre>${colorear(html)}</pre>` : "") + (css ? `<p class="rotulo">🎨 CSS</p><pre>${colorear(css)}</pre>` : "");

  const figura = svg => svg ? `
    <div class="figura" data-zoom="1">
      <div class="figura-barra">
        <span class="rotulo">📐 Diagrama de clases</span>
        <button type="button" data-ver aria-expanded="false">👁️ Mostrar</button>
        <span class="zoom" hidden>
          <button type="button" data-escala="-1" aria-label="Alejar" title="Alejar">➖</button>
          <output>100%</output>
          <button type="button" data-escala="1" aria-label="Acercar" title="Acercar">➕</button>
          <button type="button" data-escala="0" title="Volver al tamaño pequeño">↺</button>
        </span>
      </div>
      <div class="uml" hidden style="--ancho:${svg.match(/width="(\d+)"/)[1]}">${svg}</div>
    </div>` : "";

  function accionDiagrama(boton) {
    const fig = boton.closest(".figura");
    const lienzo = fig.querySelector(".uml");
    if (boton.hasAttribute("data-ver")) {
      lienzo.hidden = !lienzo.hidden;
      fig.querySelector(".zoom").hidden = lienzo.hidden;
      boton.textContent = lienzo.hidden ? "👁️ Mostrar" : "🙈 Ocultar";
      boton.setAttribute("aria-expanded", !lienzo.hidden);
      return;
    }
    const paso = Number(boton.dataset.escala);
    const zoom = paso ? Math.min(3, Math.max(.6, Number(fig.dataset.zoom) * (paso > 0 ? 1.25 : .8))) : 1;
    fig.dataset.zoom = zoom;
    lienzo.style.setProperty("--zoom", zoom);
    lienzo.classList.toggle("ampliado", zoom > 1);
    fig.querySelector("output").textContent = `${Math.round(zoom * 100)}%`;
  }
  const nombreCompleto = (u, i) => {
    if (!u.completos) return "";
    const [ingles, espanol] = u.completos[i];
    return `<span class="completo"><strong>${espanol}</strong><em lang="en">${ingles}</em></span>`;
  };

  const modal = document.getElementById("modal");
  const APARTADOS = ["📘 ¿Qué es?", "🎯 ¿Para qué sirve?", "✅ ¿Por qué usarlo?", "⚠️ Ojo con esto"];

  function verTablas(u) {
    const R = u.referencia;
    modal.className = "ancho";
    modal.style.setProperty("--c", "#2f9e44");
    modal.innerHTML = `
      <div class="modal-titulo">
        <h2 id="modal-titulo">📊 ${R.titulo}</h2>
        <button type="button" data-cerrar-modal aria-label="Cerrar">✖</button>
      </div>
      ${R.tablas.map(t => `<h3>${t.titulo}</h3><div class="tabla-md"><table><thead><tr>${t.cabeceras.map(c => `<th>${c}</th>`).join("")}</tr></thead>
        <tbody>${t.filas.map(f => `<tr>${f.map((c, i) => `<td>${i ? escapar(c) : `<code>${escapar(c)}</code>`}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`).join("")}
      <div class="botones"><button type="button" class="principal" data-cerrar-modal>Entendido</button></div>`;
    modal.showModal();
    modal.scrollTop = 0;
  }

  function verMas(u, i) {        // i === null: la unidad completa
    const rama = i === null ? null : u.ramas[i];
    const titulo = rama ? rama[0] : `${u.emoji} ${u.titulo}`;
    const mas = rama ? u.conceptos[i].mas : u.mas;
    modal.style.setProperty("--c", rama ? COLORES[i % 6] : "#e8590c");
    modal.innerHTML = `
      <div class="modal-titulo">
        <h2 id="modal-titulo">${texto(titulo)}</h2>
        <button type="button" data-cerrar-modal aria-label="Cerrar">✖</button>
      </div>
      ${rama ? nombreCompleto(u, i) : ""}
      ${mas.map((t, k) => `<h3>${APARTADOS[k]}</h3><p>${texto(t)}</p>`).join("")}
      ${rama ? `<details class="ver-hojas"><summary>🌿 Explicación de cada subnodo</summary><ul class="hojas">${rama[1].map((h, k) => `<li><b>${escapar(h)}</b><span>${texto(u.conceptos[i].hojas[k])}</span></li>`).join("")}</ul></details>` : ""}
      <div class="botones"><button type="button" class="principal" data-cerrar-modal>Entendido</button></div>`;
    modal.showModal();
    modal.scrollTop = 0;
  }

  const botonCodigo = cual => `<button type="button" class="mas" data-codigo="${cual}" aria-haspopup="dialog">🧩 Explicar código</button>`;

  function explicar(u, cual) {      // cual: ejemplo, solucion, c<rama> o m<rama>
    const i = Number(cual.slice(1));
    const [titulo, puntos] = cual === "ejemplo" ? ["Ejemplo completo", u.explica]
      : cual === "solucion" ? ["Solución del ejercicio", u.explica_solucion]
      : cual[0] === "c" ? [u.ramas[i][0], u.conceptos[i].explica]
      : [`${u.ramas[i][0]} · No cumple`, u.conceptos[i].mal.explica];
    abrirPuntos(titulo, puntos);
  }

  function abrirPuntos(titulo, puntos) {
    modal.style.setProperty("--c", "#1c7ed6");
    modal.innerHTML = `
      <div class="modal-titulo">
        <h2 id="modal-titulo">🧩 El código: ${texto(titulo)}</h2>
        <button type="button" data-cerrar-modal aria-label="Cerrar">✖</button>
      </div>
      <ol class="puntos">${puntos.map(t => `<li>${texto(t)}</li>`).join("")}</ol>
      <div class="botones"><button type="button" class="principal" data-cerrar-modal>Entendido</button></div>`;
    modal.showModal();
    modal.scrollTop = 0;
  }

  function cuerpoConcepto(c, i) {
    return `
      ${demo(documento(c.html, c.css))}
      ${bloqueCodigo(c.html, c.css)}
      <p class="ayuda">Archivo: <code>${c.archivo}</code>. Cambiá un valor, guardá y recargá el navegador.</p>
      <div class="botones"><button type="button" data-copiar="bien">📋 Copiar este ejemplo</button> ${botonCodigo("c" + i)}</div>`;
  }

  // Iconos del índice y de Preguntas: un emoji sobrio por tipo de entrada, el mismo para todos los temas
  const EMOJIS = { tema: "📘", pregunta: "💬", mapa: "🧭", proyecto: "📁", algoritmo: "🧩", lista: "📋", numero: "🔢", azar: "🔀", jugar: "▶️" };
  const icono = k => `<span class="ico" aria-hidden="true">${EMOJIS[k]}</span>`;

  function pintarMenu(actual) {
    menu.innerHTML = `<a href="#inicio" class="${actual ? "" : "activa"}">${icono("mapa")} Mapa del curso</a>` +
      unidades.map(u => `<a href="#u${u.n}" class="${u.n === actual ? "activa" : ""} ${hechas.has(u.n) ? "hecha" : ""}">${icono("tema")} ${u.n}. ${escapar(u.titulo)}</a>`).join("") +
      `<a href="#retos" class="${actual === "retos" ? "activa" : ""}">${icono("algoritmo")} Retos clásicos (${(window.RETOS || []).length})</a>` +
      `<a href="#preguntas" class="${actual === "preguntas" ? "activa" : ""}">${icono("pregunta")} Preguntas (${(window.PREGUNTAS || []).length})</a>` +
      `<a href="#mini" class="${actual === "mini" ? "activa" : ""}">${icono("proyecto")} Mini proyecto (1 hora)</a>` +
      `<a href="#proyecto" class="${actual === "proyecto" ? "activa" : ""}">${icono("proyecto")} Proyecto final</a>`;
    document.getElementById("relleno").style.width = `${hechas.size / unidades.length * 100}%`;
    document.getElementById("conteo").textContent = `${hechas.size}/${unidades.length}`;
  }

  function inicio() {
    contenido.innerHTML = `
      <section class="bloque">
        <h1>🌐 HTML y CSS en 8 unidades</h1>
        <p class="frase">Mapa, idea clave, ejemplo, ejercicio, ejercicios propuestos y taller. Hacé clic en una unidad del mapa para empezar.</p>
        <div class="mapa">${window.MAPA_CURSO}</div>
      </section>
      <section class="bloque">
        <h2>Cómo estudiar cada unidad</h2>
        <p>El ejemplo, el mini reto y el ejercicio empiezan cerrados: abrilos a medida que avances.</p>
        <ol>
          <li><b>Mirá el mapa</b> y tocá cada rama para ver un ejemplo de ese concepto.</li>
          <li><b>Mirá</b> el ejemplo completo en vivo y probá los anchos de pantalla.</li>
          <li><b>Respondé</b> el mini reto.</li>
          <li><b>Escribí</b> el ejercicio aquí mismo, mirá cómo queda y comprobalo.</li>
        </ol>
      </section>`;
  }

  async function copiar(boton, codigo) {
    try {
      await navigator.clipboard.writeText(codigo);
      boton.textContent = "✔ Copiado";
    } catch {
      boton.textContent = "Seleccioná el código y usá Ctrl+C";
    }
  }

  const NIVELES = { "🟢": ["basico", "Básico"], "🟡": ["intermedio", "Intermedio"], "🔴": ["avanzado", "Avanzado"], "🏆": ["desafio", "Desafío"] };
  const CLAVE_EJ = "resumen-html-ejercicios";
  const leerEj = () => { try { return new Set(JSON.parse(localStorage.getItem(CLAVE_EJ)) || []); } catch { return new Set(); } };
  const resueltos = leerEj();
  const guardarEj = () => { try { localStorage.setItem(CLAVE_EJ, JSON.stringify([...resueltos])); } catch { /* sin almacenamiento */ } };

  function solucionPasos(md, enun) {
    const pasos = window.mdPasos(md);
    return `
      <div class="sol${enun ? " enun" : ""}" data-total="${pasos.length}" data-inicio="${enun ? 1 : 0}">
        <div class="sol-barra">
          <span class="sol-cuenta" aria-live="polite"></span>
          <div class="sol-prog"><i></i></div>
        </div>
        <div class="sol-botones">
          <button type="button" class="principal" data-sol="sig"></button>
          <button type="button" data-sol="ant">↩️ Ocultar el último</button>
          <button type="button" data-sol="todo">📖 Mostrar todo</button>
          <button type="button" data-sol="nada">🙈 Ocultar todo</button>
        </div>
        <ol class="sol-pasos">
          ${pasos.map((p, i) => `
          <li class="paso-sol bloqueado" data-i="${i}">
            <button type="button" class="paso-cab" data-sol="paso" aria-expanded="false">
              <span class="num">${i + 1}</span>
              <span class="paso-titulo" data-titulo="${escapar(p.titulo)}">🔒 Paso ${i + 1}</span>
              <span class="plegar" aria-hidden="true"></span>
            </button>
            <div class="paso-cuerpo md">${window.mdAHtml(p.md, colorear)}</div>
          </li>`).join("")}
        </ol>
      </div>`;
  }

  let mermaidListo = false;
  function dibujarDiagramas() {      // solo los que están a la vista: oculto, Mermaid no puede medirlos
    if (!window.mermaid) return;
    if (!mermaidListo) { window.mermaid.initialize({ startOnLoad: false, theme: "neutral", securityLevel: "strict" }); mermaidListo = true; }
    const nodos = [...contenido.querySelectorAll("pre.mermaid:not([data-processed])")].filter(n => n.offsetParent !== null);
    if (nodos.length) window.mermaid.run({ nodes: nodos }).catch(() => {});
  }
  document.addEventListener("toggle", () => dibujarDiagramas(), true);

  function pintarSolucion(sol, hasta, enfocar) {   // hasta: cuántos pasos quedan a la vista
    const pasos = [...sol.querySelectorAll(".paso-sol")];
    pasos.forEach((li, i) => {
      const visible = i < hasta, t = li.querySelector(".paso-titulo");
      if (visible === !li.classList.contains("bloqueado")) return;   // sin cambio
      li.classList.toggle("bloqueado", !visible);
      li.classList.remove("plegado");
      li.querySelector(".paso-cab").setAttribute("aria-expanded", visible);
      t.textContent = visible ? t.dataset.titulo : `🔒 Paso ${i + 1}`;
    });
    sol.dataset.hasta = hasta;
    const total = pasos.length;
    sol.querySelector(".sol-cuenta").textContent = hasta ? `Vas en el paso ${hasta} de ${total}` : `${total} pasos · todavía ocultos`;
    sol.querySelector(".sol-prog i").style.width = `${hasta / total * 100}%`;
    const sig = sol.querySelector('[data-sol="sig"]');
    sig.textContent = hasta === 0 ? "👀 Ver el primer paso" : hasta < total ? `➡️ Siguiente paso (${hasta + 1} de ${total})` : sol.classList.contains("enun") ? "✔ Enunciado completo" : "🎉 ¡Solución completa!";
    sig.disabled = hasta >= total;
    sol.querySelector('[data-sol="ant"]').disabled = hasta === 0;
    sol.querySelector('[data-sol="nada"]').disabled = hasta === 0;
    sol.querySelector('[data-sol="todo"]').disabled = hasta >= total;
    dibujarDiagramas();
    if (enfocar && hasta) pasos[hasta - 1].scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function accionSolucion(boton) {
    const sol = boton.closest(".sol"), hasta = Number(sol.dataset.hasta || 0), total = Number(sol.dataset.total);
    const que = boton.dataset.sol;
    if (que === "paso") {                                  // clic en un paso: plegar/desplegar, o revelar si es el siguiente
      const li = boton.closest(".paso-sol");
      if (li.classList.contains("bloqueado")) { if (Number(li.dataset.i) === hasta) pintarSolucion(sol, hasta + 1, true); return; }
      const plegado = li.classList.toggle("plegado");
      boton.setAttribute("aria-expanded", !plegado);
      return;
    }
    pintarSolucion(sol, que === "sig" ? Math.min(total, hasta + 1) : que === "ant" ? Math.max(0, hasta - 1) : que === "todo" ? total : 0, que === "sig" || que === "todo");
  }

  const TIPOS = [[/objetivo|qué vas a hacer/i, "meta"], [/código|ejemplo|partida/i, "codigo"], [/contexto|situación|problema/i, "contexto"],
                 [/pasos/i, "pasos"], [/caso|salida|bien/i, "casos"], [/restricc/i, "limites"]];
  function enunciadoSecciones(md) {   // cada «### título» se pinta como una tarjeta con su color
    const partes = [];
    let dentro = false;
    for (const l of md.split("\n")) {
      if (l.startsWith("```")) dentro = !dentro;
      if (!dentro && l.startsWith("### ")) partes.push({ t: l.slice(4).trim(), c: [] });
      else if (partes.length) partes[partes.length - 1].c.push(l);
      else partes.push({ t: "", c: [l] });
    }
    return partes.map(p => {
      const tipo = (TIPOS.find(([re]) => re.test(p.t)) || [0, "otro"])[1];
      return `<section class="sec sec-${tipo}">${p.t ? `<h3>${texto(p.t)}</h3>` : ""}<div class="md">${window.mdAHtml(p.c.join("\n"), colorear)}</div></section>`;
    }).join("");
  }

  const verPagina = (titulo, v) => `<details class="ver-pagina"><summary>${titulo}: <code>${v.archivo.split("/").pop()}</code></summary>
    ${demo(v.doc, { base: v.base })}<p class="ayuda">Archivo: <code>${v.archivo}</code></p><pre>${colorear(v.doc)}</pre></details>`;

  function propuesto(e, taller, id, directo) {   // enunciado visible; la solución queda oculta hasta que se pida
    const [emoji, ...resto] = e.titulo.split(" ");
    const [nivel, etiqueta] = taller ? ["taller", "Taller"] : NIVELES[emoji] || ["basico", "Básico"];
    const m = resto.join(" ").match(/^(.*?)\s+—\s+(.*)$/);
    const nombre = m ? m[2] : resto.join(" ");
    const numero = m ? m[1].replace(/^\D+/, "") : "";
    const cabecera = `
          <span class="chip">${emoji} ${etiqueta}${numero && !taller ? " " + numero : ""}</span>
          <span class="nombre">${texto(nombre)}</span>
          <span class="visto" aria-label="Resuelto">✔</span>`;
    const cuerpo = `
        <div class="cuerpo">
          <div class="enunciado">${enunciadoSecciones(e.enunciado)}</div>
          ${(e.inicial || []).map(v => verPagina("📂 Página de partida", v)).join("")}
          ${e.vista && !taller ? demo(documento(e.vista.html, e.vista.css), { titulo: "🎯 Resultado esperado" }) : ""}
          <details class="solucion-oculta">
            <summary>🔒 Ver la solución paso a paso</summary>
            <p class="ayuda">Intentalo primero. Después destapá un paso a la vez y compará con lo tuyo.</p>
            ${solucionPasos(e.solucion, false)}
            ${(e.final || []).map(v => verPagina("👁️ Resultado final", v)).join("")}
            ${e.vista && taller ? `<details class="ver-pagina"><summary>👁️ Ver cómo queda el ejemplo</summary>${demo(documento(e.vista.html, e.vista.css))}</details>` : ""}
          </details>
          <label class="resolvi"><input type="checkbox" data-resuelto="${id}"> ✅ Ya lo resolví</label>
        </div>`;
    if (directo) return `<div class="propuesto ${nivel} directo" data-nivel="${nivel}" data-id="${id}"${directo === "oculto" ? " hidden" : ""} role="tabpanel"><div class="titulo-directo">${cabecera}</div>${cuerpo}</div>`;
    return `
      <details class="propuesto ${nivel}" data-nivel="${nivel}" data-id="${id}">
        <summary>
          ${cabecera}
        </summary>
        ${cuerpo}
      </details>`;
  }

  function practica(u) {
    const d = window.EJERCICIOS && window.EJERCICIOS[u.n];
    if (!d) return "";
    const n = d.ejercicios.length;
    const conteo = {};
    d.ejercicios.forEach(e => { const k = (NIVELES[[...e.titulo][0]] || ["basico"])[0]; conteo[k] = (conteo[k] || 0) + 1; });
    const filtros = [["todos", "Todos", n], ...Object.values(NIVELES).filter(([k]) => conteo[k]).map(([k, t]) => [k, t, conteo[k]])];
    return `
      <details class="bloque paso-plegable" id="paso-ejercicios">
        <summary><h2>📝 Ejercicios <small id="avance-ej">(${n})</small></h2></summary>
        <p>Intentá cada uno por tu cuenta. El enunciado se abre al tocarlo; la <b>solución</b> se destapa paso a paso y solo cuando vos quieras.</p>
        <div class="filtros" role="group" aria-label="Filtrar por nivel">
          ${filtros.map(([k, t, c], i) => `<button type="button" class="filtro" data-filtro="${k}" aria-pressed="${i === 0}">${t} <span>${c}</span></button>`).join("")}
        </div>
        ${d.ejercicios.map((e, i) => propuesto(e, false, `${u.n}-e${i}`)).join("")}
        <p class="avanzar"><button type="button" class="principal" data-abrir="paso-taller">🛠️ Seguir con el taller ↓</button></p>
      </details>
      <details class="bloque paso-plegable" id="paso-taller">
        <summary><h2>🛠️ Taller${d.talleres.length > 1 ? "es" : ""}</h2></summary>
        <p>Un trabajo más largo para hacer en tu computador: seguí los pasos y compará con los criterios. La solución completa también se destapa paso a paso.</p>
        ${d.talleres.length > 1 ? `<div class="pestanas" role="tablist">${d.talleres.map((t, i) => `<button type="button" role="tab" data-pestana="${i}" aria-selected="${i === 0}">${texto(t.titulo.replace(/^\S+\s+/, "").replace(/\s+—.*$/, ""))}<small>${texto((t.titulo.match(/—\s*(.*)$/) || [, ""])[1])}</small></button>`).join("")}</div>` : ""}
        ${d.talleres.map((t, i) => propuesto(t, true, `${u.n}-t${i}`, i === 0 ? "visible" : "oculto")).join("")}
      </details>`;
  }

  function avanceEjercicios() {
    const cab = document.getElementById("avance-ej");
    if (!cab) return;
    const todos = contenido.querySelectorAll("#paso-ejercicios .propuesto");
    let hechos = 0;
    todos.forEach(d => { const ok = resueltos.has(d.dataset.id); d.classList.toggle("resuelto", ok); d.querySelector("[data-resuelto]").checked = ok; if (ok) hechos++; });
    cab.textContent = `(${hechos}/${todos.length} resueltos)`;
    contenido.querySelectorAll("#paso-taller .propuesto").forEach(d => { const ok = resueltos.has(d.dataset.id); d.classList.toggle("resuelto", ok); d.querySelector("[data-resuelto]").checked = ok; });
  }

  function conectarPractica() {
    contenido.querySelectorAll(".sol").forEach(sol => pintarSolucion(sol, Number(sol.dataset.inicio), false));
    avanceEjercicios();
    montarVistas();
  }

  function unidad(u) {
    contenido.innerHTML = `
      <section class="bloque">
        <h1>${u.emoji} ${u.n}. ${escapar(u.titulo)}</h1>
        <p class="frase">${texto(u.frase)}</p>
        <div class="analogia">💡 <b>Para explicarlo:</b> ${texto(u.analogia)}<br><button type="button" class="mas" data-mas="" aria-haspopup="dialog">📖 Ver más</button></div>
      </section>
      <section class="bloque">
        <h2>🧠 Mapa mental</h2>
        <div class="mapa">${u.svg}</div>
        <p class="ayuda">👆 Tocá una rama del mapa para ver la explicación y un ejemplo de ese concepto.</p>
        <div class="detalle" id="detalle" aria-live="polite" hidden></div>
      </section>
      <details class="bloque paso-plegable" id="paso-ejemplo">
        <summary><h2>💻 Ejemplo completo</h2></summary>
        <p>${texto(u.ejemplo_desc)}</p>
        <div class="botones">
          <button type="button" id="btn-copiar">📋 Copiar página completa</button>
          ${botonCodigo("ejemplo")}
        </div>
        ${demo(documento(u.ejemplo.html, u.ejemplo.css))}
        ${bloqueCodigo(u.ejemplo.html, u.ejemplo.css)}
        <p class="ayuda">Para cambiarlo y probar, abrí <code>${u.carpeta}/ejemplo.html</code>.</p>
        <p class="avanzar"><button type="button" class="principal" data-abrir="paso-reto">🎯 Seguir con el mini reto ↓</button></p>
      </details>
      <details class="bloque paso-plegable" id="paso-reto">
        <summary><h2>🎯 Mini reto</h2></summary>
        ${u.quiz.map((q, i) => `<div class="pregunta" data-pregunta="${i}"><p><b>${texto(q[0])}</b></p>${q[1].map((o, j) => `<button type="button" data-opcion="${j}">${texto(o)}</button>`).join("")}<p class="veredicto" aria-live="polite"></p></div>`).join("")}
        <p class="avanzar"><button type="button" class="principal" data-abrir="paso-ejercicio">✍️ Seguir con tu ejercicio ↓</button></p>
      </details>
      <details class="bloque paso-plegable" id="paso-ejercicio">
        <summary><h2>✍️ Tu ejercicio</h2></summary>
        <p>${texto(u.ejercicio)}</p>
        <p class="ayuda">Escribí aquí: la vista cambia mientras escribís. También podés trabajar en <code>${u.carpeta}/ejercicio.html</code>.</p>
        <div class="laboratorio web">
          <div>
            <label class="rotulo" for="ed-html">🧱 HTML</label><textarea id="ed-html" class="editor" spellcheck="false"></textarea>
            <label class="rotulo" for="ed-css">🎨 CSS</label><textarea id="ed-css" class="editor" spellcheck="false"></textarea>
          </div>
          <div>${demo(documento(u.inicio.html, u.inicio.css), { titulo: "👁️ Tu página" })}</div>
        </div>
        <div class="botones">
          <button type="button" class="principal" id="btn-comprobar">Comprobar</button>
          <button type="button" id="btn-pista">💡 Pista</button>
          <button type="button" id="btn-solucion">🔑 Solución</button>
          <button type="button" id="btn-restaurar">↺ Empezar de nuevo</button>
          <button type="button" id="btn-hecha"></button>
        </div>
        <p class="analogia" id="pista" hidden>${texto(u.pista)}</p>
        <ul class="revision" id="resultado" aria-live="polite"></ul>
        <div id="solucion" hidden>
          ${demo(documento(u.solucion.html, u.solucion.css), { titulo: "👁️ Resultado" })}
          ${bloqueCodigo(u.solucion.html, u.solucion.css)}
          <p>${botonCodigo("solucion")}</p>
        </div>
        <p class="avanzar"><button type="button" class="principal" data-abrir="paso-ejercicios">📝 Seguir con más ejercicios ↓</button></p>
      </details>
      ${practica(u)}
      <p class="avanzar"><a class="enlace-boton" href="#retos/${u.n}">🧩 Retos clásicos de esta unidad →</a></p>
      <p class="avanzar"><a class="enlace-boton" href="#preguntas/${u.n}">❓ Practicar las preguntas de esta unidad →</a></p>
      <p class="paso">
        <span>${u.n > 1 ? `<a href="#u${u.n - 1}">← Unidad ${u.n - 1}</a>` : ""}</span>
        <span>${u.n < unidades.length ? `<a href="#u${u.n + 1}">Unidad ${u.n + 1} →</a>` : `<a href="#mini">Mini proyecto →</a>`}</span>
      </p>`;
    conectar(u);
    conectarPractica();
    montarVistas();
  }

  function conectar(u) {
    const $ = id => document.getElementById(id);
    const mapa = contenido.querySelector(".mapa");

    let elegida = null;
    const partes = contenido.querySelectorAll("[data-rama]");
    const indice = el => el.dataset.rama;
    const resaltar = i => {
      elegida = elegida === i ? null : i;
      mapa.classList.toggle("enfocado", elegida !== null);
      partes.forEach(el => el.classList.toggle("elegida", indice(el) === elegida));
      mostrarConcepto();
    };
    const mostrarConcepto = () => {
      const panel = $("detalle");
      panel.hidden = elegida === null;
      if (panel.hidden) return;
      const rama = u.ramas[elegida], c = u.conceptos[elegida];
      panel.style.setProperty("--c", COLORES[elegida % 6]);
      panel.innerHTML = `
        <div class="detalle-titulo"><h3>🔎 ${texto(rama[0])}</h3><button type="button" data-cerrar aria-label="Cerrar ejemplo">✖</button></div>
        ${nombreCompleto(u, elegida)}
        <p>${texto(rama[2])}</p>
        <p><button type="button" class="mas" data-mas="${elegida}" aria-haspopup="dialog">📖 Ver más</button>
          ${elegida === 0 && u.referencia ? `<button type="button" class="mas" data-tablas aria-haspopup="dialog">${u.referencia.boton}</button>` : ""}</p>
        ${cuerpoConcepto(c, elegida)}`;
      panel.querySelector("[data-cerrar]").addEventListener("click", () => resaltar(elegida));
      panel.querySelectorAll("[data-copiar]").forEach(b => b.addEventListener("click",
        () => copiar(b, documento(c.html, c.css))));
      panel.querySelectorAll("[data-lado]").forEach(b => b.addEventListener("click", () => {
        panel.querySelectorAll("[data-lado]").forEach(x => x.setAttribute("aria-pressed", x === b));
        panel.querySelectorAll("[data-vista]").forEach(v => { v.hidden = v.dataset.vista !== b.dataset.lado; });
      }));
      montarVistas();
      // la vista se queda en el mapa: se ve la rama elegida y, debajo, lo que despliega
      mapa.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    partes.forEach(el => {
      el.addEventListener("click", e => { if (!e.target.closest("[data-mas]")) resaltar(indice(el)); });
      el.addEventListener("keydown", e => {
        if (e.target === el && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); resaltar(indice(el)); }
      });
    });

    $("btn-copiar").addEventListener("click", e => copiar(e.currentTarget, documento(u.ejemplo.html, u.ejemplo.css)));

    contenido.querySelectorAll(".pregunta").forEach(div => {
      const q = u.quiz[div.dataset.pregunta];
      div.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
        div.querySelectorAll("button").forEach(x => x.classList.remove("bien", "mal"));
        const ok = Number(b.dataset.opcion) === q[2];
        b.classList.add(ok ? "bien" : "mal");
        div.querySelector(".veredicto").innerHTML = ok ? `🎉 ¡Correcto! ${texto(q[3])}` : "🤔 Casi. Intentalo otra vez.";
      }));
    });

    for (const [boton, panel] of [["btn-pista", "pista"], ["btn-solucion", "solucion"]]) {
      $(boton).addEventListener("click", () => { $(panel).hidden = !$(panel).hidden; montarVistas(); });
    }

    const etiquetaHecha = () => { $("btn-hecha").textContent = hechas.has(u.n) ? "↺ Marcar como pendiente" : "🏁 Marcar unidad como lograda"; };
    const marcar = valor => {
      valor ? hechas.add(u.n) : hechas.delete(u.n);
      guardar();
      pintarMenu(u.n);
      etiquetaHecha();
    };
    etiquetaHecha();
    $("btn-hecha").addEventListener("click", () => marcar(!hechas.has(u.n)));

    /* Editor: se guarda lo escrito y se revisa sobre la página ya dibujada */
    const clave = `resumen-html-ed-${u.n}`;
    const caja = $("ed-html").closest(".laboratorio").querySelector(".demo");
    let guardado = null;
    try { guardado = JSON.parse(localStorage.getItem(clave)); } catch { /* sin almacenamiento */ }
    const ed = { html: $("ed-html"), css: $("ed-css") };
    const poner = v => { ed.html.value = v.html; ed.css.value = v.css; };
    const pintarMio = () => {
      paginas[caja.dataset.doc] = documento(ed.html.value, ed.css.value).replace("<head>", `<head><meta http-equiv="Content-Security-Policy" content="script-src 'none'">`);
      if (caja.dataset.lista) cargar(caja);
    };
    poner(guardado || u.inicio);
    pintarMio();
    let espera = null;
    Object.values(ed).forEach(t => t.addEventListener("input", () => {
      clearTimeout(espera);
      espera = setTimeout(() => {
        try { localStorage.setItem(clave, JSON.stringify({ html: ed.html.value, css: ed.css.value })); } catch { /* sin almacenamiento */ }
        $("resultado").innerHTML = "";
        pintarMio();
      }, 400);
    }));
    $("btn-restaurar").addEventListener("click", () => {
      try { localStorage.removeItem(clave); } catch { /* sin almacenamiento */ }
      poner(u.inicio); $("resultado").innerHTML = ""; pintarMio();
    });
    $("btn-comprobar").addEventListener("click", () => {
      const prueba = document.createElement("iframe");        // copia aparte, a 900px y fuera de la vista
      prueba.className = "prueba";
      prueba.onload = () => {
        const d = prueba.contentDocument, w = prueba.contentWindow;
        const filas = u.checks.map(([nombre, selector, propiedad, esperado]) => {
          const el = d.querySelectorAll(selector);
          let ok = false;
          if (propiedad === null) ok = el.length >= esperado;
          else if (el.length) {
            const estilo = w.getComputedStyle(el[0]);
            ok = propiedad === "columnas" ? estilo.gridTemplateColumns.split(" ").length === esperado : estilo.getPropertyValue(propiedad) === esperado;
          }
          return [nombre, ok];
        });
        prueba.remove();
        const bien = filas.every(f => f[1]);
        $("resultado").innerHTML = filas.map(([n, ok]) => `<li class="${ok ? "bien" : "mal"}">${ok ? "✅" : "❌"} ${texto(n)}</li>`).join("") +
          `<li><b>${bien ? "🎉 ¡Ejercicio logrado!" : "Revisá lo marcado con ❌ y volvé a comprobar."}</b></li>`;
        if (bien) marcar(true);
      };
      prueba.srcdoc = paginas[caja.dataset.doc];
      document.body.append(prueba);
    });
  }

  // Los dos proyectos comparten la misma página.
  const PROYECTOS = {
    mini: () => ({ P: window.MINI, capas: window.CAPAS_MINI, clave: "resumen-html-mini",
      titulo: window.MINI.titulo, intro: window.MINI.intro, corto: "Mini proyecto" }),
    proyecto: () => ({ P: window.PROYECTO, capas: window.CAPAS, clave: "resumen-html-proyecto",
      titulo: window.PROYECTO.titulo, intro: window.PROYECTO.intro, corto: "Proyecto final" }),
  };

  /* Árbol del proyecto con los archivos creados hasta un paso; los nuevos van resaltados. */
  function arbol(raiz, rutas, nuevas, modificadas = new Set()) {
    const base = {};
    rutas.forEach(r => {
      const partes = r.split("/");
      const nombre = partes.pop();
      partes.reduce((nodo, c) => nodo[c + "/"] ??= {}, base)[nombre] = nuevas.has(r) ? "nuevo" : modificadas.has(r) ? "cambiado" : false;
    });
    const lineas = [`📁 ${raiz}/`];
    const bajar = (nodo, margen) => Object.entries(nodo).forEach(([nombre, hijo], i, todos) => {
      const ultimo = i === todos.length - 1;
      // Las carpetas con una sola subcarpeta se juntan en una línea (src/main/java/...).
      while (typeof hijo === "object") {
        const dentro = Object.entries(hijo);
        if (dentro.length !== 1 || typeof dentro[0][1] !== "object") break;
        nombre += dentro[0][0];
        hijo = dentro[0][1];
      }
      const etiqueta = typeof hijo === "string" ? `<span class="${hijo}">${escapar(nombre)}  ← ${hijo === "nuevo" ? "nuevo" : "modificado"}</span>` : escapar(nombre);
      lineas.push(`${margen}${ultimo ? "└── " : "├── "}${etiqueta}`);
      if (typeof hijo === "object") bajar(hijo, margen + (ultimo ? "    " : "│   "));
    });
    bajar(base, "");
    return `<pre class="arbol">${lineas.join("\n")}</pre>`;
  }

  function proyecto(cual) {
    const { P, capas, clave, titulo, intro } = PROYECTOS[cual]();
    let marcas = [];
    try { marcas = JSON.parse(localStorage.getItem(clave)) || []; } catch { /* sin almacenamiento */ }
    const plegable = (titulo, cuerpo) => `<details class="bloque paso-plegable"><summary><h2>${titulo}</h2></summary>${cuerpo}</details>`;
    const copia = dato => `<button type="button" class="mas" data-copiar-de="${dato}">📋 Copiar</button>`;
    // Un desplegable por archivo, con el contenido completo.
    const archivo = (a, i, j) => {
      const corte = a.ruta.lastIndexOf("/");
      const carpeta = a.ruta.slice(0, corte + 1);
      const nombre = a.ruta.slice(corte + 1);
      const pinta = t => resaltar(nombre, t);
      const cuantas = m => a.lineas.filter(l => l[0] === m).length;
      const marca = a.estado === "cambiado" ? "✏️" : a.estado === "nuevo" ? "🆕" : "📄";
      const resumen = a.lineas ? ` <span class="marca cambia">se modifica: ${[["nuevo", "nuevas"], ["cambiado", "cambiadas"], ["quitada", "quitadas"]]
        .filter(([m]) => cuantas(m)).map(([m, t]) => `${cuantas(m)} ${t}`).join(" · ")}</span>` : a.estado === "nuevo" ? ` <span class="marca">archivo nuevo</span>` : "";
      const codigo = a.lineas
        ? `<pre class="cambios">${a.lineas.map(([m, t]) => `<span class="linea ${m}">${pinta(t)}\n</span>`).join("")}</pre>
           <p class="ayuda"><b>+</b> línea nueva · <b>~</b> línea cambiada · <b>−</b> línea que se quita. «Copiar» da el archivo completo ya actualizado.</p>`
        : `<pre>${pinta(a.codigo)}</pre>`;
      return `<details class="archivo"><summary>${marca} <code>${escapar(nombre)}</code>${resumen}</summary>
        <p class="ayuda">📁 Guardalo en <code>${carpeta ? escapar(carpeta) : "la raíz del proyecto"}</code> con el nombre <code>${escapar(nombre)}</code></p>
        ${codigo}
        <div class="botones">${copia(`a:${i}:${j}`)}
          <button type="button" class="mas" data-explica="${i}:${j}" aria-haspopup="dialog">🧩 Explicar código</button></div>
      </details>`;
    };
    const arbolDe = (p, i) => arbol(P.raiz, [...new Set(P.pasos.slice(0, i + 1).flatMap(x => x.rutas))],
      new Set(p.rutas.filter(r => !p.archivos.some(a => a.ruta === r && a.estado === "cambiado"))),
      new Set(p.archivos.filter(a => a.estado === "cambiado").map(a => a.ruta)));
    const paso = (p, i) => {
      const compila = p.compila_al_final;
      const orden = k => `<p class="orden-titulo">${escapar(p.ordenes[k].titulo)}</p><pre>${escapar(p.ordenes[k].codigo)}</pre><div class="botones">${copia(`o:${i}:${k}`)}</div>`;
      const opciones = p.opciones || [];   // caminos alternativos, en pestañas
      const enOpcion = campo => new Set(opciones.flatMap(o => o[campo]));
      const ordenes = p.ordenes.map((o, k) => k).filter(k => !enOpcion("ordenes").has(k)).map(orden).join("");
      const pestanas = !opciones.length ? "" : `<div class="caminos"><div class="pestanas" role="tablist">${opciones.map((o, n) => `<button type="button" role="tab" data-camino="${n}" aria-selected="${n === 0}">${escapar(o.titulo)}</button>`).join("")}</div>
        ${opciones.map((o, n) => `<div data-panel="${n}"${n ? " hidden" : ""}><p>${texto(o.idea)}</p>${o.archivos.map(j => archivo(p.archivos[j], i, j)).join("")}${o.ordenes.map(orden).join("")}</div>`).join("")}</div>`;
      const nota = p.nota ? `<p>✅ ${texto(p.nota)}</p>` : "";
      return plegable(`${p.icono} ${escapar(p.titulo)}`, `
        ${p.rutas.length && !P.simple ? (P.arbolVisible
          ? `<p class="ayuda">🌳 En <b class="verde">verde</b>, los archivos nuevos; en amarillo, los que modificás.</p>${arbolDe(p, i)}`
          : `<details class="ver-arbol"><summary>🌳 Cómo va quedando el proyecto</summary>${arbolDe(p, i)}</details>`) : ""}
        <p>${texto(p.idea)}</p>
        ${p.archivos.length > enOpcion("archivos").size ? `<p class="ayuda">${p.archivos.length - enOpcion("archivos").size === 1 ? "1 archivo" : `${p.archivos.length - enOpcion("archivos").size} archivos, créalos todos`}. Tocá cada uno para verlo y copiarlo.</p>` : ""}
        ${p.archivos.map((a, j) => enOpcion("archivos").has(j) ? "" : archivo(a, i, j)).join("")}
        ${p.vista ? demo(p.vista.doc, { base: p.vista.base, titulo: "👁️ Así va quedando" }) : ""}
        ${compila ? `${pestanas}${nota}${ordenes}` : `${ordenes}${pestanas}${nota}`}
        ${p.puntos.length ? `<ul>${p.puntos.map(x => `<li>${texto(x)}</li>`).join("")}</ul>` : ""}`);
    };
    contenido.innerHTML = `
      <section class="bloque">
        <h1>${escapar(titulo)}</h1>
        <p class="frase">${texto(P.objetivo)}</p>
        <p class="ayuda">${intro}</p>
      </section>
      ${plegable("🎯 Qué vas a construir", `<p><b>Páginas:</b></p><ol>${P.menu.map(t => `<li>${texto(t)}</li>`).join("")}</ol>
        <p><b>Reglas:</b></p><ul>${P.reglas.map(t => `<li>${texto(t)}</li>`).join("")}</ul>`)}
      ${plegable("🌳 Árbol completo y capas del proyecto", `${capas}<p>Todas las rutas se cuentan desde la carpeta <code>${P.raiz}</code>.</p>
        ${arbol(P.raiz, [...new Set(P.pasos.flatMap(p => p.rutas))], new Set())}`)}
      ${P.pasos.map(paso).join("")}
      ${plegable("✅ Verificación final", `<ul class="lista-marcar">${P.verifica.map((t, i) => `<li><label><input type="checkbox" data-marca="${i}" ${marcas.includes(i) ? "checked" : ""}> ${texto(t)}</label></li>`).join("")}</ul>`)}`;
    contenido.querySelectorAll("[data-marca]").forEach(caja => caja.addEventListener("change", () => {
      const puestas = [...contenido.querySelectorAll("[data-marca]:checked")].map(x => Number(x.dataset.marca));
      try { localStorage.setItem(clave, JSON.stringify(puestas)); } catch { /* sin almacenamiento */ }
    }));
    contenido.querySelectorAll("[data-copiar-de]").forEach(b => b.addEventListener("click", () => {
      const [tipo, i, j] = b.dataset.copiarDe.split(":");
      copiar(b, P.pasos[i][tipo === "a" ? "archivos" : "ordenes"][j].codigo);
    }));
    contenido.querySelectorAll("[data-explica]").forEach(b => b.addEventListener("click", () => {
      const [i, j] = b.dataset.explica.split(":");
      const a = P.pasos[i].archivos[j];
      abrirPuntos(a.ruta.split("/").pop(), a.explica);
    }));
  }

  /* ---------- ❓ Preguntas: cuestionarios por tema, al azar o completos ---------- */
  const TIPOS_P = { seleccion: "Selección", multiple: "Selección múltiple", abierta: "Abierta" };
  const barajar = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const enLineaMd = t => { const h = window.mdAHtml(t, colorear); return /^<p>.*<\/p>$/s.test(h) && h.indexOf("</p>") === h.length - 4 ? h.slice(3, -4) : h; };

  function preguntas(arg) {
    const banco = window.PREGUNTAS || [];
    const porUnidad = {};
    banco.forEach(q => porUnidad[q.u] = (porUnidad[q.u] || 0) + 1);
    const elegida = Number(arg) || 0;
    contenido.innerHTML = `
      <section class="bloque" id="preg-raiz">
        <h1>${icono("pregunta")} Preguntas</h1>
        <p class="frase">${banco.length} preguntas de las ${unidades.length} unidades, cada una con su respuesta. Creá un cuestionario a tu medida.</p>
        <div class="preg-config">
          <fieldset>
            <legend>${icono("tema")} Temas <button type="button" class="enlace" data-temas="todos">todos</button> · <button type="button" class="enlace" data-temas="ninguno">ninguno</button></legend>
            <div class="temas">
              ${unidades.map(u => `<label class="tema"><input type="checkbox" name="tema" value="${u.n}" ${!elegida || elegida === u.n ? "checked" : ""}> ${icono("tema")} ${u.n}. ${escapar(u.titulo)} <span>${porUnidad[u.n] || 0}</span></label>`).join("")}
            </div>
          </fieldset>
          <div class="preg-fila">
            <fieldset>
              <legend>${icono("lista")} Tipo</legend>
              ${Object.entries(TIPOS_P).map(([k, t]) => `<label><input type="checkbox" name="tipo" value="${k}" checked> ${t}</label>`).join("")}
            </fieldset>
            <fieldset>
              <legend>${icono("numero")} Cuántas</legend>
              <select id="preg-cuantas">${[5, 10, 15, 20, 30].map(n => `<option value="${n}" ${n === 10 ? "selected" : ""}>${n} preguntas</option>`).join("")}<option value="0">Todas las que coincidan</option></select>
            </fieldset>
            <fieldset>
              <legend>${icono("azar")} Orden</legend>
              <label><input type="radio" name="orden" value="azar" checked> Aleatorio</label>
              <label><input type="radio" name="orden" value="curso"> Como en el curso</label>
            </fieldset>
          </div>
          <p class="preg-cuenta" id="preg-cuenta" aria-live="polite"></p>
          <div class="botones">
            <button type="button" class="principal" id="preg-crear">${icono("jugar")} Crear cuestionario</button>
            <button type="button" id="preg-azar">${icono("azar")} 10 al azar de todo</button>
            <button type="button" id="preg-todas">${icono("lista")} Todas las preguntas</button>
          </div>
        </div>
      </section>
      <section id="preg-resultado"></section>`;
    const raiz = document.getElementById("preg-raiz"), salida = document.getElementById("preg-resultado");
    const marcados = n => [...raiz.querySelectorAll(`[name=${n}]:checked`)].map(i => i.value);
    const coinciden = () => { const t = marcados("tema").map(Number), k = marcados("tipo"); return banco.filter(q => t.includes(q.u) && k.includes(q.tipo)); };
    const contar = () => { const n = coinciden().length; document.getElementById("preg-cuenta").textContent = `${n} pregunta${n === 1 ? "" : "s"} con esta selección`; document.getElementById("preg-crear").disabled = !n; };
    raiz.addEventListener("change", contar);
    raiz.querySelectorAll("[data-temas]").forEach(b => b.addEventListener("click", () => { raiz.querySelectorAll("[name=tema]").forEach(i => i.checked = b.dataset.temas === "todos"); contar(); }));
    contar();

    const crear = lista => cuestionario(salida, lista);
    document.getElementById("preg-crear").addEventListener("click", () => {
      let l = coinciden();
      l = raiz.querySelector("[name=orden]:checked").value === "azar" ? barajar(l) : l;
      const n = Number(document.getElementById("preg-cuantas").value);
      crear(n ? l.slice(0, n) : l);
    });
    document.getElementById("preg-azar").addEventListener("click", () => crear(barajar(banco).slice(0, 10)));
    document.getElementById("preg-todas").addEventListener("click", () => crear(banco));
    if (elegida) crear(barajar(banco.filter(q => q.u === elegida)));
  }

  function cuestionario(salida, lista) {
    const estado = lista.map(() => ({ hecha: false, ok: null }));
    const tarjeta = (q, i) => `
      <article class="pregunta-card" data-i="${i}">
        <header><span class="num">${i + 1}</span><span class="chip-p">Unidad ${q.u}</span><span class="chip-t">${TIPOS_P[q.tipo]}</span><span class="resultado" aria-live="polite"></span></header>
        <div class="md enun-p">${window.mdAHtml(q.q, colorear)}</div>
        ${q.tipo === "abierta"
          ? `<textarea placeholder="Escribí aquí tu respuesta (opcional)" aria-label="Tu respuesta"></textarea>`
          : `<div class="opciones">${q.o.map(([l, t]) => `<label class="opcion" data-l="${l}"><input type="${q.tipo === "multiple" ? "checkbox" : "radio"}" name="p${i}" value="${l}"><b>${l}</b><span>${enLineaMd(t)}</span></label>`).join("")}</div>
             ${q.tipo === "multiple" ? `<p class="ayuda">Marcá todas las correctas.</p>` : ""}`}
        <div class="botones">
          ${q.tipo === "abierta" ? "" : `<button type="button" class="principal" data-p="comprobar">✔ Comprobar</button>`}
          <button type="button" data-p="ver">👁️ Ver respuesta</button>
        </div>
        <div class="respuesta" hidden>
          <h4>🔑 ${q.tipo === "abierta" ? "Respuesta modelo" : "Respuesta"}</h4>
          <div class="md">${window.mdAHtml(q.r.replace(/^\*\*Respuesta modelo\*\*:?\s*/, ""), colorear)}</div>
          ${q.tipo === "abierta" ? `<div class="botones"><button type="button" data-p="supe">✅ La sabía</button><button type="button" data-p="repasar">🔁 A repasar</button></div>` : ""}
        </div>
      </article>`;
    salida.innerHTML = `
      <div class="bloque preg-marcador">
        <div><b id="pm-texto"></b><div class="sol-prog"><i id="pm-barra"></i></div></div>
        <div class="botones"><button type="button" id="pm-barajar">${icono("azar")} Barajar</button><button type="button" id="pm-reiniciar">↺ Empezar de nuevo</button></div>
      </div>
      <div class="preg-lista">${lista.map(tarjeta).join("")}</div>`;

    const marcador = () => {
      const hechas = estado.filter(e => e.hecha).length, ok = estado.filter(e => e.ok).length;
      document.getElementById("pm-texto").textContent = `${lista.length} pregunta${lista.length === 1 ? "" : "s"} · respondidas ${hechas} · acertadas ${ok}`;
      document.getElementById("pm-barra").style.width = `${hechas / lista.length * 100}%`;
    };
    const resolver = (card, i, ok) => {
      estado[i] = { hecha: true, ok };
      const r = card.querySelector(".resultado");
      r.textContent = ok ? "🎉 ¡Correcto!" : "❌ Revisá la respuesta";
      r.className = "resultado " + (ok ? "bien" : "mal");
      card.querySelector(".respuesta").hidden = false;
      marcador();
    };
    salida.querySelector(".preg-lista").addEventListener("click", e => {
      const b = e.target.closest("[data-p]");
      if (!b) return;
      const card = b.closest(".pregunta-card"), i = Number(card.dataset.i), q = lista[i], que = b.dataset.p;
      if (que === "ver") { const r = card.querySelector(".respuesta"); r.hidden = !r.hidden; b.textContent = r.hidden ? "👁️ Ver respuesta" : "🙈 Ocultar respuesta"; return; }
      if (que === "supe" || que === "repasar") { resolver(card, i, que === "supe"); return; }
      const elegidas = [...card.querySelectorAll("input:checked")].map(x => x.value);
      if (!elegidas.length) { const r = card.querySelector(".resultado"); r.textContent = "Elegí al menos una opción"; r.className = "resultado"; return; }
      card.querySelectorAll(".opcion").forEach(o => {
        const l = o.dataset.l, esOk = q.ok.includes(l), marcada = elegidas.includes(l);
        o.classList.toggle("correcta", esOk);
        o.classList.toggle("incorrecta", marcada && !esOk);
        o.querySelector("input").disabled = true;
      });
      resolver(card, i, elegidas.length === q.ok.length && elegidas.every(l => q.ok.includes(l)));
      b.disabled = true;
    });
    document.getElementById("pm-barajar").addEventListener("click", () => cuestionario(salida, barajar(lista)));
    document.getElementById("pm-reiniciar").addEventListener("click", () => cuestionario(salida, lista));
    marcador();
    salida.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function retos(arg) {
    const unidad = Number(arg) || 0;
    const lista = (window.RETOS || []).filter(e => !unidad || e.u === unidad);
    const de = (k, e) => k === "todos" || (k === "estrella" ? e.estrella : NIVELES[[...e.titulo][0]][0] === k);
    const filtros = [["todos", "Todos"], ["estrella", "⭐ Imprescindibles"], ["basico", "Básico"], ["intermedio", "Intermedio"], ["avanzado", "Avanzado"]]
      .map(([k, t]) => [k, t, lista.filter(e => de(k, e)).length]).filter(f => f[2]);
    contenido.innerHTML = `
      <section class="bloque">
        <h1>🧩 Retos clásicos de maquetación</h1>
        <p class="frase">Las piezas que todo sitio web necesita alguna vez. Cada una usa solo lo visto hasta su unidad.</p>
        <p class="ayuda">⭐ = imprescindible: si tenés poco tiempo, empezá por esos.${unidad ? ` <a href="#retos">Ver todas las unidades</a>` : ""}</p>
      </section>
      <section class="bloque" id="paso-ejercicios">
        <h2>Retos <small id="avance-ej"></small></h2>
        <div class="filtros" role="group" aria-label="Filtrar">
          ${filtros.map(([k, t, c], i) => `<button type="button" class="filtro" data-alg="${k}" aria-pressed="${i === 0}">${t} <span>${c}</span></button>`).join("")}
        </div>
        ${unidades.filter(u => lista.some(e => e.u === u.n)).map(u => `
          <div class="grupo-alg">
            <h3>${u.emoji} ${u.n}. ${escapar(u.titulo)}</h3>
            ${lista.filter(e => e.u === u.n).map(e => `<div data-estrella="${e.estrella}">${propuesto(e, false, `reto-${u.n}-${e.titulo.split(" — ")[1].replace("⭐ ", "")}`)}</div>`).join("")}
          </div>`).join("")}
      </section>`;
    contenido.querySelectorAll("[data-alg]").forEach(b => b.addEventListener("click", () => {
      const k = b.dataset.alg;
      contenido.querySelectorAll("[data-alg]").forEach(x => x.setAttribute("aria-pressed", x === b));
      contenido.querySelectorAll("[data-estrella]").forEach(d => {
        const p = d.firstElementChild;
        d.hidden = !(k === "todos" || (k === "estrella" ? d.dataset.estrella === "true" : p.dataset.nivel === k));
      });
      contenido.querySelectorAll(".grupo-alg").forEach(g => { g.hidden = !g.querySelector("[data-estrella]:not([hidden])"); });
    }));
    conectarPractica();
  }

  function navegar() {
    modal.close();
    const u = unidades.find(x => `#u${x.n}` === location.hash);
    const cual = location.hash.slice(1) in PROYECTOS ? location.hash.slice(1) : null;
    const preg = location.hash.match(/^#preguntas(?:\/(\d+))?$/);
    const alg = location.hash.match(/^#retos(?:\/(\d+))?$/);
    alg ? retos(alg[1]) : preg ? preguntas(preg[1]) : cual ? proyecto(cual) : u ? unidad(u) : inicio();
    pintarMenu(alg ? "retos" : preg ? "preguntas" : cual ?? u?.n);
    document.title = alg ? "Retos · HTML y CSS práctico" : preg ? "Preguntas · HTML y CSS práctico" : cual ? `${PROYECTOS[cual]().corto} · HTML y CSS práctico` : u ? `${u.n}. ${u.titulo} · HTML y CSS práctico` : "HTML y CSS en 8 unidades · resumen práctico";
    montarVistas();
    window.scrollTo(0, 0);
  }

  contenido.addEventListener("click", e => {
    const boton = e.target.closest("[data-ver], [data-escala]");
    if (boton) accionDiagrama(boton);
    const codigo = e.target.closest("[data-codigo]");
    if (codigo) explicar(unidades.find(x => `#u${x.n}` === location.hash), codigo.dataset.codigo);
    const abrir = e.target.closest("[data-abrir]");
    if (abrir) {
      const paso = document.getElementById(abrir.dataset.abrir);
      paso.open = true;
      paso.scrollIntoView({ behavior: "smooth", block: "start" });
      paso.querySelector("summary").focus({ preventScroll: true });
    }
    const sol = e.target.closest("[data-sol]");
    if (sol) accionSolucion(sol);
    const cam = e.target.closest("[data-camino]");
    if (cam) {
      const caja = cam.closest(".caminos");
      caja.querySelectorAll("[data-camino]").forEach(b => b.setAttribute("aria-selected", b === cam));
      caja.querySelectorAll("[data-panel]").forEach(d => { d.hidden = d.dataset.panel !== cam.dataset.camino; });
    }
    const pes = e.target.closest("[data-pestana]");
    if (pes) {
      const k = Number(pes.dataset.pestana);
      pes.parentElement.querySelectorAll("[data-pestana]").forEach(b => b.setAttribute("aria-selected", b === pes));
      contenido.querySelectorAll("#paso-taller .propuesto").forEach((d, i) => { d.hidden = i !== k; });
    }
    const fil = e.target.closest("[data-filtro]");
    if (fil) {
      const k = fil.dataset.filtro;
      fil.parentElement.querySelectorAll("[data-filtro]").forEach(b => b.setAttribute("aria-pressed", b === fil));
      contenido.querySelectorAll("#paso-ejercicios .propuesto").forEach(d => { d.hidden = k !== "todos" && d.dataset.nivel !== k; });
    }
    if (e.target.closest("[data-tablas]")) verTablas(unidades.find(x => `#u${x.n}` === location.hash));
    const ancho = e.target.closest("[data-ancho-ver]");
    if (ancho) {
      const caja = ancho.closest(".demo");
      caja.dataset.ancho = ancho.dataset.anchoVer;
      caja.querySelectorAll("[data-ancho-ver]").forEach(b => b.setAttribute("aria-pressed", b === ancho));
      medir(caja);
    }
    const otra = e.target.closest("[data-reiniciar]");
    if (otra) cargar(otra.closest(".demo"));
    if (e.target.closest("[data-pestana], [data-sol], [data-filtro]")) setTimeout(montarVistas);
    const mas = e.target.closest("[data-mas]");
    if (mas) verMas(unidades.find(x => `#u${x.n}` === location.hash), mas.dataset.mas === "" ? null : Number(mas.dataset.mas));
  });
  contenido.addEventListener("change", e => {
    const c = e.target.closest("[data-resuelto]");
    if (!c) return;
    c.checked ? resueltos.add(c.dataset.resuelto) : resueltos.delete(c.dataset.resuelto);
    guardarEj();
    avanceEjercicios();
  });
  modal.addEventListener("close", () => modal.classList.remove("ancho"));
  modal.addEventListener("click", e => {
    // clic en el fondo oscuro (el propio dialog) o en un botón de cerrar
    if (e.target === modal || e.target.closest("[data-cerrar-modal]")) modal.close();
  });

  document.getElementById("btn-proyectar").addEventListener("click", () => document.body.classList.toggle("clase"));
  window.addEventListener("hashchange", navegar);
  navegar();
})();
