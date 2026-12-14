(() => {
  const unidades = window.UNIDADES;
  const contenido = document.getElementById("contenido");
  const menu = document.getElementById("menu");
  const COLORES = ["#e8590c", "#1c7ed6", "#2f9e44", "#9c36b5", "#d6336c", "#0c8599"];
  const CLAVE = "resumen-backend-bd-hechas";

  const leer = () => { try { return new Set(JSON.parse(localStorage.getItem(CLAVE)) || []); } catch { return new Set(); } };
  const hechas = leer();
  const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify([...hechas])); } catch { /* sin almacenamiento */ } };

  const escapar = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const texto = t => escapar(t).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");

  const PALABRAS = {
    py: "and|class|def|del|elif|else|except|False|for|from|if|import|in|lambda|None|not|or|pass|return|True|try|while|with",
    sql: "ADD|AND|AS|AUTO_INCREMENT|BOOLEAN|BY|CHECK|CREATE|DATABASE|DATE|DECIMAL|DEFAULT|DELETE|DESC|DESCRIBE|DISTINCT|DROP|EXCEPT|EXISTS|EXPLAIN|FALSE|FOREIGN|FORMAT|FROM|GROUP|HAVING|IF|INDEX|INSERT|INT|INTO|JOIN|KEY|LEFT|LIMIT|NOT|NULL|OFFSET|ON|ORDER|PRIMARY|REFERENCES|SELECT|SET|TABLE|TRUE|UNIQUE|UPDATE|USE|USING|VALUES|VARCHAR|WHERE",
    js: "catch|const|else|false|function|if|new|null|return|true|try|var|let",
  };
  const COMENTARIO = { py: "#[^\\n]*", sql: "--[^\\n]*", js: "\\/\\/[^\\n]*" };
  function colorear(codigo, lang) {
    const patron = new RegExp(`(${COMENTARIO[lang]})|("(?:\\\\.|[^"\\\\\\n])*"|'(?:\\\\.|[^'\\\\\\n])*')|\\b(${PALABRAS[lang]})\\b`, "g");
    let html = "", fin = 0;
    for (const m of codigo.matchAll(patron)) {
      const clase = m[1] ? "c" : m[2] ? "s" : "k";
      html += escapar(codigo.slice(fin, m.index)) + `<span class="${clase}">${escapar(m[0])}</span>`;
      fin = m.index + m[0].length;
    }
    return html + escapar(codigo.slice(fin));
  }

  const EXT = { py: "py", sql: "sql", js: "js" };
  const comando = (u, nombre) => ({
    py: `python3 ${nombre}.py`,
    sql: `docker exec -i bd-curso mysql -uroot -pcurso --default-character-set=utf8mb4 -t --force < ${nombre}.sql`,
    js: `docker cp ${nombre}.js mongo-curso:/tmp/e.js && docker exec mongo-curso mongosh --quiet practica /tmp/e.js`,
  }[u.lang]);
  const ENTORNO = {
    py: "Solo se necesita Python 3; no hay que instalar librerías.",
    sql: "Se necesita el contenedor: `docker run -d --name bd-curso -e MYSQL_ROOT_PASSWORD=curso mysql:8.4` (esperar cerca de un minuto la primera vez). El programa borra y vuelve a crear la base `practica`.",
    js: "Se necesita el contenedor: `docker run -d --name mongo-curso mongo:7`. El programa vacía la base `practica`.",
  };

  const figura = svg => svg ? `
    <div class="figura" data-zoom="1">
      <div class="figura-barra">
        <span class="rotulo">📐 Diagrama de tablas</span>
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
  const programa = (c, lang) => `
    <div class="laboratorio">
      <pre>${colorear(c.codigo, lang)}</pre>
      <div><p class="rotulo">Al ejecutarlo imprime:</p><pre class="consola">${escapar(c.salida)}</pre></div>
    </div>
    <p class="ayuda">Archivo: <code>${c.archivo}</code>. Cambiar un valor, ejecutarlo y observar qué pasa.</p>`;

  /* Explicación larga: párrafos, viñetas (líneas que empiezan con "- ") y tablas (lista de filas). */
  function explicacion(bloques) {
    let html = "", lista = [];
    const cerrar = () => { if (lista.length) html += `<ul>${lista.join("")}</ul>`; lista = []; };
    for (const b of bloques) {
      if (typeof b === "string" && b.startsWith("- ")) { lista.push(`<li>${texto(b.slice(2))}</li>`); continue; }
      cerrar();
      if (typeof b === "string") { html += `<p>${texto(b)}</p>`; continue; }
      const [cabeza, ...filas] = b;
      html += `<div class="tabla-capas"><table><thead><tr>${cabeza.map(c => `<th>${texto(c)}</th>`).join("")}</tr></thead>
        <tbody>${filas.map(f => `<tr>${f.map(c => `<td>${texto(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    }
    cerrar();
    return `<div class="explicacion">${html}</div>`;
  }

  const modal = document.getElementById("modal");
  const APARTADOS = ["📘 ¿Qué es?", "🎯 ¿Para qué sirve?", "✅ ¿Por qué usarlo?", "🌍 Un caso real", "⚠️ Errores frecuentes"];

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
      : [u.ramas[i][0], u.conceptos[i].explica];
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

  function cuerpoConcepto(u, c, i) {
    return `${figura(c.diagrama)}${programa(c, u.lang)}
      <div class="botones"><button type="button" data-copiar>📋 Copiar este ejemplo</button> ${botonCodigo("c" + i)}</div>`;
  }

  function pintarMenu(actual) {
    menu.innerHTML = `<a href="#inicio" class="${actual ? "" : "activa"}">🗺️ Mapa del curso</a>` +
      unidades.map(u => `<a href="#u${u.n}" class="${u.n === actual ? "activa" : ""} ${hechas.has(u.n) ? "hecha" : ""}">${u.emoji} ${u.n}. ${escapar(u.titulo)}</a>`).join("");
    document.getElementById("relleno").style.width = `${hechas.size / unidades.length * 100}%`;
    document.getElementById("conteo").textContent = `${hechas.size}/${unidades.length}`;
  }

  function inicio() {
    contenido.innerHTML = `
      <section class="bloque">
        <h1>🗄️ Backend y Bases de Datos en 6 unidades</h1>
        <p class="frase">Mapa, idea clave, ejemplo y ejercicio. Elegir una unidad en el mapa para empezar.</p>
        <div class="mapa">${window.MAPA_CURSO}</div>
      </section>
      <section class="bloque">
        <h2>Cómo estudiar cada unidad</h2>
        <p>El ejemplo, el mini reto y el ejercicio empiezan cerrados y se abren a medida que se avanza.</p>
        <ol>
          <li><b>Mirar el mapa</b> y tocar cada rama para ver un ejemplo de ese concepto.</li>
          <li><b>Predecir</b> qué imprime el ejemplo y pulsar ▶ para comprobarlo.</li>
          <li><b>Responder</b> el mini reto.</li>
          <li><b>Resolver</b> el ejercicio en el computador y pegar la salida para verificarla.</li>
        </ol>
      </section>`;
  }

  async function copiar(boton, codigo) {
    try {
      await navigator.clipboard.writeText(codigo);
      boton.textContent = "✔ Copiado";
    } catch {
      boton.textContent = "Seleccionar el código y usar Ctrl+C";
    }
  }

  function unidad(u) {
    contenido.dataset.lang = u.lang;
    contenido.innerHTML = `
      <section class="bloque">
        <h1>${u.emoji} ${u.n}. ${escapar(u.titulo)}</h1>
        <p class="frase">${texto(u.frase)}</p>
        <div class="analogia">💡 <b>Para explicarlo:</b> ${texto(u.analogia)}<br><button type="button" class="mas" data-mas="" aria-haspopup="dialog">📖 Ver más</button></div>
      </section>
      <section class="bloque">
        <h2>🧭 La idea en detalle</h2>
        ${explicacion(u.idea)}
      </section>
      <details class="bloque paso-plegable">
        <summary><h2>📚 Palabras clave</h2></summary>
        ${explicacion([[["Término", "Significado"], ...u.glosario]])}
      </details>
      <section class="bloque">
        <h2>🧠 Mapa mental</h2>
        <div class="mapa">${u.svg}</div>
        <p class="ayuda">👆 Tocar una rama del mapa o una tarjeta muestra un ejemplo de ese concepto.</p>
        <div class="detalle" id="detalle" aria-live="polite" hidden></div>
        <div class="conceptos">${u.ramas.map((r, i) => `<div class="concepto" data-tarjeta="${i}" tabindex="0" style="--c:${COLORES[i % 6]}"><b>${texto(r[0])}</b><br>${texto(r[2])}<br><button type="button" class="mas" data-mas="${i}" aria-haspopup="dialog">📖 Ver más</button></div>`).join("")}</div>
      </section>
      <details class="bloque paso-plegable" id="paso-ejemplo">
        <summary><h2>💻 Ejemplo completo</h2></summary>
        <p>${texto(u.ejemplo_desc)}</p>
        ${u.nota ? `<p class="nota">⚠️ ${texto(u.nota)}</p>` : ""}
        ${figura(u.diagrama)}
        <p class="ayuda">${texto(ENTORNO[u.lang])}</p>
        <div class="botones">
          <button type="button" class="principal" id="btn-ver">▶ Ver ejecución</button>
          <button type="button" id="btn-copiar">📋 Copiar código</button>
          ${botonCodigo("ejemplo")}
        </div>
        <div class="laboratorio">
          <pre>${colorear(u.ejemplo, u.lang)}</pre>
          <pre class="consola" id="consola">¿Qué va a imprimir? Pensarlo y pulsar ▶</pre>
        </div>
        <p class="ayuda">La salida es la que dio este programa al ejecutarlo. Para probarlo, en <code>${u.carpeta}</code>: <code>${escapar(comando(u, "Ejemplo"))}</code></p>
        <p class="avanzar"><button type="button" class="principal" data-abrir="paso-reto">🎯 Seguir con el mini reto ↓</button></p>
      </details>
      <details class="bloque paso-plegable" id="paso-reto">
        <summary><h2>🎯 Mini reto</h2></summary>
        ${u.quiz.map((q, i) => `<div class="pregunta" data-pregunta="${i}"><p><b>${texto(q[0])}</b></p>${q[1].map((o, j) => `<button type="button" data-opcion="${j}">${texto(o)}</button>`).join("")}<p class="veredicto" aria-live="polite"></p></div>`).join("")}
        <p class="avanzar"><button type="button" class="principal" data-abrir="paso-ejercicio">✍️ Seguir con el ejercicio ↓</button></p>
      </details>
      <details class="bloque paso-plegable" id="paso-ejercicio">
        <summary><h2>✍️ Ejercicio</h2></summary>
        <p>${texto(u.ejercicio)}</p>
        <p class="ayuda">Trabajar en <code>${u.carpeta}/Ejercicio.${EXT[u.lang]}</code> y ejecutarlo con <code>${escapar(comando(u, "Ejercicio"))}</code></p>
        <pre>${colorear(u.inicio, u.lang)}</pre>
        <div class="botones">
          <button type="button" id="btn-copiar-inicio">📋 Copiar plantilla</button>
          <button type="button" id="btn-pista">💡 Pista</button>
          <button type="button" id="btn-esperada">👀 Salida esperada</button>
          <button type="button" id="btn-solucion">🔑 Solución</button>
        </div>
        <p class="analogia" id="pista" hidden>${texto(u.pista)}</p>
        <pre class="consola" id="esperada" hidden>${escapar(u.esperada)}</pre>
        <div id="solucion" hidden><pre>${colorear(u.solucion, u.lang)}</pre><p>${botonCodigo("solucion")}</p></div>
        <h2 class="siguiente">✅ Comprobar el resultado</h2>
        <textarea id="mi-salida" aria-label="Salida del programa" placeholder="Pegar aquí lo que imprimió el programa"></textarea>
        <div class="botones">
          <button type="button" class="principal" id="btn-comprobar">Comprobar</button>
          <button type="button" id="btn-hecha"></button>
        </div>
        <p class="veredicto" id="resultado" aria-live="polite"></p>
      </details>
      <p class="paso">
        <span>${u.n > 1 ? `<a href="#u${u.n - 1}">← Unidad ${u.n - 1}</a>` : ""}</span>
        <span>${u.n < unidades.length ? `<a href="#u${u.n + 1}">Unidad ${u.n + 1} →</a>` : ""}</span>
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
        <p>${texto(rama[2])}</p>
        <p><button type="button" class="mas" data-mas="${elegida}" aria-haspopup="dialog">📖 Ver más</button></p>
        ${explicacion(c.detalle)}
        <p class="rotulo">💻 En código</p>
        ${cuerpoConcepto(u, c, elegida)}`;
      panel.querySelector("[data-cerrar]").addEventListener("click", () => resaltar(elegida));
      panel.querySelectorAll("[data-copiar]").forEach(b => b.addEventListener("click", () => copiar(b, c.codigo)));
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
      consola.textContent = `$ ${comando(u, "Ejemplo")}\n`;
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
        div.querySelector(".veredicto").innerHTML = ok ? `🎉 ¡Correcto! ${texto(q[3])}` : "🤔 Casi. Intentar otra vez.";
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
      const limpiar = t => t.split("\n").map(l => l.trim()).filter(l => l && !l.startsWith("mysql:"));
      const mias = limpiar($("mi-salida").value);
      const bien = limpiar(u.esperada);
      const salida = $("resultado");
      if (!mias.length) { salida.textContent = "Primero hay que pegar la salida del programa."; return; }
      const falla = bien.findIndex((l, i) => l !== mias[i]);
      if (falla === -1 && mias.length === bien.length) {
        salida.textContent = "🎉 ¡Coincide! Ejercicio logrado.";
        marcar(true);
      } else {
        const n = falla === -1 ? bien.length : falla;
        salida.textContent = `🔎 Revisa la línea ${n + 1}: se esperaba «${bien[n] ?? "(nada más)"}» y se pegó «${mias[n] ?? "(nada)"}».`;
      }
    });
  }

  function navegar() {
    modal.close();
    const u = unidades.find(x => `#u${x.n}` === location.hash);
    u ? unidad(u) : inicio();
    pintarMenu(u?.n);
    document.title = u ? `${u.n}. ${u.titulo} · Backend y BD` : "Backend y Bases de Datos · resumen práctico";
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
