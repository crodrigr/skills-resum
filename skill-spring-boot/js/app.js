(() => {
  const unidades = window.UNIDADES;
  const contenido = document.getElementById("contenido");
  const menu = document.getElementById("menu");
  const COLORES = ["#e8590c", "#1c7ed6", "#2f9e44", "#9c36b5", "#d6336c", "#0c8599"];
  const CLAVE = "resumen-spring-hechas";

  const leer = () => { try { return new Set(JSON.parse(localStorage.getItem(CLAVE)) || []); } catch { return new Set(); } };
  const hechas = leer();
  const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify([...hechas])); } catch { /* sin almacenamiento */ } };

  // Los apartados extra no llevan número de unidad.
  const nombreCorto = u => u.extra ? "Apartado " + u.corto : `Unidad ${u.n}`;
  const rotulo = u => u.extra ? `${u.emoji} Apartado: ${u.titulo.split(":")[0]}` : `${u.emoji} ${u.n}. ${u.titulo}`;
  const escapar = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const texto = t => escapar(t).replace(/`([^`]+)`/g, "<code>$1</code>");

  // Un resaltado por lenguaje: el orden de los grupos decide el color (comentario, texto, palabra, tipo, anotación).
  const JAVA = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])')|\b(abstract|boolean|break|case|catch|char|class|continue|default|do|double|else|enum|extends|false|final|finally|for|if|implements|import|int|interface|long|new|null|package|private|protected|public|record|return|static|super|switch|this|throw|throws|true|try|var|void|while)\b|\b([A-Z][a-zA-Z]+)\b|(@[A-Z]\w+)/g;
  const XML = /(<!--[\s\S]*?-->)|(>[^<\n]+(?=<))|(<\/?[\w.:-]+|\/?>|\?>)/g;
  const PROPIEDADES = /(^\s*#[^\n]*)|(=[^\n]*)/gm;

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
  function colorear(codigo, lenguaje) {
    if (lenguaje === "sql") return pintar(codigo, SQL);
    const tipo = lenguaje ?? (codigo.trimStart().startsWith("<") ? "xml" : /^\s*#|^[\w.-]+=/.test(codigo) ? "properties" : "java");
    let html = "", fin = 0;
    for (const m of codigo.matchAll(tipo === "xml" ? XML : tipo === "properties" ? PROPIEDADES : JAVA)) {
      const clase = ["c", "s", "k", "t", "a"][m.slice(1).findIndex(Boolean)];
      html += escapar(codigo.slice(fin, m.index)) + `<span class="${clase}">${escapar(m[0])}</span>`;
      fin = m.index + m[0].length;
    }
    return html + escapar(codigo.slice(fin));
  }

  // curl devuelve el JSON en una sola línea: aquí se muestra con sangría para que se lea.
  const formatear = salida => salida.split("\n").map(linea => {
    if (!/^\s*[[{].*[\]}]\s*$/.test(linea)) return linea;
    try { return JSON.stringify(JSON.parse(linea), null, 2); } catch { return linea; }
  }).join("\n");

  // Colores de la consola: la orden, el código HTTP y, dentro del JSON, claves, textos y valores.
  const PIEZAS = /("(?:\\.|[^"\\])*")(\s*:)?|\b(-?\d+(?:\.\d+)?|true|false|null)\b/g;
  const pintarLinea = linea => {
    if (/^(\$|# |curl )/.test(linea)) return `<span class="orden">${escapar(linea)}</span>`;
    const estado = linea.match(/^HTTP (\d)\d\d$/);
    if (estado) return `<span class="estado ${estado[1] === "2" ? "ok" : "error"}">${linea}</span>`;
    if (!/^\s*([[\]{}]|"|-?\d+,?$)/.test(linea)) return escapar(linea);      // log y texto plano
    let html = "", fin = 0;
    for (const m of linea.matchAll(PIEZAS)) {
      const clase = m[1] ? (m[2] ? "j-clave" : "j-texto") : "j-valor";
      html += escapar(linea.slice(fin, m.index)) + `<span class="${clase}">${escapar(m[1] ?? m[3])}</span>${m[2] ?? ""}`;
      fin = m.index + m[0].length;
    }
    return html + escapar(linea.slice(fin));
  };
  const consolaHtml = salida => formatear(salida).split("\n").map(pintarLinea).join("\n");

  const figura = (svg, extra = "") => svg ? `
    <div class="figura" data-zoom="1">
      <div class="figura-barra">
        <span class="rotulo">📐 Diagrama</span>
        <button type="button" data-ver aria-expanded="false">👁️ Mostrar</button>
        <span class="zoom" hidden>
          <button type="button" data-escala="-1" aria-label="Alejar" title="Alejar">➖</button>
          <output>100%</output>
          <button type="button" data-escala="1" aria-label="Acercar" title="Acercar">➕</button>
          <button type="button" data-escala="0" title="Volver al tamaño pequeño">↺</button>
        </span>
      </div>
      <div class="uml" hidden style="--ancho:${svg.match(/width="(\d+)"/)[1]}">${svg}</div>
      ${extra && `<div class="figura-extra" hidden>${extra}</div>`}
    </div>` : "";

  function accionDiagrama(boton) {
    const fig = boton.closest(".figura");
    const lienzo = fig.querySelector(".uml");
    if (boton.hasAttribute("data-ver")) {
      lienzo.hidden = !lienzo.hidden;
      fig.querySelector(".figura-extra")?.toggleAttribute("hidden", lienzo.hidden);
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
  /* Árbol del proyecto. `marcadas`: ruta → [clase, etiqueta] de los archivos que se resaltan. */
  function arbol(u, rutas, marcadas = new Map()) {
    const base = {};
    rutas.forEach(r => {
      const partes = r.split("/");
      const nombre = partes.pop();
      partes.reduce((nodo, c) => nodo[c + "/"] ??= {}, base)[nombre] = r;
    });
    const lineas = [`📁 ${u.carpeta.split("/").pop()}/`];
    const bajar = (nodo, margen) => Object.entries(nodo).forEach(([nombre, hijo], i, todos) => {
      const ultimo = i === todos.length - 1;
      // Las carpetas con una sola subcarpeta se juntan en una línea (src/main/java/...).
      while (typeof hijo === "object") {
        const dentro = Object.entries(hijo);
        if (dentro.length !== 1 || typeof dentro[0][1] !== "object") break;
        nombre += dentro[0][0];
        hijo = dentro[0][1];
      }
      const marca = marcadas.get(hijo);
      const etiqueta = marca ? `<span class="${marca[0]}">${escapar(nombre)}  ← ${marca[1]}</span>` : escapar(nombre);
      lineas.push(`${margen}${ultimo ? "└── " : "├── "}${etiqueta}`);
      if (typeof hijo === "object") bajar(hijo, margen + (ultimo ? "    " : "│   "));
    });
    bajar(base, "");
    return `<pre class="arbol">${lineas.join("\n")}</pre>`;
  }

  // Árbol de un concepto: solo cuando su fragmento sale de varios archivos.
  function arbolConcepto(u, c) {
    const nombres = c.archivo.split(", ");
    if (nombres.length < 2 && !c.rutas) return "";
    const rutas = c.rutas || u.archivos.map(a => a.ruta);
    const marca = nombre => c.nuevos?.includes(nombre) ? ["nuevo", "nuevo en esta rama"]
      : c.cambiados?.includes(nombre) ? ["cambiado", "cambia en esta rama"] : ["nuevo", "en este ejemplo"];
    const marcas = new Map(rutas.map(r => [r, r.split("/").pop()]).filter(([, n]) => nombres.includes(n)).map(([r, n]) => [r, marca(n)]));
    const aviso = c.rutas ? `<p>➕ <b>Esta rama no usa solo el «Ejemplo completo»:</b> parte de él y le añade clases propias. Para probarlas, créalas en <code>src/main/java/com/medisalud/</code>.</p>` : "";
    return `${aviso}<p class="rotulo">🌳 Dónde está cada archivo</p>${arbol(u, rutas, marcas)}`;
  }

  // Árbol de la solución: el proyecto con lo que cambia, cuando son varios archivos.
  function arbolSolucion(u) {
    if (u.solucion.length < 2) return "";
    const rutas = [...new Set([...u.archivos, ...u.solucion].map(a => a.ruta))].sort((a, b) => a.localeCompare(b));
    const marcas = new Map(u.solucion.map(a => [a.ruta, a.nuevo ? ["nuevo", "archivo nuevo"] : ["cambiado", "se modifica"]]));
    return `<p class="rotulo">🌳 Qué cambia en el proyecto</p>${arbol(u, rutas, marcas)}`;
  }

  // Clase completa; las líneas que explica la rama van resaltadas.
  function claseEntera(p) {
    const foco = new Set(p.foco);
    return `<pre class="${p.foco ? "con-foco" : ""}">${p.foco
      ? p.completo.split("\n").map((l, i) => `<span class="linea${foco.has(i) ? " foco" : ""}">${colorear(l, "java")}\n</span>`).join("")
      : colorear(p.completo, "java")}</pre>`;
  }
  // Por defecto, el fragmento de la rama; «Ver código completo» cambia a las clases enteras.
  const trozoDe = p => {
    const corto = `<pre>${colorear(p.codigo, p.archivo.split(".").pop())}</pre>`;
    return p.completo ? `<div data-corto>${corto}</div><div data-entero hidden>${claseEntera(p)}</div>` : corto;
  };
  const botonEntero = c => c.partes.some(p => p.completo)
    ? `<button type="button" class="mas" data-ver-entero aria-pressed="false">📄 Ver código completo</button>` : "";

  const programa = c => `
    <div class="laboratorio">
      <div>${c.partes.map(p => `<p class="nombre-archivo">📄 <code>${escapar(p.archivo)}</code></p>
        ${trozoDe(p)}`).join("")}</div>
      <div><p class="rotulo">Resultado real al ejecutarlo:</p><pre class="consola">${consolaHtml(c.salida)}</pre></div>
    </div>
    <p class="ayuda">${c.partes.some(p => p.completo) ? "Cada recuadro muestra lo que explica esta rama. Con «Ver código completo» aparecen las clases enteras, con esas líneas resaltadas." : "Cada recuadro muestra lo que explica esta rama."}</p>`;

  const modal = document.getElementById("modal");
  const APARTADOS = ["📘 ¿Qué es?", "🎯 ¿Para qué sirve?", "✅ ¿Por qué usarlo?", "⚠️ Ojo con esto"];

  // Unidad 1: origen, fechas y evolución de Spring Boot.
  function verHistoria() {
    modal.className = "ancho";
    modal.style.setProperty("--c", "#2f9e44");
    modal.innerHTML = `
      <div class="modal-titulo">
        <h2 id="modal-titulo">🕰️ Spring Boot: origen y evolución</h2>
        <button type="button" data-cerrar-modal aria-label="Cerrar">✖</button>
      </div>
      <div class="md">${window.mdAHtml(window.HISTORIA, c => `<pre>${escapar(c)}</pre>`)}</div>
      <p>🔗 <b>Fuentes:</b> ${window.HISTORIA_FUENTES.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join(" · ")}</p>
      <div class="botones"><button type="button" class="principal" data-cerrar-modal>Entendido</button></div>`;
    modal.showModal();
    modal.scrollTop = 0;
  }

  // Ventana ancha con todos los verbos y los códigos de estado (rama «Principios REST»).
  function verHttp() {
    const H = window.HTTP;
    const tabla = (cabeceras, filas, codigo) => `<div class="tabla-md"><table><thead><tr>${cabeceras.map(c => `<th>${c}</th>`).join("")}</tr></thead>
      <tbody>${filas.map(f => `<tr>${f.map((c, k) => `<td>${k === 0 ? `<b><code>${escapar(c)}</code></b>` : codigo.includes(k) ? `<code>${escapar(c)}</code>` : escapar(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    const codigos = filas => tabla(["Código", "Nombre", "Cuándo ocurre"], filas, []);
    modal.className = "ancho";
    modal.style.setProperty("--c", "#1c7ed6");
    modal.innerHTML = `
      <div class="modal-titulo">
        <h2 id="modal-titulo">📊 Verbos y códigos HTTP</h2>
        <button type="button" data-cerrar-modal aria-label="Cerrar">✖</button>
      </div>
      <h3>🔤 Verbos: cuándo usar cada uno</h3>
      ${tabla(["Verbo", "Cuándo usarlo", "Ejemplo", "En Spring", "¿Cambia datos?", "¿Repetirlo deja igual?", "Responde"], H.verbos, [2, 3])}
      <h3>✅ Códigos de éxito (2xx)</h3>${codigos(H.exito)}
      <h3>⚠️ Errores del cliente (4xx): el fallo está en la petición</h3>${codigos(H.cliente)}
      <h3>💥 Errores del servidor (5xx): el fallo está en el servidor</h3>${codigos(H.servidor)}
      <div class="botones"><button type="button" class="principal" data-cerrar-modal>Entendido</button></div>`;
    modal.showModal();
    modal.scrollTop = 0;
  }

  function verMas(u, i) {        // i === null: la unidad completa
    modal.className = "";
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
      ${rama ? `<details class="ver-hojas"><summary>🌿 Explicación de cada subnodo</summary><ul class="hojas">${u.conceptos[i].hojas.map(([h, t, d]) => `<li><b>${texto(h)}</b><span>${texto(t)}</span><span>${texto(d)}</span></li>`).join("")}</ul></details>` : ""}
      <div class="botones"><button type="button" class="principal" data-cerrar-modal>Entendido</button></div>`;
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
  }

  const botonCodigo = cual => `<button type="button" class="mas" data-codigo="${cual}" aria-haspopup="dialog">🧩 Explicar código</button>`;

  function explicar(u, cual) {      // cual: ejemplo, solucion o c<rama>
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

  const cuerpoConcepto = (u, c, i) => `${figura(c.diagrama)}${arbolConcepto(u, c)}${programa(c)}
    <div class="botones"><button type="button" data-copiar>📋 Copiar este ejemplo</button> ${botonCodigo("c" + i)}</div>`;

  // Un desplegable por archivo, con el contenido completo y su botón de copiar.
  const archivo = (a, clave) => {
    const corte = a.ruta.lastIndexOf("/");
    const carpeta = a.ruta.slice(0, corte + 1) || "la raíz del proyecto";
    const nombre = a.ruta.slice(corte + 1);
    const marca = a.nuevo === true ? ' <span class="marca">archivo nuevo</span>' : a.nuevo === false ? ' <span class="marca cambia">se modifica</span>' : "";
    return `<details class="archivo"><summary>📄 <code>${escapar(nombre)}</code>${marca}</summary>
      <p class="ayuda">📁 Va en <code>${escapar(carpeta)}</code></p>
      <pre>${colorear(a.codigo, a.lenguaje)}</pre>
      <div class="botones"><button type="button" class="mas" data-copiar-de="${clave}">📋 Copiar</button></div>
    </details>`;
  };

  // Iconos del índice y de Preguntas: un emoji sobrio por tipo de entrada, el mismo para todos los temas
  const EMOJIS = { tema: "📘", pregunta: "💬", mapa: "🧭", proyecto: "📁", lista: "📋", numero: "🔢", azar: "🔀", jugar: "▶️" };
  const icono = k => `<span class="ico" aria-hidden="true">${EMOJIS[k]}</span>`;

  function pintarMenu(actual) {
    menu.innerHTML = `<a href="#inicio" class="${actual ? "" : "activa"}">${icono("mapa")} Mapa del curso</a>` +
      unidades.map(u => `<a href="#u${u.n}" class="${u.n === actual ? "activa" : ""} ${hechas.has(u.n) ? "hecha" : ""}">${icono("tema")} ${escapar(u.extra ? "Apartado: " + u.titulo.split(":")[0] : `${u.n}. ${u.titulo}`)}</a>`).join("") +
      `<a href="#preguntas" class="${actual === "preguntas" ? "activa" : ""}">${icono("pregunta")} Preguntas (${(window.PREGUNTAS || []).length})</a>` +
      (window.MINI ? `<a href="#mini" class="${actual === "mini" ? "activa" : ""}">${icono("proyecto")} Mini proyecto (1 hora)</a>` : "") +
      (window.PROYECTO ? `<a href="#proyecto" class="${actual === "proyecto" ? "activa" : ""}">${icono("proyecto")} Proyecto final</a>` : "");
  }

  function inicio() {
    contenido.innerHTML = `
      <section class="bloque">
        <h1>🍃 Spring Boot en 8 unidades</h1>
        <p class="frase">Mapa, idea clave, ejemplo, ejercicio, ejercicios propuestos y taller. Haz clic en una unidad del mapa para empezar.</p>
        <div class="mapa">${window.MAPA_CURSO}</div>
      </section>
      <section class="bloque">
        <h2>Cómo estudiar cada unidad</h2>
        <p>El ejemplo, el mini reto y el ejercicio empiezan cerrados: ábrelos a medida que avances.</p>
        <ol>
          <li><b>Mira el mapa</b> y toca cada rama para ver un ejemplo de ese concepto.</li>
          <li><b>Predice</b> qué responde el ejemplo, pulsa ▶ y después ejecútalo tú.</li>
          <li><b>Responde</b> el mini reto.</li>
          <li><b>Programa</b> el ejercicio en tu computador y pega tu salida para verificarla.</li>
        </ol>
        <p class="ayuda">Necesitas JDK 21 o superior. Cada unidad es un proyecto completo en <code>codigo/</code>; la primera ejecución descarga las librerías desde Internet.</p>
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

  const NIVELES = { "🟢": ["basico", "Básico"], "🟡": ["intermedio", "Intermedio"], "🔴": ["avanzado", "Avanzado"], "🏆": ["desafio", "Desafío"] };
  const CLAVE_EJ = "resumen-spring-ejercicios";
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
          <details class="solucion-oculta">
            <summary>🔒 Ver la solución paso a paso</summary>
            <p class="ayuda">Inténtalo primero. Después ve destapando un paso a la vez y compara con lo tuyo.</p>
            ${solucionPasos(e.solucion, false)}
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
        <p>Intenta cada uno por tu cuenta. El enunciado se abre al tocarlo; la <b>solución</b> se destapa paso a paso y solo cuando tú quieras.</p>
        <div class="filtros" role="group" aria-label="Filtrar por nivel">
          ${filtros.map(([k, t, c], i) => `<button type="button" class="filtro" data-filtro="${k}" aria-pressed="${i === 0}">${t} <span>${c}</span></button>`).join("")}
        </div>
        ${d.ejercicios.map((e, i) => propuesto(e, false, `${u.n}-e${i}`)).join("")}
        <p class="avanzar"><button type="button" class="principal" data-abrir="paso-taller">🛠️ Seguir con el taller ↓</button></p>
      </details>
      <details class="bloque paso-plegable" id="paso-taller">
        <summary><h2>🛠️ Taller${d.talleres.length > 1 ? "es" : ""}</h2></summary>
        <p>Un trabajo más largo para hacer en tu computador: sigue los pasos y compara con los casos de prueba. La solución completa también se destapa paso a paso.</p>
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
    const [antes, despues] = [unidades[unidades.indexOf(u) - 1], unidades[unidades.indexOf(u) + 1]];
    contenido.innerHTML = `
      <section class="bloque">
        <h1>${escapar(u.extra ? `${u.emoji} ${u.titulo}` : rotulo(u))}</h1>
        <p class="frase">${texto(u.frase)}</p>
        <div class="analogia">💡 <b>Para explicarlo:</b> ${texto(u.analogia)}<br><button type="button" class="mas" data-mas="" aria-haspopup="dialog">📖 Ver más</button>${u.n === 1 ? ` <button type="button" class="mas" data-historia aria-haspopup="dialog">🕰️ Historia y evolución</button>` : ""}</div>
      </section>
      ${u.secuencia ? `<section class="bloque" id="secuencia">
        <h2>🔄 Cómo funciona: autenticación y autorización</h2>
        <p><b>Autenticar</b> es saber quién eres; <b>autorizar</b>, decidir si puedes. Sigue los números del diagrama de arriba abajo.</p>
        ${figura(u.secuencia.svg, `<p class="rotulo">📝 Los pasos en palabras</p><ol class="puntos">${u.secuencia.pasos.map(p => `<li>${texto(p).replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")}</li>`).join("")}</ol>`)}
      </section>` : ""}
      <section class="bloque">
        <h2>🧠 Mapa mental</h2>
        <div class="mapa">${u.svg}</div>
        <p class="ayuda">👆 Toca una rama del mapa para ver la explicación y un ejemplo de ese concepto.</p>
        <div class="detalle" id="detalle" aria-live="polite" hidden></div>
      </section>
      <details class="bloque paso-plegable" id="paso-ejemplo">
        <summary><h2>💻 Ejemplo completo</h2></summary>
        <p>${texto(u.ejemplo_desc)}</p>
        ${figura(u.diagrama)}
        <p class="ayuda">Proyecto listo para ejecutar en <code>${u.carpeta}/</code>. Desde esa carpeta:</p>
        <pre>./mvnw spring-boot:run        # Windows: mvnw.cmd spring-boot:run</pre>
        <p class="rotulo">🌳 Estructura del proyecto</p>
        ${arbol(u, u.archivos.map(a => a.ruta))}
        <p class="rotulo">Archivos (toca uno para verlo)</p>
        ${u.archivos.map((a, i) => archivo(a, `archivos:${i}`)).join("")}
        <div class="botones">
          <button type="button" class="principal" id="btn-ver">▶ Ver ejecución</button>
          ${botonCodigo("ejemplo")}
        </div>
        <pre class="consola" id="consola">¿Qué crees que va a responder? Piénsalo y pulsa ▶</pre>
        <p class="ayuda">${u.web ? "La salida es la que dio este proyecto al ejecutarlo. Las órdenes curl se escriben en otra terminal (en Windows, Git Bash)." : "La salida es la que dio este proyecto al ejecutarlo. Es un programa de consola: termina solo."}</p>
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
        <p class="ayuda">Trabaja sobre el proyecto de <code>${u.carpeta}/</code>. Después de cambiar el código, detén la aplicación y vuelve a arrancarla.</p>
        <p class="rotulo">${u.web ? "Para probarlo:" : "Ejecútalo y busca las líneas que empiezan por «Resultado:»"}</p>
        <pre>${escapar(u.prueba.join("\n"))}</pre>
        <div class="botones">
          <button type="button" id="btn-pista">💡 Pista</button>
          <button type="button" id="btn-esperada">👀 Salida esperada</button>
          <button type="button" id="btn-solucion">🔑 Solución</button>
        </div>
        <p class="analogia" id="pista" hidden>${texto(u.pista)}</p>
        <pre class="consola" id="esperada" hidden>${consolaHtml(u.esperada)}</pre>
        <div id="solucion" hidden>
          <p class="ayuda">Solo los archivos que cambian (también están en <code>${u.carpeta}/solucion/</code>).</p>
          ${arbolSolucion(u)}
          ${u.solucion.map((a, i) => archivo(a, `solucion:${i}`)).join("")}
          <p>${botonCodigo("solucion")}</p>
        </div>
        <h2 class="siguiente">✅ Comprueba tu resultado</h2>
        <textarea id="mi-salida" aria-label="Salida de tu programa" placeholder="Pega aquí lo que respondió tu aplicación"></textarea>
        <div class="botones">
          <button type="button" class="principal" id="btn-comprobar">Comprobar</button>
          <button type="button" id="btn-hecha"></button>
        </div>
        <p class="veredicto" id="resultado" aria-live="polite"></p>
        ${window.EJERCICIOS?.[u.n] ? `<p class="avanzar"><button type="button" class="principal" data-abrir="paso-ejercicios">📝 Seguir con más ejercicios ↓</button></p>` : ""}
      </details>
      ${practica(u)}
      ${window.EJERCICIOS?.[u.n] ? `<p class="avanzar"><a class="enlace-boton" href="#preguntas/${u.n}">❓ Practicar las preguntas de esta unidad →</a></p>` : ""}
      <p class="paso">
        <span>${antes ? `<a href="#u${antes.n}">← ${nombreCorto(antes)}</a>` : ""}</span>
        <span>${despues ? `<a href="#u${despues.n}">${nombreCorto(despues)} →</a>` : `<a href="#inicio">Mapa del curso →</a>`}</span>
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
        <p class="fila-mas"><button type="button" class="mas" data-mas="${elegida}" aria-haspopup="dialog">📖 Ver más</button>${botonEntero(c)}${u.n === 5 && rama[0] === "Principios REST" ? `<button type="button" class="mas" data-http aria-haspopup="dialog">📊 Verbos y códigos</button>` : ""}</p>
        ${cuerpoConcepto(u, c, elegida)}`;
      panel.querySelector("[data-cerrar]").addEventListener("click", () => resaltar(elegida));
      const entero = panel.querySelector("[data-ver-entero]");
      const verEntero = () => entero?.getAttribute("aria-pressed") === "true";
      entero?.addEventListener("click", () => {
        const si = !verEntero();
        entero.setAttribute("aria-pressed", si);
        entero.textContent = si ? "✂️ Ver solo lo de esta rama" : "📄 Ver código completo";
        panel.querySelectorAll("[data-corto]").forEach(d => d.hidden = si);
        panel.querySelectorAll("[data-entero]").forEach(d => d.hidden = !si);
      });
      // «Copiar» da lo que se está viendo
      panel.querySelectorAll("[data-copiar]").forEach(b => b.addEventListener("click", () =>
        copiar(b, verEntero() ? c.partes.map(p => p.completo || p.codigo).join("\n\n") : c.codigo)));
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
      const ejecucion = [u.arranque, ...u.pasos.map(p => `$ ${p.orden}\n${p.respuesta}`)].filter(Boolean).join("\n\n");
      const lineas = [u.web ? "$ ./mvnw spring-boot:run" : "$ ./mvnw -q spring-boot:run", ...formatear(ejecucion).split("\n")];
      const consola = $("consola");
      consola.textContent = "";
      let i = 0;
      reloj = setInterval(() => {
        if (!consola.isConnected || i >= lineas.length) return clearInterval(reloj);
        consola.insertAdjacentHTML("beforeend", pintarLinea(lineas[i++]) + "\n");
      }, 60);
    });
    contenido.querySelectorAll("[data-copiar-de]").forEach(b => b.addEventListener("click", () => {
      const [lista, i] = b.dataset.copiarDe.split(":");
      copiar(b, u[lista][i].codigo);
    }));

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
      const limpiar = t => formatear(t).split("\n").map(l => l.trim()).filter(Boolean);
      // se ignoran las órdenes pegadas junto a la respuesta y, en consola, el resto del log
      const mias = limpiar($("mi-salida").value).filter(l => !/^(\$|#|curl |> )/.test(l) && (u.web || l.startsWith("Resultado:")));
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

  const resaltar = (nombre, t) => {
    const ext = nombre.split(".").pop();
    return ["java", "sql", "xml"].includes(ext) ? colorear(t, ext) : ["yml", "properties"].includes(ext) ? colorear(t, "properties") : escapar(t);
  };
  const PROYECTOS = {
    mini: () => window.MINI && ({ P: window.MINI, capas: window.CAPAS_MINI, clave: "resumen-spring-mini",
      titulo: window.MINI.titulo, intro: window.MINI.intro, corto: "Mini proyecto" }),
    proyecto: () => window.PROYECTO && ({ P: window.PROYECTO, capas: window.CAPAS, clave: "resumen-spring-proyecto",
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
        <p class="ayuda">📁 Guárdalo en <code>${carpeta ? escapar(carpeta) : "la raíz del proyecto"}</code> con el nombre <code>${escapar(nombre)}</code></p>
        ${codigo}
        <div class="botones">${copia(`a:${i}:${j}`)}
          <button type="button" class="mas" data-explica="${i}:${j}" aria-haspopup="dialog">🧩 Explicar código</button></div>
      </details>`;
    };
    const arbolDe = (p, i) => arbolPasos(P.raiz, [...new Set(P.pasos.slice(0, i + 1).flatMap(x => x.rutas))],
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
          ? `<p class="ayuda">🌳 En <b class="verde">verde</b>, lo que haces en este paso.</p>${arbolDe(p, i)}`
          : `<details class="ver-arbol"><summary>🌳 Cómo va quedando el proyecto</summary>${arbolDe(p, i)}</details>`) : ""}
        <p>${texto(p.idea)}</p>
        ${p.archivos.length > enOpcion("archivos").size ? `<p class="ayuda">${p.archivos.length - enOpcion("archivos").size === 1 ? "1 archivo" : `${p.archivos.length - enOpcion("archivos").size} archivos, créalos todos`}. Toca cada uno para verlo y copiarlo.</p>` : ""}
        ${p.archivos.map((a, j) => enOpcion("archivos").has(j) ? "" : archivo(a, i, j)).join("")}
        ${compila ? `${pestanas}${nota}${ordenes}` : `${ordenes}${pestanas}${nota}`}
        ${p.puntos.length ? `<ul>${p.puntos.map(x => `<li>${texto(x)}</li>`).join("")}</ul>` : ""}`);
    };
    contenido.innerHTML = `
      <section class="bloque">
        <h1>${escapar(titulo)}</h1>
        <p class="frase">${texto(P.objetivo)}</p>
        <p class="ayuda">${intro}</p>
      </section>
      ${plegable("🎯 Qué vas a construir", `<p><b>${P.menuTitulo || "Menú"}:</b></p><ol>${P.menu.map(t => `<li>${texto(t)}</li>`).join("")}</ol>
        <p><b>Reglas:</b></p><ul>${P.reglas.map(t => `<li>${texto(t)}</li>`).join("")}</ul>`)}
      ${plegable("🌳 Árbol completo y capas del proyecto", `${capas}<p>Todas las rutas se cuentan desde la carpeta <code>${P.raiz}</code>. En cada archivo Java, la línea <code>package</code> debe coincidir con su carpeta.</p>
        ${arbolPasos(P.raiz, [...new Set(P.pasos.flatMap(p => p.rutas))], new Set())}`)}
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
        <p class="frase">${banco.length} preguntas de las ${Object.keys(porUnidad).length} unidades, cada una con su respuesta. Crea un cuestionario a tu medida.</p>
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
          ? `<textarea placeholder="Escribe aquí tu respuesta (opcional)" aria-label="Tu respuesta"></textarea>`
          : `<div class="opciones">${q.o.map(([l, t]) => `<label class="opcion" data-l="${l}"><input type="${q.tipo === "multiple" ? "checkbox" : "radio"}" name="p${i}" value="${l}"><b>${l}</b><span>${enLineaMd(t)}</span></label>`).join("")}</div>
             ${q.tipo === "multiple" ? `<p class="ayuda">Marca todas las correctas.</p>` : ""}`}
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
      r.textContent = ok ? "🎉 ¡Correcto!" : "❌ Revisa la respuesta";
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
      if (!elegidas.length) { const r = card.querySelector(".resultado"); r.textContent = "Elige al menos una opción"; r.className = "resultado"; return; }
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

  function navegar() {
    modal.close();
    const u = unidades.find(x => `#u${x.n}` === location.hash);
    const cual = ["#mini", "#proyecto"].includes(location.hash) && PROYECTOS[location.hash.slice(1)]() ? location.hash.slice(1) : null;
    const preg = location.hash.match(/^#preguntas(?:\/(\d+))?$/);
    preg ? preguntas(preg[1]) : cual ? proyecto(cual) : u ? unidad(u) : inicio();
    pintarMenu(preg ? "preguntas" : cual ?? u?.n);
    document.title = preg ? "Preguntas · Spring Boot práctico" : cual ? `${PROYECTOS[cual]().corto} · Spring Boot práctico` : u ? `${rotulo(u)} · Spring Boot práctico` : "Spring Boot en 8 unidades · resumen práctico";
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
    if (e.target.closest("[data-http]")) verHttp();
    if (e.target.closest("[data-historia]")) verHistoria();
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
  });
  modal.addEventListener("close", () => modal.classList.remove("ancho"));

  document.getElementById("btn-proyectar").addEventListener("click", () => document.body.classList.toggle("clase"));
  window.addEventListener("hashchange", navegar);
  navegar();
})();
