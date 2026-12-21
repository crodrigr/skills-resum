(() => {
  const unidades = window.UNIDADES;
  const PROY = window.PROYECTOS;
  const contenido = document.getElementById("contenido");
  const menu = document.getElementById("menu");
  const COLORES = ["#e8590c", "#1c7ed6", "#2f9e44", "#9c36b5", "#d6336c", "#0c8599"];
  const CLAVE = "resumen-ia-hechas";
  const PRACTICAS = [
    ["01-ollama-docker", "🦙", "Ollama con Docker", "Un modelo de IA en tu PC: terminal, API y parámetros.", "#495057"],
    ["02-rag-documentos", "📚", "RAG con documentos", "Indexa archivos, pregunta desde un chat y publícalo como API.", "#e8590c"],
    ["03-openrouter", "☁️", "OpenRouter", "Modelos en la nube: conectar, indexar y consultar.", "#7048e8"],
    ["04-rag-bd-relacional", "🗄️", "RAG sobre PostgreSQL", "Indexa tablas SQL en Qdrant y pregunta desde un chat de n8n.", "#1971c2"],
    ["06-asistente-api", "🤖", "Asistente con API", "Una pregunta: página web, un solo controlador en Spring Boot y n8n.", "#0c8599"],
  ];

  // Prácticas que no salen en el menú ni en las tarjetas: se llega a ellas con el enlace discreto de «Prácticas y proyectos».
  const OCULTAS = [["05-proyecto-final-basico", "🛠️", "Soporte TI con IA y RAG"]];

  const leer = () => { try { return new Set(JSON.parse(localStorage.getItem(CLAVE)) || []); } catch { return new Set(); } };
  const hechas = leer();
  const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify([...hechas])); } catch { /* sin almacenamiento */ } };

  const escapar = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const texto = t => escapar(t).replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/\*([^*]+)\*/g, "<i>$1</i>").replace(/`([^`]+)`/g, "<code>$1</code>");

  const PATRON = /(\/\/[^\n]*)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])')|\b(abstract|boolean|break|case|catch|char|class|continue|default|do|double|else|enum|extends|false|final|finally|for|if|implements|import|int|interface|new|null|private|protected|public|record|return|static|super|switch|this|throw|throws|true|try|void|while|package|var|long|float|byte|short|instanceof|synchronized|assert|sealed|permits|yield)\b|\b([A-Z][a-zA-Z]+)\b/g;
  // XML (pom.xml): comentarios, textos entre comillas, etiquetas y atributos
  const PATRON_XML = /(<!--[\s\S]*?-->)|("[^"\n]*")|(<\?xml|\?>|<\/?[A-Za-z][\w:.-]*|\/?>)|([\w:.-]+(?==))/g;
  // Otros lenguajes: cada grupo del patrón es un tipo de pieza (c comentario, s texto, k palabra clave, t nombre, n número o variable)
  const hacer = partes => ({ clases: partes.map(p => p[0]), re: new RegExp(partes.map(p => `(${p[1]})`).join("|"), "gm") });
  const CADENA = `"(?:\\\\.|[^"\\\\\\n])*"|'[^'\\n]*'`;
  const SHELL = [["c", "#.*$"], ["s", CADENA], ["n", "\\$\\{[^}\\n]*\\}|\\$\\w+"],
    ["k", "\\b(?:docker|compose|curl|mvn|mvnw|java|ollama|echo|cd|export|git|npm|sudo|mkdir|exec|pull|run|Invoke-RestMethod|Invoke-WebRequest|Write-Host)\\b"], ["t", "(?<=\\s)--?[A-Za-z][\\w-]*"]];
  const OTROS = {
    properties: hacer([["c", "^\\s*#.*$"], ["s", "(?<==)[^\\n]*"], ["t", "^[\\w.\\[\\]-]+(?=\\s*=)"]]),
    json: hacer([["t", `"(?:\\\\.|[^"\\\\\\n])*"(?=\\s*:)`], ["s", `"(?:\\\\.|[^"\\\\\\n])*"`], ["k", "\\b(?:true|false|null)\\b"], ["n", "-?\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b"]]),
    bash: hacer(SHELL), sh: hacer(SHELL), powershell: hacer(SHELL),
  };
  function colorear(codigo, lengua = "java") {
    if (OTROS[lengua]) {
      const { clases, re } = OTROS[lengua];
      let html = "", fin = 0;
      for (const m of codigo.matchAll(re)) {
        if (!m[0]) continue;
        html += escapar(codigo.slice(fin, m.index)) + `<span class="${clases[m.slice(1).findIndex(x => x !== undefined)]}">${escapar(m[0])}</span>`;
        fin = m.index + m[0].length;
      }
      return html + escapar(codigo.slice(fin));
    }
    let html = "", fin = 0;
    for (const m of codigo.matchAll(lengua === "xml" ? PATRON_XML : PATRON)) {
      const clase = m[1] ? "c" : m[2] ? "s" : m[3] ? "k" : "t";
      html += escapar(codigo.slice(fin, m.index)) + `<span class="${clase}">${escapar(m[0])}</span>`;
      fin = m.index + m[0].length;
    }
    return html + escapar(codigo.slice(fin));
  }
  const md = t => `<div class="md">${window.mdAHtml(t, colorear)}</div>`;

  async function copiar(boton, codigo) {
    try {
      await navigator.clipboard.writeText(codigo);
      boton.textContent = "✔ Copiado";
    } catch {
      boton.textContent = "Selecciona y usa Ctrl+C";
    }
  }
  function botonesCopiar(raiz) {
    raiz.querySelectorAll(".md pre:not(.mermaid)").forEach(pre => {
      const caja = document.createElement("div"), b = document.createElement("button");
      caja.className = "con-copia";
      b.type = "button";
      b.textContent = "📋 Copiar";
      b.addEventListener("click", () => copiar(b, pre.textContent));
      pre.replaceWith(caja);
      caja.append(pre, b);
    });
  }

  const EMOJIS = { tema: "📘", pregunta: "💬", mapa: "🧭", proyecto: "📁", lista: "📋", numero: "🔢", azar: "🔀", jugar: "▶️" };
  const icono = k => `<span class="ico" aria-hidden="true">${EMOJIS[k]}</span>`;

  function pintarMenu(actual) {
    menu.innerHTML = `<a href="#inicio" class="${actual ? "" : "activa"}">${icono("mapa")} Mapa del curso</a>` +
      unidades.map(u => `<a href="#u${u.n}" class="${u.n === actual ? "activa" : ""} ${hechas.has(u.n) ? "hecha" : ""}">${icono("tema")} ${u.n}. ${escapar(u.titulo)}</a>`).join("") +
      `<a href="#preguntas" class="${actual === "preguntas" ? "activa" : ""}">${icono("pregunta")} Preguntas (${window.PREGUNTAS.length})</a>` +
      `<a href="#proyectos" class="${actual === "proyectos" ? "activa" : ""}">${icono("proyecto")} Prácticas y proyectos</a>`;
  }

  const tarjeta = (href, emoji, titulo, frase, color) =>
    `<a class="tarjeta" href="${href}" style="--c:${color}"><b>${emoji} ${escapar(titulo)}</b><span>${escapar(frase)}</span></a>`;
  const relacionada = ref => {
    const [tipo, id] = ref.split(":");
    if (tipo === "p") { const [d, e, t, f, c] = PRACTICAS.find(p => p[0] === id); return tarjeta(`#practica/${d}`, e, t, f, c); }
    const g = PROY.find(p => p.id === id);
    return tarjeta(`#proyecto/${g.id}`, g.emoji, g.titulo, g.intro, "#0c8599");
  };

  function inicio() {
    contenido.innerHTML = `
      <section class="bloque">
        <h1>🤖 IA conversacional en ${unidades.length} unidades</h1>
        <p class="frase">Mapa, conceptos, ejemplos, ejercicios, taller, preguntas y proyectos. Haz clic en una unidad del mapa para empezar.</p>
        <div class="mapa">${window.MAPA_CURSO}</div>
      </section>
      <section class="bloque">
        <h2>Cómo estudiar cada unidad</h2>
        <p>Los ejemplos, el mini reto y los ejercicios empiezan cerrados: ábrelos a medida que avances.</p>
        <ol>
          <li><b>Mira el mapa</b> y toca cada concepto para ver su explicación y su analogía.</li>
          <li><b>Revisa los ejemplos</b> completos.</li>
          <li><b>Responde</b> el mini reto.</li>
          <li><b>Resuelve</b> los ejercicios y el taller antes de destapar la solución.</li>
          <li><b>Construye</b> la práctica o el proyecto relacionado.</li>
        </ol>
      </section>`;
  }

  const lista = window.EJERCICIOS;
  const NIVELES = { "🟢": ["basico", "Básico"], "🟡": ["intermedio", "Intermedio"], "🔴": ["avanzado", "Avanzado"], "🏆": ["desafio", "Desafío"] };
  const CLAVE_EJ = "resumen-ia-ejercicios";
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
    if (!mermaidListo) { window.mermaid.initialize({ startOnLoad: false, theme: "dark", securityLevel: "strict" }); mermaidListo = true; }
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
          ${e.solucion ? `<details class="solucion-oculta">
            <summary>🔒 Ver la solución paso a paso</summary>
            <p class="ayuda">Inténtalo primero. Después ve destapando un paso a la vez y compara con lo tuyo.</p>
            ${solucionPasos(e.solucion, false)}
          </details>` : ""}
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
        <p>Un trabajo más largo, en equipo: sigue los retos en orden.</p>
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
    const ejemplos = Object.values(u.ejemplos);
    const hayPractica = !!lista[u.n];
    const plegable = (id, titulo, cuerpo) => cuerpo ? `<details class="bloque paso-plegable" id="${id}"><summary><h2>${titulo}</h2></summary>${cuerpo}</details>` : "";
    contenido.innerHTML = `
      <section class="bloque">
        <h1>${u.emoji} ${u.n}. ${escapar(u.titulo)}</h1>
        <p class="frase">${texto(u.frase)}</p>
        <div class="analogia">💡 <b>Para explicarlo:</b> ${texto(u.analogia)}</div>
      </section>
      <section class="bloque">
        <h2>🧠 Mapa mental</h2>
        <div class="mapa">${u.svg}</div>
        <p class="ayuda">👆 Toca un concepto del mapa para ver la explicación y su ejemplo.</p>
        <div class="detalle" id="detalle" aria-live="polite" hidden></div>
      </section>
      ${plegable("paso-ejemplos", `💻 Ejemplos <small>(${ejemplos.length})</small>`, ejemplos.map(e =>
        `<details class="archivo"><summary>📄 ${texto(e.titulo)}</summary>${md(e.md)}</details>`).join(""))}
      ${plegable("paso-reto", "🎯 Mini reto", u.reto.map((q, i) => `<div class="pregunta" data-pregunta="${i}">${md(q.q)}${q.o.map(([l, t]) =>
        `<button type="button" data-opcion="${l}">${l}) ${texto(t)}</button>`).join("")}<p class="veredicto" aria-live="polite"></p></div>`).join(""))}
      ${hayPractica ? practica(u) : ""}
      ${plegable("paso-resumen", "📌 Resumen", u.resumen ? md(u.resumen) : "")}
      ${plegable("paso-glosario", "📚 Glosario", u.glosario ? md(u.glosario) : "")}
      <section class="bloque">
        <h2>🛠️ Practícalo</h2>
        <div class="tarjetas">${u.practicas.map(relacionada).join("")}</div>
        <div class="botones"><button type="button" id="btn-hecha"></button></div>
      </section>
      <p class="avanzar"><a class="enlace-boton" href="#preguntas/${u.n}">❓ Practicar las preguntas de esta unidad →</a></p>`;
    conectar(u);
    botonesCopiar(contenido);
    conectarPractica();
  }

  function conectar(u) {
    const mapa = contenido.querySelector(".mapa"), panel = document.getElementById("detalle");
    const ramas = contenido.querySelectorAll("[data-rama]");
    let elegida = null;
    const elegir = i => {
      elegida = elegida === i ? null : i;
      mapa.classList.toggle("enfocado", elegida !== null);
      ramas.forEach(el => el.classList.toggle("elegida", Number(el.dataset.rama) === elegida));
      panel.hidden = elegida === null;
      if (panel.hidden) return;
      const c = u.conceptos[elegida];
      panel.style.setProperty("--c", COLORES[elegida % 6]);
      panel.innerHTML = `
        <div class="detalle-titulo"><h3>🔎 ${texto(c.nombre)}</h3><button type="button" data-cerrar aria-label="Cerrar concepto">✖</button></div>
        ${md(c.md)}
        ${c.ejemplos.map(f => `<details class="archivo"><summary>📎 ${texto(u.ejemplos[f].titulo)}</summary>${md(u.ejemplos[f].md)}</details>`).join("")}`;
      panel.querySelector("[data-cerrar]").addEventListener("click", () => elegir(elegida));
      botonesCopiar(panel);
      panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    };
    ramas.forEach(el => {
      el.addEventListener("click", () => elegir(Number(el.dataset.rama)));
      el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); elegir(Number(el.dataset.rama)); } });
    });

    contenido.querySelectorAll(".pregunta").forEach(div => {
      const q = u.reto[div.dataset.pregunta];
      div.querySelectorAll("[data-opcion]").forEach(b => b.addEventListener("click", () => {
        div.querySelectorAll("[data-opcion]").forEach(x => x.classList.remove("bien", "mal"));
        const ok = q.ok.includes(b.dataset.opcion);
        b.classList.add(ok ? "bien" : "mal");
        div.querySelector(".veredicto").innerHTML = ok ? `🎉 ¡Correcto! ${window.mdAHtml(q.r, colorear)}` : "🤔 Casi. Inténtalo otra vez.";
      }));
    });

    const boton = document.getElementById("btn-hecha");
    const etiqueta = () => { boton.textContent = hechas.has(u.n) ? "↺ Marcar como pendiente" : "🏁 Marcar unidad como lograda"; };
    etiqueta();
    boton.addEventListener("click", () => {
      hechas.has(u.n) ? hechas.delete(u.n) : hechas.add(u.n);
      guardar();
      pintarMenu(u.n);
      etiqueta();
    });
  }

  function proyectos() {
    contenido.innerHTML = `
      <section class="bloque">
        <h1>📁 Prácticas y proyectos</h1>
        <p class="frase">De lo más guiado a lo más completo. Cada uno se sigue paso a paso.</p>
        <h2>🧪 Prácticas con Ollama, n8n y Qdrant</h2>
        <div class="tarjetas">${PRACTICAS.map(([d]) => relacionada(`p:${d}`)).join("")}</div>
      </section>
      <section class="bloque">
        <h2>🏗️ Proyectos del curso</h2>
        <div class="tarjetas">${PROY.map(g => relacionada(`j:${g.id}`)).join("")}</div>
      </section>
      <p class="discreto"><a href="#practica/${OCULTAS[0][0]}" title="Proyecto final completo" aria-label="Proyecto final completo (docente)">🔒 docente</a></p>`;
  }

  /* Proyectos del curso con la forma de «Soporte TI»: aquí se preparan los bloques y
     proyecto-estandar.js pone «Empieza aquí», avance, un paso a la vez, Extras y Código completo. */
  const ROTULO_PASO = /^\P{L}*Paso (\d+)\s*[—·:-]\s*/u;

  function pasosDe(g) {
    const pasos = [], extras = [];
    g.pasos.forEach(p => {
      if (/Parte \d/.test(p.titulo)) {                  // una «Parte» trae dentro sus pasos
        const [antes, ...trozos] = p.md.split(/^### (?=Paso \d)/m);
        trozos.forEach((s, i) => {
          const fin = s.indexOf("\n");
          pasos.push({ titulo: s.slice(0, fin), md: (i ? "" : antes) + s.slice(fin + 1) });
        });
      } else if (ROTULO_PASO.test(p.titulo)) pasos.push(p);
      else extras.push(p);
    });
    return { pasos, extras };
  }

  /* Cada código queda plegado una sola vez. Los archivos llevan su ruta, para «Código completo». */
  // En el título va solo el archivo; dentro, la carpeta donde se guarda.
  let proyectoActual = null;
  const rutaEl = ruta => {
    const raizP = INITIALIZR[proyectoActual?.id]?.artefacto || "";
    const dir = ruta.includes("/") ? ruta.slice(0, ruta.lastIndexOf("/") + 1) : "";
    const p = document.createElement("p");
    p.className = "ruta-archivo";
    p.innerHTML = `📁 Ruta: <code>${escapar(raizP ? `${raizP}/${dir}` : dir || ruta)}</code>${dir ? "" : " (raíz del proyecto)"}`;
    return p;
  };
  window.PE_RUTA_DENTRO = rutaEl;                       // proyecto-estandar.js lo usa en «Código completo»

  function plegarCodigo(raiz, archivos, g) {
    raiz.querySelectorAll(".con-copia").forEach(bloque => {
      const explica = [];
      let e = bloque.previousElementSibling;
      while (e && e.matches("p, blockquote")) { explica.unshift(e); e = e.previousElementSibling; }
      const rotulo = e?.matches("h3, h4, h5, h6") && /^\s*(📄|➕)/.test(e.textContent) ? e : null;
      const codigo = bloque.querySelector("pre").textContent;
      const fuenteDe = (caja, ruta, total) => {
        const f = document.createElement("pre");
        f.dataset.fuente = "";
        f.hidden = true;
        const lengua = { java: "java", xml: "xml", properties: "properties", json: "json", sh: "bash" }[ruta.split(".").pop()];
        if (lengua) f.innerHTML = colorear(total, lengua); else f.textContent = total;   // «Código completo» también lleva color
        caja.dataset.archivo = ruta;
        caja.append(f);
      };
      const buscar = ruta => archivos.has(ruta) ? ruta : [...archivos.keys()].find(r => r.endsWith(`/${ruta.split("/").pop()}`)) || ruta;
      const yaPlegado = bloque.closest("details:not(.paso-plegable)");
      if (yaPlegado) {                                    // la guía ya trae «Ver X completo»
        yaPlegado.classList.add("pe-nodo");
        const nombre = yaPlegado.querySelector("summary code")?.textContent.trim();
        if (nombre && /completo/i.test(yaPlegado.querySelector("summary").textContent)) {
          archivos.set(buscar(nombre), codigo);
          fuenteDe(yaPlegado, buscar(nombre), codigo);
          if (!yaPlegado.querySelector(":scope > .ruta-archivo")) yaPlegado.querySelector("summary").after(rutaEl(buscar(nombre)));
        }
        return;
      }
      const d = document.createElement("details"), s = document.createElement("summary");
      d.className = "pe-nodo";
      d.append(s);
      bloque.before(d);
      if (!rotulo) {
        const previo = d.previousElementSibling?.querySelector(":scope > summary")?.textContent || "";
        s.textContent = /[├└]── /.test(codigo) ? "🌳 Árbol: qué haces en este paso" : /^\s*curl\b/.test(codigo) ? "🧪 Prueba con curl" : previo.startsWith("🧪") ? "📤 Respuesta esperada" : /^\s*(mvn|curl|docker|ollama|mkdir|cd|export|git|npm)\b/.test(codigo) ? "⌨️ Comandos" : "📄 Código";
        d.append(bloque);
        return;
      }
      const ruta = rotulo.querySelector("code")?.textContent.trim() || "";
      const completa = buscar(ruta);
      const suma = rotulo.textContent.includes("➕");
      const total = suma && archivos.has(completa) ? `${archivos.get(completa).replace(/\n+$/, "")}\n\n${codigo.replace(/^\n+/, "")}` : codigo;
      archivos.set(completa, total);
      s.textContent = `${suma ? "➕ Añade al final de" : "📄"} ${completa.split("/").pop()}`;
      d.append(rutaEl(completa), ...explica, bloque);
      fuenteDe(d, completa, total);
      rotulo.remove();
    });
  }

  /* Versión resumida de los proyectos del curso: solo árbol, títulos de archivo y código, sin explicaciones.
     El proyecto de n8n no tiene código: conserva títulos, capturas, listas y tablas de configuración. */
  function resumir(md, g, requisitos = false, conservarArbol = false) {
    const conCodigo = g.id !== "rag" && !requisitos;
    const sal = [];
    let enCodigo = false, bloque = [];
    // los comandos (mvn, docker…) se dan por sabidos y no se muestran; los curl de prueba de cada API sí
    const esComando = b => !b.some(x => /\bcurl\b/.test(x)) && /^\s*```(bash|sh|shell|powershell|cmd)\b/.test(b[0]) || /^\s*```\s*$/.test(b[0]) && /^\s*(mvn|\.\/mvnw|docker|ollama|mkdir|cd|export|git|npm)\b/.test(b[1] || "");
    for (const linea of md.split("\n")) {
      if (/^\s*```/.test(linea)) {
        if (!enCodigo) { enCodigo = true; bloque = [linea]; continue; }
        enCodigo = false;
        bloque.push(linea);
        const esArbol = /[├└]── /.test(bloque.join("\n"));
        // en cada paso va un solo árbol, el que se arma arriba; los que traía el texto se quitan
        // diagramas de flechas («Tú → Controller → Modelo…») también se quitan: el código ya dice lo mismo
        const esFlujo = /^\s*```(text)?\s*$/.test(bloque[0]) && !esArbol && bloque.slice(1, -1).some(x => x.includes("→")) && !bloque.slice(1, -1).some(x => /[{};=]/.test(x));
        if (!(g.id !== "rag" && (esComando(bloque) || esFlujo || (esArbol && !conservarArbol)))) sal.push(...bloque);
        continue;
      }
      if (enCodigo) { bloque.push(linea); continue; }
      if (/^#{2,6} /.test(linea) || /^\s*<\/?(details|summary)\b/.test(linea) || linea.trim() === "") { sal.push(linea); continue; }
      if (!conCodigo && /^(!\[|\s*([-*]|\d+\.) |\|)/.test(linea)) sal.push(linea);
      else if (!conCodigo && !requisitos && linea.length <= 170 && !linea.startsWith(">")) sal.push(linea);   // n8n: solo las indicaciones cortas
    }
    // un título sin nada debajo (solo otro título, o el final) se quita
    const util = sal.filter((l, i) => {
      if (!/^#{2,6} /.test(l)) return true;
      const sig = sal.slice(i + 1).find(x => x.trim() !== "");
      return sig !== undefined && !/^#{2,6} /.test(sig) && !/^\s*<\/details>/.test(sig);
    });
    return util.join("\n").replace(/\n{3,}/g, "\n\n").trim();
  }

  /* Paso 0 de los proyectos con Spring Boot: el proyecto se genera en start.spring.io, no con mkdir. */
  const INITIALIZR = {
    biblioteca: { grupo: "com.curso", artefacto: "asistente-biblioteca", nombre: "asistente", paquete: "com.curso.asistente" },
    contexto: { grupo: "com.example", artefacto: "ejemplo-contexto", nombre: "OpenRouter", paquete: "com.example.openrouter" },
    narrador: { grupo: "com.example", artefacto: "openrouter", nombre: "OpenRouter", paquete: "com.example.openrouter" },
  };
  /* Archivos que toca un paso, en orden: los que se crean o escriben (📄, ➕) y los «Ver X completo». */
  function rutasDe(md) {
    const rutas = [];
    for (const l of md.split("\n")) {
      const m = l.match(/^#{3,6}\s*(?:📄|➕)\s*[^`]*`([^`]+)`/) || l.match(/<summary>📄 Ver <code>([^<]+)<\/code>/);
      if (m && !rutas.includes(m[1])) rutas.push(m[1]);
    }
    return rutas;
  }

  /* Árbol del proyecto al llegar a cada paso: ⭐ lo que se crea en él, ✏️ lo que se cambia. */
  function arbolesDe(g, pasos) {
    const raiz = INITIALIZR[g.id]?.artefacto;
    if (!raiz) return null;
    const vistos = [];
    const marca = (r, nuevos, cambian) => nuevos.has(r) ? " ⭐" : cambian.has(r) ? " ✏️" : "";
    return pasos.map(p => {
      const antes = new Set(vistos), nuevos = new Set(), cambian = new Set();
      rutasDe(p.md).forEach(r => {
        const completa = r.includes("/") ? r : vistos.find(v => v.endsWith(`/${r}`)) || r;
        if (antes.has(completa)) cambian.add(completa);
        else { if (!vistos.includes(completa)) vistos.push(completa); nuevos.add(completa); }
      });
      if (!vistos.length) return "";
      const base = {};
      vistos.forEach(r => { const partes = r.split("/"), nombre = partes.pop(); partes.reduce((n, c) => (n[c + "/"] ??= {}), base)[nombre] = r; });
      const lineas = [`${raiz}/        (⭐ nuevo · ✏️ cambia en este paso)`];
      const bajar = (nodo, margen) => Object.entries(nodo).forEach(([nombre, hijo], i, todos) => {
        while (typeof hijo === "object") {                       // una carpeta dentro de otra se junta en una línea
          const dentro = Object.entries(hijo);
          if (dentro.length !== 1 || typeof dentro[0][1] !== "object") break;
          nombre += dentro[0][0]; hijo = dentro[0][1];
        }
        const ultimo = i === todos.length - 1;
        lineas.push(margen + (ultimo ? "└── " : "├── ") + nombre + (typeof hijo === "string" ? marca(hijo, nuevos, cambian) : ""));
        if (typeof hijo === "object") bajar(hijo, margen + (ultimo ? "    " : "│   "));
      });
      bajar(base, "");
      return lineas.join("\n");
    });
  }
  const bloqueArbol = a => a ? `\`\`\`text\n${a}\n\`\`\`\n\n` : "";

  function crearProyecto(g, md, arbolPaso) {
    const d = INITIALIZR[g.id];
    if (!d) return resumir(md, g);
    // El árbol es el segundo punto del paso: el del propio paso si lo trae; si no, el del proyecto completo.
    const FENCE_ARBOL = /```text\n(?:(?!```)[\s\S])*?├──(?:(?!```)[\s\S])*?```/;
    const propio = md.match(FENCE_ARBOL), general = g.arbol.match(FENCE_ARBOL);
    const arbol = arbolPaso ? bloqueArbol(arbolPaso).trim() : (propio || general)?.[0] || "";
    if (propio) md = md.replace(propio[0], "").replace(/\*\*🌳 Así va tu proyecto\*\*[^\n]*\n/, "");
    const sinCarpetas = md.replace(/```(?:bash|sh)?\n(?:(?!```)[\s\S])*?mkdir(?:(?!```)[\s\S])*?```/g, "")
      .replace(/(#### )📄 Crea (`(?:pom\.xml|src\/main\/resources\/application\.properties|[^`]*Application\.java)`)/g, "$1📄 Reemplaza $2");
    return `#### 🌱 Crea el proyecto en Spring Initializr

Entra en <https://start.spring.io>, rellena estos datos, pulsa **Generate**, descomprime el \`.zip\` y ábrelo en tu editor.

| Campo | Valor |
|---|---|
| Project | Maven |
| Language | Java |
| Spring Boot | 4.1.x (la más reciente de la 4.1) |
| Group | \`${d.grupo}\` |
| Artifact | \`${d.artefacto}\` |
| Name | \`${d.nombre}\` |
| Package name | \`${d.paquete}\` |
| Packaging | Jar |
| Java | 21 |
| Dependencies | **Spring Web** |

Desde aquí, todas las rutas son relativas a la carpeta \`${d.artefacto}/\`.

${arbol}

${resumir(sinCarpetas, g)}`;
  }

  /* Pasos que exponen una API y no traían su curl de prueba. */
  const CURL_EXTRA = {
    biblioteca: { 3: `curl -s localhost:8080/api/asistente/prompt` },
    contexto: {
      3: `curl -s -X POST http://localhost:8085/api/ai/ask \\\n  -H "Content-Type: application/json" \\\n  -d '{"question":"¿Por qué mi nota final es 3.8?"}'`,
      4: `curl -s -X POST http://localhost:8085/api/ai/ask \\\n  -H "Content-Type: application/json" \\\n  -d '{"question":"¿Por qué mi nota final es 3.8?"}'`,
      5: `curl -s -X POST http://localhost:8085/api/ai/ask \\\n  -H "Content-Type: application/json" \\\n  -d '{"question":"¿Cuántas faltas tengo?"}'`,
      8: `curl -s -X POST http://localhost:8085/api/ai/ask \\\n  -H "Content-Type: application/json" \\\n  -d '{"question":"¿Y el examen?"}'`,
    },
    narrador: { 3: `curl -s -X POST http://localhost:8080/api/ai/ask \\\n  -H "Content-Type: application/json" \\\n  -d '{"question":"Cuéntame un cuento sobre un dragón que tenía miedo de volar."}'` },
  };
  const curlExtra = (g, p, texto) => {
    const c = CURL_EXTRA[g.id]?.[Number(p.titulo.match(/Paso (\d+)/)?.[1])];
    return c && !/\bcurl\b/.test(texto) ? `\n\n\`\`\`bash\n${c}\n\`\`\`` : "";
  };

  function proyecto(g) {
    proyectoActual = g;
    const { pasos } = pasosDe(g);
    const arboles = arbolesDe(g, pasos);                 // el árbol va primero en cada paso
    // «Código completo» abre con el árbol final, sin marcas de qué es nuevo
    window.PE_ARBOL_FINAL = (arboles?.filter(Boolean).pop() || "").replace(/ {2,}\(⭐ nuevo[^\n]*/, "").replace(/ [⭐✏️]+(?=\n|$)/gu, "");
    const extras = [];                                   // «Si algo falla», «Retos»… son explicaciones: no se muestran
    const plegable = (rol, titulo, cuerpo, num) => `<details class="bloque paso-plegable" data-pe-rol="${rol}" ${num === undefined ? "" : `data-pe-num="${num}"`}><summary><h2>${titulo}</h2></summary>${cuerpo}</details>`;
    const primero = Number(pasos[0]?.titulo.match(/Paso (\d+)/)?.[1] ?? 1);
    contenido.innerHTML = `
      <section class="bloque">
        <p><a href="#proyectos">← Prácticas y proyectos</a></p>
        <h1>${g.emoji} ${escapar(g.titulo)}</h1>
        <p class="frase">${g.flujo.map(escapar).join(" → ")}</p>
      </section>
      ${plegable("intro", "🧰 Necesitas", `${md(resumir(g.necesitas, g, true))}
        <div class="flujo">${g.flujo.map(t => `<span>${escapar(t)}</span>`).join("<b>→</b>")}</div>`)}
      ${plegable("intro", g.id === "rag" ? "🧩 La arquitectura" : "🌳 El árbol del proyecto", md(resumir(g.arbol, g, false, true)))}
      ${pasos.map((p, i) => plegable("paso", texto(p.titulo.replace(ROTULO_PASO, "")), md(((cuerpo) => cuerpo + curlExtra(g, p, cuerpo))(i === 0 ? crearProyecto(g, p.md, arboles?.[0]) : bloqueArbol(arboles?.[i]) + resumir(p.md, g))), primero + i)).join("")}
      ${extras.map(p => plegable("extra", texto(p.titulo), md(p.md))).join("")}`;
    botonesCopiar(contenido);
    const archivos = new Map();
    contenido.querySelectorAll(".paso-plegable > .md").forEach(c => plegarCodigo(c, archivos, g));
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
        <p class="frase">${banco.length} preguntas de las ${unidades.length} unidades, cada una con su respuesta. Crea un cuestionario a tu medida.</p>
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

  /* Las prácticas con Ollama, n8n y Qdrant traen su propio paso a paso (js/practicas/<id>.js).
     Se pintan aquí dentro y sus scripts trabajan solo sobre #practica, sin tocar el resto de la página. */
  const limpiezas = [];
  let intento = 0;

  function practica(id) {
    const mio = ++intento;
    const pintar = () => { if (mio === intento) pintarPractica(id); };
    contenido.innerHTML = `<section class="bloque"><p>Cargando la práctica…</p></section>`;
    if (window.PRACTICAS_VISTA?.[id]) return pintar();
    const s = document.createElement("script");
    s.src = `js/practicas/${id}.js`;
    s.onload = pintar;
    s.onerror = () => { contenido.innerHTML = `<section class="bloque"><p>No se pudo cargar la práctica. <a href="#proyectos">← Prácticas y proyectos</a></p></section>`; };
    document.head.append(s);
  }

  function pintarPractica(id) {
    const d = window.PRACTICAS_VISTA[id];
    soltarPractica();
    const estilo = document.createElement("style");
    estilo.id = "practica-css";
    estilo.textContent = `${d.css}\n#practica { background: none; font: inherit; }\n#practica .paso { display: block; }`;
    document.head.append(estilo);
    contenido.innerHTML = `<div id="practica">
      <section class="bloque cabecera-practica">
        <p><a href="#proyectos">← Prácticas y proyectos</a></p>
        <h1>${d.titulo}</h1>
        <p class="frase">${d.sub}</p>
      </section>${d.html}</div>`;
    const raiz = contenido.querySelector("#practica");
    Object.assign(raiz.dataset, d.datos);
    const seguro = (f, vacio) => s => { try { return f(s); } catch { return vacio; } };
    const propios = {
      body: raiz,
      querySelector: seguro(s => raiz.querySelector(s), null),
      querySelectorAll: seguro(s => raiz.querySelectorAll(s), []),
      getElementById: i => raiz.querySelector(`#${CSS.escape(i)}`),
      addEventListener: (t, f, o) => raiz.addEventListener(t, f, o),
    };
    const doc = new Proxy(document, {
      get: (o, k) => k in propios ? propios[k] : typeof o[k] === "function" ? o[k].bind(o) : o[k],
    });
    const lugar = { pathname: `/practica/${id}`, get hash() { return /^#practica\//.test(location.hash) ? "" : location.hash; } };
    const escuchar = (tipo, f, o) => {
      window.addEventListener(tipo, f, o);
      limpiezas.push(() => window.removeEventListener(tipo, f, o));
    };
    try { new Function("document", "location", "addEventListener", d.scripts.join("\n;\n"))(doc, lugar, escuchar); }
    catch (err) { console.error("Práctica", id, err); }
  }

  function soltarPractica() {
    limpiezas.splice(0).forEach(f => f());
    document.getElementById("practica-css")?.remove();
  }

  function navegar() {
    const h = location.hash;
    if (contenido.querySelector("#practica") && /^#(p\d+|problemas|arbol)$/.test(h)) return;   // enlaces internos de la práctica
    const pr = h.match(/^#practica\/([\w-]+)$/)?.[1];
    if (pr && [...PRACTICAS, ...OCULTAS].some(p => p[0] === pr)) {
      practica(pr);
      pintarMenu("proyectos");
      const p = [...PRACTICAS, ...OCULTAS].find(x => x[0] === pr);
      document.title = `${p[2]} · IA conversacional`;
      window.scrollTo(0, 0);
      return;
    }
    intento++;
    soltarPractica();
    const u = unidades.find(x => `#u${x.n}` === h);
    const g = PROY.find(x => `#proyecto/${x.id}` === h);
    const preg = h.match(/^#preguntas(?:\/(\d+))?$/);
    preg ? preguntas(preg[1]) : g ? proyecto(g) : h === "#proyectos" ? proyectos() : u ? unidad(u) : inicio();
    pintarMenu(preg ? "preguntas" : g || h === "#proyectos" ? "proyectos" : u?.n);
    const t = preg ? "Preguntas" : g ? g.titulo : h === "#proyectos" ? "Proyectos" : u ? `${u.n}. ${u.titulo}` : "";
    document.title = t ? `${t} · IA conversacional` : "IA conversacional · resumen práctico";
    window.scrollTo(0, 0);
  }

  contenido.addEventListener("click", e => {
    const abrir = e.target.closest("[data-abrir]");
    if (abrir) {
      const paso = document.getElementById(abrir.dataset.abrir);
      paso.open = true;
      paso.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    const sol = e.target.closest("[data-sol]");
    if (sol) accionSolucion(sol);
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
  });
  contenido.addEventListener("change", e => {
    const c = e.target.closest("[data-resuelto]");
    if (!c) return;
    c.checked ? resueltos.add(c.dataset.resuelto) : resueltos.delete(c.dataset.resuelto);
    guardarEj();
    avanceEjercicios();
  });

  document.getElementById("btn-proyectar").addEventListener("click", () => document.body.classList.toggle("clase"));
  window.addEventListener("hashchange", navegar);
  navegar();
})();
