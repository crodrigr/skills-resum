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

  function colorear(codigo, lenguaje) {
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
    if (nombres.length < 2) return "";
    const rutas = u.archivos.map(a => a.ruta);
    const usadas = rutas.filter(r => nombres.includes(r.split("/").pop()));
    return `<p class="rotulo">🌳 Dónde está cada archivo</p>${arbol(u, rutas, new Map(usadas.map(r => [r, ["nuevo", "en este ejemplo"]])))}`;
  }

  // Árbol de la solución: el proyecto con lo que cambia, cuando son varios archivos.
  function arbolSolucion(u) {
    if (u.solucion.length < 2) return "";
    const rutas = [...new Set([...u.archivos, ...u.solucion].map(a => a.ruta))].sort((a, b) => a.localeCompare(b));
    const marcas = new Map(u.solucion.map(a => [a.ruta, a.nuevo ? ["nuevo", "archivo nuevo"] : ["cambiado", "se modifica"]]));
    return `<p class="rotulo">🌳 Qué cambia en el proyecto</p>${arbol(u, rutas, marcas)}`;
  }

  const programa = c => `
    <div class="laboratorio">
      <div>${c.partes.map(p => `<p class="nombre-archivo">📄 <code>${escapar(p.archivo)}</code></p>
        <pre>${colorear(p.codigo, p.archivo.split(".").pop())}</pre>`).join("")}</div>
      <div><p class="rotulo">Resultado real al ejecutarlo:</p><pre class="consola">${consolaHtml(c.salida)}</pre></div>
    </div>
    <p class="ayuda">Cada recuadro es un fragmento de un archivo del árbol. Los archivos completos están en «Ejemplo completo».</p>`;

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
      ${mas.map((t, k) => `<h3>${APARTADOS[k]}</h3><p>${texto(t)}</p>`).join("")}
      <div class="botones"><button type="button" class="principal" data-cerrar-modal>Entendido</button></div>`;
    modal.showModal();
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

  function pintarMenu(actual) {
    menu.innerHTML = `<a href="#inicio" class="${actual ? "" : "activa"}">🗺️ Mapa del curso</a>` +
      unidades.map(u => `<a href="#u${u.n}" class="${u.n === actual ? "activa" : ""} ${hechas.has(u.n) ? "hecha" : ""}">${escapar(rotulo(u))}</a>`).join("");
    document.getElementById("relleno").style.width = `${hechas.size / unidades.length * 100}%`;
    document.getElementById("conteo").textContent = `${hechas.size}/${unidades.length}`;
  }

  function inicio() {
    contenido.innerHTML = `
      <section class="bloque">
        <h1>🍃 Spring Boot en 8 unidades</h1>
        <p class="frase">Mapa, idea clave, ejemplo y ejercicio. Haz clic en una unidad del mapa para empezar.</p>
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

  function unidad(u) {
    const [antes, despues] = [unidades[unidades.indexOf(u) - 1], unidades[unidades.indexOf(u) + 1]];
    contenido.innerHTML = `
      <section class="bloque">
        <h1>${escapar(u.extra ? `${u.emoji} ${u.titulo}` : rotulo(u))}</h1>
        <p class="frase">${texto(u.frase)}</p>
        <div class="analogia">💡 <b>Para explicarlo:</b> ${texto(u.analogia)}<br><button type="button" class="mas" data-mas="" aria-haspopup="dialog">📖 Ver más</button></div>
      </section>
      ${u.secuencia ? `<section class="bloque" id="secuencia">
        <h2>🔄 Cómo funciona: autenticación y autorización</h2>
        <p><b>Autenticar</b> es saber quién eres; <b>autorizar</b>, decidir si puedes. Sigue los números del diagrama de arriba abajo.</p>
        ${figura(u.secuencia.svg, `<p class="rotulo">📝 Los pasos en palabras</p><ol class="puntos">${u.secuencia.pasos.map(p => `<li>${texto(p).replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")}</li>`).join("")}</ol>`)}
      </section>` : ""}
      <section class="bloque">
        <h2>🧠 Mapa mental</h2>
        <div class="mapa">${u.svg}</div>
        <p class="ayuda">👆 Toca una rama del mapa o una tarjeta para ver un ejemplo de ese concepto.</p>
        <div class="detalle" id="detalle" aria-live="polite" hidden></div>
        <div class="conceptos">${u.ramas.map((r, i) => `<div class="concepto" data-tarjeta="${i}" tabindex="0" style="--c:${COLORES[i % 6]}"><b>${texto(r[0])}</b><br>${texto(r[2])}<br><button type="button" class="mas" data-mas="${i}" aria-haspopup="dialog">📖 Ver más</button></div>`).join("")}</div>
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
      </details>
      <p class="paso">
        <span>${antes ? `<a href="#u${antes.n}">← ${nombreCorto(antes)}</a>` : ""}</span>
        <span>${despues ? `<a href="#u${despues.n}">${nombreCorto(despues)} →</a>` : `<a href="#inicio">Mapa del curso →</a>`}</span>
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

  function navegar() {
    modal.close();
    const u = unidades.find(x => `#u${x.n}` === location.hash);
    u ? unidad(u) : inicio();
    pintarMenu(u?.n);
    document.title = u ? `${rotulo(u)} · Spring Boot práctico` : "Spring Boot en 8 unidades · resumen práctico";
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
