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
    sql: "Se necesita el contenedor `bd-curso`: ver 🐳 Docker y conexión. El programa borra y vuelve a crear la base `practica`.",
    js: "Se necesita el contenedor `mongo-curso`: ver 🐳 Docker y conexión. El programa vacía la base `practica`.",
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

  /* Unidad visual: tablas que cambian por pasos. "!|x" problema, "*|x" repetida, "+|x" nueva, "-|x" borrada. */
  const MARCAS = { "!": "mal", "*": "repe", "+": "nueva", "-": "borrada", a: "parte-a", b: "parte-b" };
  const celda = v => {
    const m = v.match(/^([!*+\-ab])\|(.*)$/);
    return m ? `<td class="${MARCAS[m[1]]}">${escapar(m[2])}</td>` : `<td>${escapar(v)}</td>`;
  };
  const tablaDatos = t => `<figure class="tabla-datos"><figcaption>${escapar(t.nombre)}</figcaption>
    <table><thead><tr>${t.cols.map(c => `<th>${escapar(c)}</th>`).join("")}</tr></thead>
    <tbody>${t.filas.map(f => `<tr>${f.map(celda).join("")}</tr>`).join("")}</tbody></table></figure>`;
  const peticion = (pide, estado, cuerpo) => `<div class="intercambio">
    <div><p class="rotulo">📤 El cliente pide</p><pre>${escapar(pide)}</pre></div>
    <div><p class="rotulo">📥 El servidor responde</p><pre class="consola"><b class="estado e${estado[0]}">${escapar(estado)}</b>\n${escapar(cuerpo)}</pre></div></div>`;
  const eleccion = (q, i) => `<div class="eleccion" data-correcta="${q[2]}" data-porque="${escapar(q[3]).replace(/"/g, "&quot;")}">
    <p><b>${i + 1}. ${texto(q[0])}</b></p>
    <div class="botones">${q[1].map((o, j) => `<button type="button" data-elige="${j}">${texto(o)}</button>`).join("")}</div>
    <p class="veredicto" aria-live="polite"></p></div>`;
  /* Enunciado con [e:…] entidades, [a:…] atributos, [r:…] relaciones y [c:…] cantidades; se resaltan las pedidas. */
  const TIPOS = { e: "entidad", a: "atributo", r: "relación", c: "cantidad" };
  const enunciado = (t, ver) => `<blockquote class="enunciado"><p>${escapar(t).replace(/\[([earc]):([^\]]+)\]/g,
      (_, k, w) => ver.includes(k) ? `<mark class="m-${k}">${w}</mark>` : w)}</p>
    ${[...ver].map(k => `<span class="leyenda m-${k}">${TIPOS[k]}</span>`).join(" ")}</blockquote>`;
  const visor = pasos => `<div class="visor">
    <div class="pasos-botones" role="group" aria-label="Pasos">${pasos.map((p, i) =>
      `<button type="button" data-paso="${i}" aria-pressed="${i === 0}">${escapar(p.boton)}</button>`).join("")}</div>
    ${pasos.map((p, i) => `<div data-vista-paso="${i}" ${i ? "hidden" : ""}>
      ${p.enunciado ? enunciado(...p.enunciado) : ""}
      <div class="nota">${[].concat(p.nota).map(n => `<p>${texto(n)}</p>`).join("")}</div>
      ${p.docker ? `<div class="botones">${botonDocker(p.docker)}</div>` : ""}
      ${p.flujo ? `<div class="flujo">${p.flujo.map(([t, d, e]) => `<div class="caja ${e}"><b>${escapar(t)}</b><span>${escapar(d)}</span></div>`).join(`<span class="flecha" aria-hidden="true">→</span>`)}</div>` : ""}
      ${p.http ? peticion(...p.http) : ""}
      ${p.tablas.length ? `<div class="tablas">${p.tablas.map(tablaDatos).join("")}</div>` : ""}
      ${p.svg ? `<div class="dibujo">${p.svg}</div>` : ""}
      ${p.codigo ? `<div class="codigo-paso"><p class="rotulo">💻 Se escribe en el editor</p><pre data-fuente>${escapar(p.codigo)}</pre>
        <div class="botones"><button type="button" data-copiar-paso>📋 Copiar</button></div></div>` : ""}
      ${p.fuente ? `<div class="codigo-paso"><p class="rotulo">💻 Se escribe</p><pre data-fuente>${colorear(p.fuente, contenido.dataset.lang)}</pre>
        <p class="rotulo">📥 ${contenido.dataset.lang === "js" ? "MongoDB" : "MySQL"} responde</p><pre class="consola">${escapar(p.salida)}</pre>
        <div class="botones"><button type="button" data-copiar-paso>📋 Copiar este paso</button></div></div>` : ""}
      ${pasos.length > 5 ? `<div class="avance">${i ? `<button type="button" data-paso="${i - 1}">← Paso anterior</button>` : "<span></span>"}
        ${i < pasos.length - 1 ? `<button type="button" class="principal" data-paso="${i + 1}">Siguiente: ${escapar(pasos[i + 1].boton)} →</button>` : "<span></span>"}</div>` : ""}</div>`).join("")}
    ${pasos.some(p => p.tablas.length) ? `<p class="ayuda">🔑 clave primaria · 🔗 clave foránea · <span class="leyenda repe">destacado</span> <span class="leyenda mal">problema</span> <span class="leyenda nueva">nuevo</span></p>` : ""}
  </div>`;

  const modal = document.getElementById("modal");
  /* Panel único de Docker y conexión: se abre encima de la unidad sin perder el paso. */
  const botonDocker = cual => `<button type="button" data-docker="${cual}" aria-haspopup="dialog">🐳 Docker y conexión</button>`;
  const bloqueDocker = b => `<div class="bloque-docker codigo-paso"><h4>${texto(b.titulo)}</h4>
    ${b.fuente ? `<pre data-fuente>${escapar(b.fuente)}</pre><div class="botones"><button type="button" data-copiar-paso>📋 Copiar</button></div>` : ""}
    ${b.salida ? `<p class="rotulo">📥 Responde</p><pre class="consola">${escapar(b.salida)}</pre>` : ""}
    ${b.nota ? `<p class="ayuda">${texto(b.nota)}</p>` : ""}
    ${b.tablas.length ? `<div class="tablas">${b.tablas.map(tablaDatos).join("")}</div>` : ""}</div>`;
  function verDocker(cual) {
    modal.style.setProperty("--c", "#1c7ed6");
    modal.classList.add("ancho");
    modal.innerHTML = `
      <div class="modal-titulo">
        <h2 id="modal-titulo">🐳 Docker y conexión</h2>
        <button type="button" data-cerrar-modal aria-label="Cerrar">✖</button>
      </div>
      <p>${texto(window.DOCKER.intro)}</p>
      ${window.DOCKER.secciones.map(s => `<details class="seccion-docker" ${s.id === cual ? "open" : ""}><summary>${texto(s.titulo)}</summary>${s.bloques.map(bloqueDocker).join("")}</details>`).join("")}
      <div class="botones"><button type="button" class="principal" data-cerrar-modal>Ocultar</button></div>`;
    modal.showModal();
    modal.scrollTop = 0;
  }

  const APARTADOS = ["📘 ¿Qué es?", "🎯 ¿Para qué sirve?", "✅ ¿Por qué usarlo?", "🌍 Un caso real", "⚠️ Errores frecuentes"];

  // Ventana ancha con tablas de consulta
  const tablaRef = (cabeceras, filas) => `<div class="tabla-md"><table><thead><tr>${cabeceras.map(c => `<th>${c}</th>`).join("")}</tr></thead>
    <tbody>${filas.map(f => `<tr>${f.map((c, k) => `<td>${k === 0 ? `<b><code>${escapar(c)}</code></b>` : texto(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  function verTablas(titulo, apartados) {
    modal.className = "ancho";
    modal.style.setProperty("--c", "#1c7ed6");
    modal.innerHTML = `
      <div class="modal-titulo">
        <h2 id="modal-titulo">${titulo}</h2>
        <button type="button" data-cerrar-modal aria-label="Cerrar">✖</button>
      </div>
      ${apartados.map(([t, cabeceras, filas]) => `<h3>${t}</h3>${tablaRef(cabeceras, filas)}`).join("")}
      <div class="botones"><button type="button" class="principal" data-cerrar-modal>Entendido</button></div>`;
    modal.showModal();
    modal.scrollTop = 0;
  }

  // «La idea en detalle» y «Palabras clave», en ventana ancha
  function verApartado(u, cual) {
    const [titulo, bloques] = cual === "idea" ? ["🧭 La idea en detalle", u.idea]
      : ["📚 Palabras clave", [[["Término", "Significado"], ...u.glosario]]];
    modal.className = "ancho";
    modal.style.setProperty("--c", "#e8590c");
    modal.innerHTML = `
      <div class="modal-titulo">
        <h2 id="modal-titulo">${titulo}</h2>
        <button type="button" data-cerrar-modal aria-label="Cerrar">✖</button>
      </div>
      ${explicacion(bloques)}
      <div class="botones"><button type="button" class="principal" data-cerrar-modal>Entendido</button></div>`;
    modal.showModal();
    modal.scrollTop = 0;
  }

  function verMas(u, i) {        // i === null: la unidad completa
    const rama = i === null ? null : u.ramas[i];
    const titulo = rama ? rama[0] : `${u.emoji} ${u.titulo}`;
    const mas = rama ? u.conceptos[i].mas : u.mas;
    modal.className = "";
    modal.style.setProperty("--c", rama ? COLORES[i % 6] : "#e8590c");
    modal.innerHTML = `
      <div class="modal-titulo">
        <h2 id="modal-titulo">${texto(titulo)}</h2>
        <button type="button" data-cerrar-modal aria-label="Cerrar">✖</button>
      </div>
      ${mas.map((t, k) => `<h3>${APARTADOS[k]}</h3><p>${texto(t)}</p>`).join("")}
      ${rama ? `<details class="ver-hojas"><summary>🌿 Explicación de cada subnodo</summary><ul class="hojas">${u.conceptos[i].hojas.map(([h, t, d]) => `<li><b>${texto(h)}</b><span>${texto(t)}</span><span>${texto(d)}</span></li>`).join("")}</ul></details>` : ""}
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
    if (c.casos) return c.casos.map(eleccion).join("");
    const codigo = c.codigo ? `${figura(c.diagrama)}${programa(c, u.lang)}
      <div class="botones"><button type="button" data-copiar>📋 Copiar este ejemplo</button> ${botonCodigo("c" + i)}</div>` : "";
    if (!c.pasos) return codigo;
    return visor(c.pasos) + (codigo ? `<details class="ver-arbol"><summary>💻 Ver el código (opcional)</summary>${codigo}</details>` : "");
  }

  // Iconos del índice y de Preguntas: un emoji sobrio por tipo de entrada, el mismo para todos los temas
  const EMOJIS = { tema: "📘", pregunta: "💬", mapa: "🧭", proyecto: "📁", lista: "📋", numero: "🔢", azar: "🔀", jugar: "▶️" };
  const icono = k => `<span class="ico" aria-hidden="true">${EMOJIS[k]}</span>`;

  function pintarMenu(actual) {
    menu.innerHTML = `<a href="#inicio" class="${actual ? "" : "activa"}">${icono("mapa")} Mapa del curso</a>` +
      unidades.map(u => `<a href="#u${u.n}" class="${u.n === actual ? "activa" : ""} ${hechas.has(u.n) ? "hecha" : ""}">${icono("tema")} ${escapar(`${u.n}. ${u.titulo}`)}</a>`).join("") +
      `<a href="#docker" class="${actual === "docker" ? "activa" : ""}"><span class="ico" aria-hidden="true">🐳</span> Docker y conexión</a>` +
      `<a href="#preguntas" class="${actual === "preguntas" ? "activa" : ""}">${icono("pregunta")} Preguntas (${(window.PREGUNTAS || []).length})</a>` +
      (window.MINI ? `<a href="#mini" class="${actual === "mini" ? "activa" : ""}">${icono("proyecto")} Mini proyecto (1 hora)</a>` : "") +
      (window.PROYECTO ? `<a href="#proyecto" class="${actual === "proyecto" ? "activa" : ""}">${icono("proyecto")} Proyecto final</a>` : "");
    document.getElementById("relleno").style.width = `${hechas.size / unidades.length * 100}%`;
    document.getElementById("conteo").textContent = `${hechas.size}/${unidades.length}`;
  }

  function inicio() {
    contenido.innerHTML = `
      <section class="bloque">
        <h1>🗄️ Backend y Bases de Datos en 6 unidades</h1>
        <p class="frase">Mapa, idea clave, ejemplo, ejercicio, ejercicios propuestos y taller. Elegir una unidad en el mapa para empezar.</p>
        <div class="mapa">${window.MAPA_CURSO}</div>
      </section>
      <section class="bloque">
        <h2>Cómo estudiar cada unidad</h2>
        <p>El ejemplo, el mini reto y el ejercicio empiezan cerrados y se abren a medida que se avanza.</p>
        <ol>
          <li><b>Mirar el mapa</b> y tocar cada rama para ver un ejemplo de ese concepto.</li>
          <li><b>Predecir</b> qué imprime el ejemplo y pulsar ▶ para comprobarlo.</li>
          <li><b>Responder</b> el mini reto.</li>
          <li><b>Resolver</b> el ejercicio: en el computador, pegando la salida para verificarla, o eligiendo respuestas en las unidades visuales.</li>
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

  const ejemploVisual = u => `
      <details class="bloque paso-plegable" id="paso-ejemplo">
        <summary><h2>👀 Ejemplo completo, paso a paso</h2></summary>
        <p>${texto(u.ejemplo_desc)}</p>
        ${visor(u.pasos)}
        ${u.ejemplo ? `<details class="ver-arbol"><summary>💻 Ver el programa que lo hace (opcional)</summary>
          <p class="ayuda">${texto(ENTORNO[u.lang])}</p>
          <div class="botones">${botonDocker(u.lang === "js" ? "mongo" : "mysql")} <button type="button" id="btn-copiar">📋 Copiar código</button> ${botonCodigo("ejemplo")}</div>
          <div class="laboratorio"><pre>${colorear(u.ejemplo, u.lang)}</pre><pre class="consola">${escapar(u.salida)}</pre></div>
        </details>` : ""}
        <p class="avanzar"><button type="button" class="principal" data-abrir="paso-reto">🎯 Seguir con el mini reto ↓</button></p>
      </details>`;

  const ejercicioVisual = u => `
      <details class="bloque paso-plegable" id="paso-ejercicio">
        <summary><h2>✍️ Ejercicio</h2></summary>
        ${u.ejercicio && !u.inicio ? `<p>${texto(u.ejercicio)}</p>` : `<p>Elegir la respuesta correcta en cada caso.</p>`}
        ${u.tablas || u.tabla ? `<div class="tablas">${(u.tablas || [u.tabla]).map(tablaDatos).join("")}</div>` : ""}
        ${u.preguntas.map(eleccion).join("")}
        <div id="resultado-visual" hidden>
          <p class="mejora">${texto(u.logro || "🎉 ¡Ejercicio logrado! Así quedan las tablas en 3FN:")}</p>
          <div class="tablas">${(u.resultado || []).map(tablaDatos).join("")}</div>
        </div>
        <div class="botones"><button type="button" id="btn-hecha"></button></div>
        ${u.inicio ? `<details class="ver-arbol"><summary>💻 Reto opcional en Python</summary>
          <p>${texto(u.ejercicio)}</p>
          <p class="ayuda">Trabajar en <code>${u.carpeta}/Ejercicio.${EXT[u.lang]}</code>. ${texto(u.pista)}</p>
          <pre>${colorear(u.inicio, u.lang)}</pre>
          <details class="ver-arbol"><summary>🔑 Solución</summary><pre>${colorear(u.solucion, u.lang)}</pre>
            <pre class="consola">${escapar(u.esperada)}</pre>${botonCodigo("solucion")}</details>
        </details>` : ""}
      </details>`;

  const NIVELES = { "🟢": ["basico", "Básico"], "🟡": ["intermedio", "Intermedio"], "🔴": ["avanzado", "Avanzado"], "🏆": ["desafio", "Desafío"] };
  const CLAVE_EJ = "resumen-backend-bd-ejercicios";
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
    sol.querySelector(".sol-cuenta").textContent = hasta ? `Paso ${hasta} de ${total} a la vista` : `${total} pasos · todavía ocultos`;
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

  const TIPOS_SEC = [[/objetivo|qué se va a hacer/i, "meta"], [/código|ejemplo|partida/i, "codigo"], [/contexto|situación|problema/i, "contexto"],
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
      const tipo = (TIPOS_SEC.find(([re]) => re.test(p.t)) || [0, "otro"])[1];
      return `<section class="sec sec-${tipo}">${p.t ? `<h3>${texto(p.t)}</h3>` : ""}<div class="md">${window.mdAHtml(p.c.join("\n"), colorear)}</div></section>`;
    }).join("");
  }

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
          <div class="enun-ej">${enunciadoSecciones(e.enunciado)}</div>
          <details class="solucion-oculta">
            <summary>🔒 Ver la solución paso a paso</summary>
            ${e.pasos ? `<p class="ayuda">En cada paso se indica qué se hace, cómo se decide y qué resulta. Conviene intentar la respuesta antes de pasar al siguiente.</p>
            ${visor(e.pasos)}<div class="md">${window.mdAHtml(e.solucion, colorear)}</div>`
            : `<p class="ayuda">Intentarlo primero. Después destapar un paso a la vez y comparar con lo propio.</p>
            ${solucionPasos(e.solucion, false)}`}
          </details>
          <label class="resolvi"><input type="checkbox" data-resuelto="${id}"> ✅ Resuelto</label>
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
        <p>Conviene intentar cada uno antes de mirar. El enunciado se abre al tocarlo; la <b>solución</b> se destapa paso a paso y solo cuando se pida.</p>
        <div class="filtros" role="group" aria-label="Filtrar por nivel">
          ${filtros.map(([k, t, c], i) => `<button type="button" class="filtro" data-filtro="${k}" aria-pressed="${i === 0}">${t} <span>${c}</span></button>`).join("")}
        </div>
        ${d.ejercicios.map((e, i) => propuesto(e, false, `${u.n}-e${i}`)).join("")}
        <p class="avanzar"><button type="button" class="principal" data-abrir="paso-taller">🛠️ Seguir con el taller ↓</button></p>
      </details>
      <details class="bloque paso-plegable" id="paso-taller">
        <summary><h2>🛠️ Taller${d.talleres.length > 1 ? "es" : ""}</h2></summary>
        <p>Un trabajo más largo para hacer en el computador: seguir los pasos y comparar el resultado. La solución completa también se destapa paso a paso.</p>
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
  }

  function unidad(u) {
    contenido.dataset.lang = u.lang;
    contenido.innerHTML = `
      <section class="bloque">
        <h1>${u.emoji} ${u.n}. ${escapar(u.titulo)}</h1>
        <p class="frase">${texto(u.frase)}</p>
        <div class="analogia">💡 <b>Para explicarlo:</b> ${texto(u.analogia)}
        <p class="fila-mas"><button type="button" class="mas" data-mas="" aria-haspopup="dialog">📖 Ver más</button><button type="button" class="mas" data-unidad="idea" aria-haspopup="dialog">🧭 La idea en detalle</button><button type="button" class="mas" data-unidad="glosario" aria-haspopup="dialog">📚 Palabras clave</button></p></div>
      </section>
      <section class="bloque">
        <h2>🧠 Mapa mental</h2>
        <div class="mapa">${u.svg}</div>
        <p class="ayuda">👆 Tocar una rama del mapa para ver la explicación y un ejemplo de ese concepto.</p>
        <div class="detalle" id="detalle" aria-live="polite" hidden></div>
      </section>
      ${u.pasos ? ejemploVisual(u) : `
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
      </details>`}
      <details class="bloque paso-plegable" id="paso-reto">
        <summary><h2>🎯 Mini reto</h2></summary>
        ${u.quiz.map((q, i) => `<div class="pregunta" data-pregunta="${i}"><p><b>${texto(q[0])}</b></p>${q[1].map((o, j) => `<button type="button" data-opcion="${j}">${texto(o)}</button>`).join("")}<p class="veredicto" aria-live="polite"></p></div>`).join("")}
        <p class="avanzar"><button type="button" class="principal" data-abrir="paso-ejercicio">✍️ Seguir con el ejercicio ↓</button></p>
      </details>
      ${u.preguntas ? ejercicioVisual(u) : `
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
      </details>`}
      ${practica(u)}
      <p class="avanzar"><a class="enlace-boton" href="#preguntas/${u.n}">❓ Practicar las preguntas de esta unidad →</a></p>
      <p class="paso">
        <span>${u.n > 1 ? `<a href="#u${u.n - 1}">← Unidad ${u.n - 1}</a>` : ""}</span>
        <span>${u.n < unidades.length ? `<a href="#u${u.n + 1}">Unidad ${u.n + 1} →</a>` : ""}</span>
      </p>`;
    conectar(u);
    conectarPractica();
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
        <p>${texto(rama[2])}</p>
        <p class="fila-mas"><button type="button" class="mas" data-mas="${elegida}" aria-haspopup="dialog">📖 Ver más</button>${u.n === 1 && rama[0] === "API REST" ? `<button type="button" class="mas" data-http aria-haspopup="dialog">📊 Verbos y códigos</button>` : ""}${u.n === 5 && rama[0] === "DDL y tipos" ? `<button type="button" class="mas" data-tipos aria-haspopup="dialog">📊 Tipos de datos</button>` : ""}</p>
        ${explicacion(c.detalle)}
        <p class="rotulo">${c.casos ? "🧭 Elegir" : c.pasos ? "👀 Verlo" : "💻 En código"}</p>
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
    $("btn-ver")?.addEventListener("click", () => {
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
    $("btn-copiar")?.addEventListener("click", e => copiar(e.currentTarget, u.ejemplo));
    $("btn-copiar-inicio")?.addEventListener("click", e => copiar(e.currentTarget, u.inicio));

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
      $(boton)?.addEventListener("click", () => { $(panel).hidden = !$(panel).hidden; });
    }

    contenido.onclick = e => {          // respuestas de elegir: en los casos y en el ejercicio
      const b = e.target.closest("[data-elige]");
      if (!b) return;
      const div = b.closest(".eleccion");
      div.querySelectorAll("[data-elige]").forEach(x => x.classList.remove("bien", "mal"));
      const ok = b.dataset.elige === div.dataset.correcta;
      b.classList.add(ok ? "bien" : "mal");
      div.dataset.ok = ok ? "1" : "";
      div.querySelector(".veredicto").innerHTML = ok ? `✅ ${texto(div.dataset.porque)}` : "🤔 Casi. Mirar otra vez el ejemplo e intentarlo.";
      const ejercicio = div.closest("#paso-ejercicio");
      if (!ejercicio) return;
      const todo = [...ejercicio.querySelectorAll(".eleccion")].every(x => x.dataset.ok);
      $("resultado-visual").hidden = !todo;
      if (todo) marcar(true);
    };

    const etiquetaHecha = () => { $("btn-hecha").textContent = hechas.has(u.n) ? "↺ Marcar como pendiente" : "🏁 Marcar unidad como lograda"; };
    const marcar = valor => {
      valor ? hechas.add(u.n) : hechas.delete(u.n);
      guardar();
      pintarMenu(u.n);
      etiquetaHecha();
    };
    etiquetaHecha();
    $("btn-hecha").addEventListener("click", () => marcar(!hechas.has(u.n)));

    $("btn-comprobar")?.addEventListener("click", () => {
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

  const resaltar = (nombre, t) => {
    const ext = nombre.split(".").pop();
    return ["sql", "js"].includes(ext) ? colorear(t, ext) : escapar(t);
  };
  const PROYECTOS = {
    mini: () => window.MINI && ({ P: window.MINI, capas: window.CAPAS_MINI, clave: "resumen-backend-bd-mini",
      titulo: window.MINI.titulo, intro: window.MINI.intro, corto: "Mini proyecto" }),
    proyecto: () => window.PROYECTO && ({ P: window.PROYECTO, capas: window.CAPAS, clave: "resumen-backend-bd-proyecto",
      titulo: window.PROYECTO.titulo, intro: window.PROYECTO.intro, corto: "Proyecto final" }),
  };

  /* Árbol del proyecto con los archivos creados hasta un paso; los nuevos van resaltados. */
  function arbolPasos(raiz, rutas, nuevas, modificadas = new Set()) {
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

  /* Mini proyecto y proyecto final: el mismo recorrido por pasos de los talleres. */
  function proyecto(cual) {
    const { P, clave, titulo, intro } = PROYECTOS[cual]();
    let marcas = [];
    try { marcas = JSON.parse(localStorage.getItem(clave)) || []; } catch { /* sin almacenamiento */ }
    const plegable = (titulo, cuerpo, abierto) => `<details class="bloque paso-plegable" ${abierto ? "open" : ""}><summary><h2>${titulo}</h2></summary>${cuerpo}</details>`;
    const copiable = (codigo, html) => `<div class="codigo-paso"><pre>${html}</pre><pre data-fuente hidden>${escapar(codigo)}</pre>
      <div class="botones"><button type="button" data-copiar-paso>📋 Copiar</button></div></div>`;
    const archivo = a => {
      const nombre = a.ruta.split("/").pop();
      return `<p class="rotulo">📄 <code>${escapar(a.ruta)}</code></p>
        <ul class="por-que">${a.explica.map(x => `<li>${texto(x)}</li>`).join("")}</ul>
        ${copiable(a.codigo, resaltar(nombre, a.codigo))}`;
    };
    const orden = o => `<p class="rotulo">▶️ ${escapar(o.titulo)}</p>${copiable(o.codigo, escapar(o.codigo))}
      ${o.salida ? `<p class="rotulo">📥 Responde</p><pre class="consola salida-real">${escapar(o.salida)}</pre>` : ""}`;
    const n = P.pasos.length;
    const vista = (p, i) => `<div data-vista-paso="${i}" ${i ? "hidden" : ""}>
      ${p.enunciado ? enunciado(...p.enunciado) : ""}
      <div class="nota"><p><b>Qué se hace:</b> ${texto(p.titulo)}.</p><p><b>Cómo:</b> ${texto(p.como)}</p><p><b>Resultado:</b> ${texto(p.resultado)}</p></div>
      ${p.svg ? `<p class="rotulo">📐 Diagrama</p><div class="dibujo">${p.svg}</div>` : ""}
      ${p.rutas.length ? `<details class="ver-arbol" open><summary>🌳 Cómo va quedando la carpeta (en verde, lo nuevo)</summary>
        ${arbolPasos(P.raiz, [...new Set(P.pasos.slice(0, i + 1).flatMap(x => x.rutas))], new Set(p.rutas))}</details>` : ""}
      ${p.notas ? `<div class="md">${window.mdAHtml(p.notas, colorear)}</div>` : ""}
      ${p.archivos.map(archivo).join("")}
      ${p.ordenes.map(orden).join("")}
      <div class="avance">${i ? `<button type="button" data-paso="${i - 1}">← Paso anterior</button>` : "<span></span>"}
        ${i < n - 1 ? `<button type="button" class="principal" data-paso="${i + 1}">Siguiente: ${escapar(P.pasos[i + 1].boton)} →</button>` : "<span></span>"}</div>
    </div>`;
    contenido.innerHTML = `
      <section class="bloque">
        <h1>${escapar(titulo)}</h1>
        <p class="frase">${texto(P.objetivo)}</p>
        <p class="ayuda">${intro}</p>
      </section>
      ${plegable("🎯 Qué se va a construir", `<p><b>${P.menuTitulo}:</b></p><ol>${P.menu.map(t => `<li>${texto(t)}</li>`).join("")}</ol>
        <p><b>Reglas:</b></p><ul>${P.reglas.map(t => `<li>${texto(t)}</li>`).join("")}</ul>`)}
      <section class="bloque">
        <h2>🪜 El proyecto paso a paso</h2>
        <p class="ayuda">En cada paso se indica qué se hace, cómo se decide y qué resulta. Conviene intentarlo antes de pasar al siguiente.</p>
        <div class="visor">
          <div class="pasos-botones" role="group" aria-label="Pasos">${P.pasos.map((p, i) => `<button type="button" data-paso="${i}" aria-pressed="${i === 0}">${escapar(p.boton)}</button>`).join("")}</div>
          ${P.pasos.map(vista).join("")}
        </div>
      </section>
      ${plegable("🧯 Si algo falla", `<ul>${P.ayuda.map(x => `<li>${texto(x)}</li>`).join("")}</ul>`)}
      ${plegable("✅ Verificación final", `<ul class="lista-marcar">${P.verifica.map((t, i) => `<li><label><input type="checkbox" data-marca="${i}" ${marcas.includes(i) ? "checked" : ""}> ${texto(t)}</label></li>`).join("")}</ul>`)}`;
    contenido.querySelectorAll("[data-marca]").forEach(caja => caja.addEventListener("change", () => {
      const puestas = [...contenido.querySelectorAll("[data-marca]:checked")].map(x => Number(x.dataset.marca));
      try { localStorage.setItem(clave, JSON.stringify(puestas)); } catch { /* sin almacenamiento */ }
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
        <p class="frase">${banco.length} preguntas de las ${Object.keys(porUnidad).length} unidades, cada una con su respuesta. Se puede armar un cuestionario a medida.</p>
        <div class="preg-config">
          <fieldset>
            <legend>${icono("tema")} Temas <button type="button" class="enlace" data-temas="todos">todos</button> · <button type="button" class="enlace" data-temas="ninguno">ninguno</button></legend>
            <div class="temas">
              ${unidades.filter(u => porUnidad[u.n]).map(u => `<label class="tema"><input type="checkbox" name="tema" value="${u.n}" ${!elegida || elegida === u.n ? "checked" : ""}> ${icono("tema")} ${u.n}. ${escapar(u.titulo)} <span>${porUnidad[u.n] || 0}</span></label>`).join("")}
            </div>
          </fieldset>
          <div class="preg-fila">
            <fieldset>
              <legend>${icono("lista")} Tipo</legend>
              ${Object.entries(TIPOS_P).filter(([k]) => banco.some(q => q.tipo === k)).map(([k, t]) => `<label><input type="checkbox" name="tipo" value="${k}" checked> ${t}</label>`).join("")}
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
          ? `<textarea placeholder="Respuesta (opcional)" aria-label="Respuesta"></textarea>`
          : `<div class="opciones">${q.o.map(([l, t]) => `<label class="opcion" data-l="${l}"><input type="${q.tipo === "multiple" ? "checkbox" : "radio"}" name="p${i}" value="${l}"><b>${l}</b><span>${enLineaMd(t)}</span></label>`).join("")}</div>
             ${q.tipo === "multiple" ? `<p class="ayuda">Marcar todas las correctas.</p>` : ""}`}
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
      r.textContent = ok ? "🎉 ¡Correcto!" : "❌ Revisar la respuesta";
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
      if (!elegidas.length) { const r = card.querySelector(".resultado"); r.textContent = "Elegir al menos una opción"; r.className = "resultado"; return; }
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

  // La misma información de la ventana de Docker, como una opción del índice
  function paginaDocker() {
    contenido.innerHTML = `
      <section class="bloque">
        <h1>🐳 Docker y conexión</h1>
        <p class="frase">${texto(window.DOCKER.intro)}</p>
      </section>
      <section class="bloque">
        ${window.DOCKER.secciones.map((s, i) => `<details class="seccion-docker" ${i ? "" : "open"}><summary>${texto(s.titulo)}</summary>${s.bloques.map(bloqueDocker).join("")}</details>`).join("")}
      </section>`;
  }

  function navegar() {
    modal.close();
    const u = unidades.find(x => `#u${x.n}` === location.hash);
    const cual = ["#mini", "#proyecto"].includes(location.hash) && PROYECTOS[location.hash.slice(1)]() ? location.hash.slice(1) : null;
    const preg = location.hash.match(/^#preguntas(?:\/(\d+))?$/);
    const docker = location.hash === "#docker";
    docker ? paginaDocker() : preg ? preguntas(preg[1]) : cual ? proyecto(cual) : u ? unidad(u) : inicio();
    pintarMenu(docker ? "docker" : preg ? "preguntas" : cual ?? u?.n);
    document.title = docker ? "Docker y conexión · Backend y BD" : preg ? "Preguntas · Backend y BD" : cual ? `${PROYECTOS[cual]().corto} · Backend y BD` : u ? `${u.n}. ${u.titulo} · Backend y BD` : "Backend y Bases de Datos · resumen práctico";
    window.scrollTo(0, 0);
  }

  contenido.addEventListener("click", e => {
    const boton = e.target.closest("[data-ver], [data-escala]");
    if (boton) accionDiagrama(boton);
    const codigo = e.target.closest("[data-codigo]");
    if (codigo) explicar(unidades.find(x => `#u${x.n}` === location.hash), codigo.dataset.codigo);
    const docker = e.target.closest("[data-docker]");
    if (docker) verDocker(docker.dataset.docker);
    const copia = e.target.closest("[data-copiar-paso]");
    if (copia) copiar(copia, copia.closest(".codigo-paso").querySelector("[data-fuente]").textContent);
    const paso = e.target.closest("[data-paso]");
    if (paso) {
      const caja = paso.closest(".visor");
      caja.querySelectorAll(".pasos-botones [data-paso]").forEach(b => b.setAttribute("aria-pressed", b.dataset.paso === paso.dataset.paso));
      caja.querySelectorAll("[data-vista-paso]").forEach(v => { v.hidden = v.dataset.vistaPaso !== paso.dataset.paso; });
      if (!paso.closest(".pasos-botones")) caja.scrollIntoView({ behavior: "smooth", block: "start" });
    }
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
    if (e.target.closest("[data-http]")) verTablas("📊 Verbos y códigos HTTP", window.HTTP);
    if (e.target.closest("[data-tipos]")) verTablas("📊 Tipos de datos de MySQL", window.TIPOS_SQL);
    const apartado = e.target.closest("[data-unidad]");
    if (apartado) verApartado(unidades.find(x => `#u${x.n}` === location.hash), apartado.dataset.unidad);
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
  modal.addEventListener("click", e => {
    // clic en el fondo oscuro (el propio dialog) o en un botón de cerrar
    if (e.target === modal || e.target.closest("[data-cerrar-modal]")) modal.close();
    const copia = e.target.closest("[data-copiar-paso]");
    if (copia) copiar(copia, copia.closest(".codigo-paso").querySelector("[data-fuente]").textContent);
  });
  modal.addEventListener("close", () => modal.classList.remove("ancho"));

  document.getElementById("btn-proyectar").addEventListener("click", () => document.body.classList.toggle("clase"));
  window.addEventListener("hashchange", navegar);
  navegar();
})();
