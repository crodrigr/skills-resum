(() => {
  const unidades = window.UNIDADES;
  const contenido = document.getElementById("contenido");
  const menu = document.getElementById("menu");
  const COLORES = ["#e8590c", "#1c7ed6", "#2f9e44", "#9c36b5", "#d6336c", "#0c8599"];
  const CLAVE = "resumen-java-hechas";

  const leer = () => { try { return new Set(JSON.parse(localStorage.getItem(CLAVE)) || []); } catch { return new Set(); } };
  const hechas = leer();
  const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify([...hechas])); } catch { /* sin almacenamiento */ } };

  const escapar = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const texto = t => escapar(t).replace(/`([^`]+)`/g, "<code>$1</code>");

  const PATRON = /(\/\/[^\n]*)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])')|\b(abstract|boolean|break|case|catch|char|class|continue|default|do|double|else|enum|extends|false|final|finally|for|if|implements|import|int|interface|new|null|private|protected|public|record|return|static|super|switch|synchronized|this|throw|throws|true|try|void|while)\b|\b([A-Z][a-zA-Z]+)\b/g;
  function colorear(codigo) {
    let html = "", fin = 0;
    for (const m of codigo.matchAll(PATRON)) {
      const clase = m[1] ? "c" : m[2] ? "s" : m[3] ? "k" : "t";
      html += escapar(codigo.slice(fin, m.index)) + `<span class="${clase}">${escapar(m[0])}</span>`;
      fin = m.index + m[0].length;
    }
    return html + escapar(codigo.slice(fin));
  }

  const comando = n => n === 18 ? "java -cp mysql-connector-j.jar " : "java ";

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
  const programa = c => `
    <div class="laboratorio">
      <pre>${colorear(c.codigo)}</pre>
      <div><p class="rotulo">Al ejecutarlo imprime:</p><pre class="consola">${escapar(c.salida)}</pre></div>
    </div>
    <p class="ayuda">Archivo: <code>${c.archivo}</code>. Cambia un valor, ejecútalo y observa qué pasa.</p>`;

  const nombreCompleto = (u, i) => {
    if (!u.completos) return "";
    const [ingles, espanol] = u.completos[i];
    return `<span class="completo"><strong>${espanol}</strong><em lang="en">${ingles}</em></span>`;
  };

  const modal = document.getElementById("modal");
  const APARTADOS = ["📘 ¿Qué es?", "🎯 ¿Para qué sirve?", "✅ ¿Por qué usarlo?", "⚠️ Ojo con esto"];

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
    if (!c.mal) {
      return `${figura(c.diagrama)}${programa(c)}
        <div class="botones"><button type="button" data-copiar="bien">📋 Copiar este ejemplo</button> ${botonCodigo("c" + i)}</div>`;
    }
    return `
      <div class="comparar" role="group" aria-label="Comparar">
        <button type="button" data-lado="bien" aria-pressed="true">✅ Cumple</button>
        <button type="button" data-lado="mal" aria-pressed="false">❌ No cumple</button>
      </div>
      <div data-vista="bien">
        <p class="mejora"><b>¿Por qué cumple?</b> ${texto(c.mal.mejora)}</p>
        ${figura(c.diagrama)}${programa(c)}
        <div class="botones"><button type="button" data-copiar="bien">📋 Copiar este ejemplo</button> ${botonCodigo("c" + i)}</div>
      </div>
      <div data-vista="mal" hidden>
        <p class="falla"><b>¿Qué falla?</b> ${texto(c.mal.falla)}</p>
        ${figura(c.mal.diagrama)}${programa(c.mal)}
        <div class="botones"><button type="button" data-copiar="mal">📋 Copiar este ejemplo</button> ${botonCodigo("m" + i)}</div>
      </div>`;
  }

  function pintarMenu(actual) {
    menu.innerHTML = `<a href="#inicio" class="${actual ? "" : "activa"}">🗺️ Mapa del curso</a>` +
      unidades.map(u => `<a href="#u${u.n}" class="${u.n === actual ? "activa" : ""} ${hechas.has(u.n) ? "hecha" : ""}">${u.emoji} ${u.n}. ${escapar(u.titulo)}</a>`).join("") +
      `<a href="#mini" class="${actual === "mini" ? "activa" : ""}">🧩 Mini proyecto (1 hora)</a>` +
      `<a href="#proyecto" class="${actual === "proyecto" ? "activa" : ""}">🏁 Proyecto final</a>`;
    document.getElementById("relleno").style.width = `${hechas.size / unidades.length * 100}%`;
    document.getElementById("conteo").textContent = `${hechas.size}/${unidades.length}`;
  }

  function inicio() {
    contenido.innerHTML = `
      <section class="bloque">
        <h1>☕ Java en 20 unidades</h1>
        <p class="frase">Mapa, idea clave, ejemplo y ejercicio. Haz clic en una unidad del mapa para empezar.</p>
        <div class="mapa">${window.MAPA_CURSO}</div>
      </section>
      <section class="bloque">
        <h2>Cómo estudiar cada unidad</h2>
        <p>El ejemplo, el mini reto y el ejercicio empiezan cerrados: ábrelos a medida que avances.</p>
        <ol>
          <li><b>Mira el mapa</b> y toca cada rama para ver un ejemplo de ese concepto.</li>
          <li><b>Predice</b> qué imprime el ejemplo y pulsa ▶ para comprobarlo.</li>
          <li><b>Responde</b> el mini reto.</li>
          <li><b>Programa</b> el ejercicio en tu computador y pega tu salida para verificarla.</li>
        </ol>
      </section>`;
  }

  async function copiar(boton, codigo) {
    try {
      await navigator.clipboard.writeText(codigo);
      boton.textContent = "✔ Copiado";
    } catch {
      boton.textContent = "Selecciona el código y usa Ctrl+C";
    }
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
        <p class="ayuda">👆 Toca una rama del mapa o una tarjeta para ver un ejemplo de ese concepto.</p>
        <div class="detalle" id="detalle" aria-live="polite" hidden></div>
        <div class="conceptos">${u.ramas.map((r, i) => `<div class="concepto" data-tarjeta="${i}" tabindex="0" style="--c:${COLORES[i % 6]}"><b>${texto(r[0])}</b><br>${nombreCompleto(u, i)}${texto(r[2])}<br><button type="button" class="mas" data-mas="${i}" aria-haspopup="dialog">📖 Ver más</button></div>`).join("")}</div>
      </section>
      <details class="bloque paso-plegable" id="paso-ejemplo">
        <summary><h2>💻 Ejemplo completo</h2></summary>
        <p>${texto(u.ejemplo_desc)}</p>
        ${u.nota ? `<p class="nota">⚠️ ${texto(u.nota)}</p>` : ""}
        ${figura(u.diagrama)}
        <div class="botones">
          <button type="button" class="principal" id="btn-ver">▶ Ver ejecución</button>
          <button type="button" id="btn-copiar">📋 Copiar código</button>
          ${botonCodigo("ejemplo")}
        </div>
        <div class="laboratorio">
          <pre>${colorear(u.ejemplo)}</pre>
          <pre class="consola" id="consola">¿Qué crees que va a imprimir? Piénsalo y pulsa ▶</pre>
        </div>
        <p class="ayuda">La salida es la que dio este programa al ejecutarlo con Java. Para cambiarlo y probar, abre <code>${u.carpeta}/Ejemplo.java</code>.</p>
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
        <p class="ayuda">Trabaja en <code>${u.carpeta}/Ejercicio.java</code> y ejecútalo con <code>${comando(u.n)}Ejercicio.java</code></p>
        <pre>${colorear(u.inicio)}</pre>
        <div class="botones">
          <button type="button" id="btn-copiar-inicio">📋 Copiar plantilla</button>
          <button type="button" id="btn-pista">💡 Pista</button>
          <button type="button" id="btn-esperada">👀 Salida esperada</button>
          <button type="button" id="btn-solucion">🔑 Solución</button>
        </div>
        <p class="analogia" id="pista" hidden>${texto(u.pista)}</p>
        <pre class="consola" id="esperada" hidden>${escapar(u.esperada)}</pre>
        <div id="solucion" hidden><pre>${colorear(u.solucion)}</pre><p>${botonCodigo("solucion")}</p></div>
        <h2 class="siguiente">✅ Comprueba tu resultado</h2>
        <textarea id="mi-salida" aria-label="Salida de tu programa" placeholder="Pega aquí lo que imprimió tu programa"></textarea>
        <div class="botones">
          <button type="button" class="principal" id="btn-comprobar">Comprobar</button>
          <button type="button" id="btn-hecha"></button>
        </div>
        <p class="veredicto" id="resultado" aria-live="polite"></p>
      </details>
      <p class="paso">
        <span>${u.n > 1 ? `<a href="#u${u.n - 1}">← Unidad ${u.n - 1}</a>` : ""}</span>
        <span>${u.n < unidades.length ? `<a href="#u${u.n + 1}">Unidad ${u.n + 1} →</a>` : `<a href="#mini">Mini proyecto →</a>`}</span>
      </p>`;
    conectar(u);
  }

  function conectar(u) {
    const $ = id => document.getElementById(id);
    const mapa = contenido.querySelector(".mapa");

    let elegida = null;
    const partes = contenido.querySelectorAll("[data-rama], [data-tarjeta]");
    const indice = el => el.dataset.rama ?? el.dataset.tarjeta;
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
        <p><button type="button" class="mas" data-mas="${elegida}" aria-haspopup="dialog">📖 Ver más</button></p>
        ${cuerpoConcepto(c, elegida)}`;
      panel.querySelector("[data-cerrar]").addEventListener("click", () => resaltar(elegida));
      panel.querySelectorAll("[data-copiar]").forEach(b => b.addEventListener("click",
        () => copiar(b, (b.dataset.copiar === "mal" ? c.mal : c).codigo)));
      panel.querySelectorAll("[data-lado]").forEach(b => b.addEventListener("click", () => {
        panel.querySelectorAll("[data-lado]").forEach(x => x.setAttribute("aria-pressed", x === b));
        panel.querySelectorAll("[data-vista]").forEach(v => { v.hidden = v.dataset.vista !== b.dataset.lado; });
      }));
      // la vista se queda en el mapa: se ve la rama elegida y, debajo, lo que despliega
      mapa.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    partes.forEach(el => {
      el.addEventListener("click", e => { if (!e.target.closest("[data-mas]")) resaltar(indice(el)); });
      el.addEventListener("keydown", e => {
        if (e.target === el && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); resaltar(indice(el)); }
      });
    });

    let reloj = null;
    $("btn-ver").addEventListener("click", () => {
      clearInterval(reloj);
      const lineas = u.salida.split("\n");
      const consola = $("consola");
      consola.textContent = `$ ${comando(u.n)}Ejemplo.java\n`;
      let i = 0;
      reloj = setInterval(() => {
        if (!consola.isConnected || i >= lineas.length) return clearInterval(reloj);
        consola.textContent += lineas[i++] + "\n";
      }, 350);
    });
    $("btn-copiar").addEventListener("click", e => copiar(e.currentTarget, u.ejemplo));
    $("btn-copiar-inicio").addEventListener("click", e => copiar(e.currentTarget, u.inicio));

    contenido.querySelectorAll(".pregunta").forEach(div => {
      const q = u.quiz[div.dataset.pregunta];
      div.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
        div.querySelectorAll("button").forEach(x => x.classList.remove("bien", "mal"));
        const ok = Number(b.dataset.opcion) === q[2];
        b.classList.add(ok ? "bien" : "mal");
        div.querySelector(".veredicto").innerHTML = ok ? `🎉 ¡Correcto! ${texto(q[3])}` : "🤔 Casi. Inténtalo otra vez.";
      }));
    });

    for (const [boton, panel] of [["btn-pista", "pista"], ["btn-esperada", "esperada"], ["btn-solucion", "solucion"]]) {
      $(boton).addEventListener("click", () => { $(panel).hidden = !$(panel).hidden; });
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

    $("btn-comprobar").addEventListener("click", () => {
      const limpiar = t => t.split("\n").map(l => l.trim()).filter(Boolean);
      const mias = limpiar($("mi-salida").value);
      const bien = limpiar(u.esperada);
      const salida = $("resultado");
      if (!mias.length) { salida.textContent = "Pega primero la salida de tu programa."; return; }
      const falla = bien.findIndex((l, i) => l !== mias[i]);
      if (falla === -1 && mias.length === bien.length) {
        salida.textContent = "🎉 ¡Coincide! Ejercicio logrado.";
        marcar(true);
      } else {
        const n = falla === -1 ? bien.length : falla;
        salida.textContent = `🔎 Revisa la línea ${n + 1}: se esperaba «${bien[n] ?? "(nada más)"}» y pegaste «${mias[n] ?? "(nada)"}».`;
      }
    });
  }

  // Los dos proyectos comparten la misma página.
  const PROYECTOS = {
    mini: () => ({ P: window.MINI, capas: window.CAPAS_MINI, clave: "resumen-java-mini",
      titulo: window.MINI.titulo, intro: window.MINI.intro, corto: "Mini proyecto" }),
    proyecto: () => ({ P: window.PROYECTO, capas: window.CAPAS, clave: "resumen-java-proyecto",
      titulo: "🏁 Proyecto final: MediSalud", corto: "Proyecto final",
      intro: `Antes de este proyecto haz el <a href="#mini">mini proyecto</a>. Sigue los pasos en orden y copia cada archivo en su carpeta: al final el proyecto funciona. Las explicaciones largas están en la <a href="${window.PROYECTO.guia}">guía del proyecto</a>.` }),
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
      const pinta = t => nombre.endsWith(".java") ? colorear(t) : escapar(t);
      const cuantas = m => a.lineas.filter(l => l[0] === m).length;
      const marca = a.estado === "cambiado" ? "✏️" : a.estado === "nuevo" ? "🆕" : "📄";
      const resumen = a.lineas ? ` <span class="marca cambia">se modifica: ${[["nuevo", "nuevas"], ["cambiado", "cambiadas"], ["quitada", "quitadas"]]
        .filter(([m]) => cuantas(m)).map(([m, t]) => `${cuantas(m)} ${t}`).join(" · ")}</span>` : a.estado === "nuevo" ? ` <span class="marca">archivo nuevo</span>` : "";
      const codigo = a.lineas
        ? `<pre class="cambios">${a.lineas.map(([m, t]) => `<span class="linea ${m}">${pinta(t)}\n</span>`).join("")}</pre>
           <p class="ayuda"><b>+</b> línea nueva · <b>~</b> línea cambiada · <b>−</b> línea que se quita. «Copiar» da el archivo completo ya actualizado.</p>`
        : `<pre>${pinta(a.codigo)}</pre>`;
      return `<details class="archivo"><summary>${marca} <code>${escapar(nombre)}</code>${resumen}</summary>
        <p class="ayuda">📁 Guárdalo en <code>${carpeta ? escapar(carpeta) : "la raíz del proyecto"}</code> con el nombre <code>${escapar(nombre)}</code></p>
        ${codigo}
        <div class="botones">${copia(`a:${i}:${j}`)}
          <button type="button" class="mas" data-explica="${i}:${j}" aria-haspopup="dialog">🧩 Explicar código</button></div>
      </details>`;
    };
    const paso = (p, i) => {
      const compila = p.compila_al_final;
      const ordenes = p.ordenes.map((o, k) => `<p class="orden-titulo">${escapar(o.titulo)}</p><pre>${escapar(o.codigo)}</pre><div class="botones">${copia(`o:${i}:${k}`)}</div>`).join("");
      const nota = p.nota ? `<p>✅ ${texto(p.nota)}</p>` : "";
      return plegable(`${p.icono} ${escapar(p.titulo)}`, `
        ${p.rutas.length ? `<details class="ver-arbol"><summary>🌳 Cómo va quedando el proyecto</summary>
          ${arbol(P.raiz, [...new Set(P.pasos.slice(0, i + 1).flatMap(x => x.rutas))],
            new Set(p.rutas.filter(r => !p.archivos.some(a => a.ruta === r && a.estado === "cambiado"))),
            new Set(p.archivos.filter(a => a.estado === "cambiado").map(a => a.ruta)))}
        </details>` : ""}
        <p>${texto(p.idea)}</p>
        ${p.archivos.length ? `<p class="ayuda">${p.archivos.length === 1 ? "1 archivo" : `${p.archivos.length} archivos, créalos todos`}. Toca cada uno para verlo y copiarlo.</p>` : ""}
        ${p.archivos.map((a, j) => archivo(a, i, j)).join("")}
        ${compila ? `${nota}${ordenes}` : `${ordenes}${nota}`}
        ${p.puntos.length ? `<ul>${p.puntos.map(x => `<li>${texto(x)}</li>`).join("")}</ul>` : ""}`);
    };
    contenido.innerHTML = `
      <section class="bloque">
        <h1>${escapar(titulo)}</h1>
        <p class="frase">${texto(P.objetivo)}</p>
        <p class="ayuda">${intro}</p>
      </section>
      ${plegable("🎯 Qué vas a construir", `<p><b>Menú:</b></p><ol>${P.menu.map(t => `<li>${texto(t)}</li>`).join("")}</ol>
        <p><b>Reglas:</b></p><ul>${P.reglas.map(t => `<li>${texto(t)}</li>`).join("")}</ul>`)}
      ${plegable("🌳 Árbol completo y capas del proyecto", `${capas}<p>Todas las rutas se cuentan desde la carpeta <code>${P.raiz}</code>. En cada archivo Java, la línea <code>package</code> debe coincidir con su carpeta.</p>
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

  function navegar() {
    modal.close();
    const u = unidades.find(x => `#u${x.n}` === location.hash);
    const cual = location.hash.slice(1) in PROYECTOS ? location.hash.slice(1) : null;
    cual ? proyecto(cual) : u ? unidad(u) : inicio();
    pintarMenu(cual ?? u?.n);
    document.title = cual ? `${PROYECTOS[cual]().corto} · Java práctico` : u ? `${u.n}. ${u.titulo} · Java práctico` : "Java en 20 unidades · resumen práctico";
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
    const mas = e.target.closest("[data-mas]");
    if (mas) verMas(unidades.find(x => `#u${x.n}` === location.hash), mas.dataset.mas === "" ? null : Number(mas.dataset.mas));
  });
  modal.addEventListener("click", e => {
    // clic en el fondo oscuro (el propio dialog) o en un botón de cerrar
    if (e.target === modal || e.target.closest("[data-cerrar-modal]")) modal.close();
  });

  document.getElementById("btn-proyectar").addEventListener("click", () => document.body.classList.toggle("clase"));
  window.addEventListener("hashchange", navegar);
  navegar();
})();
