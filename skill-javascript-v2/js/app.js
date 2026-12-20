(() => {
  const unidades = window.UNIDADES;
  const proyectos = window.PROYECTOS;
  const contenido = document.getElementById("contenido");
  const menu = document.getElementById("menu");
  const COLORES = ["#e8590c", "#1c7ed6", "#2f9e44", "#9c36b5", "#d6336c", "#0c8599"];
  const CLAVE = "resumen-js2-hechas";
  const APARTADOS = ["📘 ¿Qué es?", "🎯 ¿Para qué sirve?", "✅ ¿Por qué usarlo?", "⚠️ Ojo con esto"];
  const LABS = { "resumen-objetos-colecciones-practico": "Objetos y colecciones", "resumen-callback-promesas-jsonplaceholder": "Callbacks, promesas y async con una API real (necesita Internet)",
    "resumen-dom-practico": "Fundamentos del DOM", "resumen-dom-avanzado-practico": "DOM avanzado", "resumen-eventos-practico": "Eventos", "resumen-web-components-practico": "Web Components" };

  const leer = () => { try { return new Set(JSON.parse(localStorage.getItem(CLAVE)) || []); } catch { return new Set(); } };
  const hechas = leer();
  const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify([...hechas])); } catch { /* sin almacenamiento */ } };
  const escapar = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const texto = t => escapar(t).replace(/`([^`]+)`/g, "<code>$1</code>");
  const colorear = window.colorear;
  const modal = document.getElementById("modal");

  const EMOJIS = { tema: "📘", pregunta: "💬", mapa: "🧭", proyecto: "📁", laboratorio: "🧪", lista: "📋", numero: "🔢", azar: "🔀", jugar: "▶️" };
  const icono = k => `<span class="ico" aria-hidden="true">${EMOJIS[k]}</span>`;
  async function copiar(boton, codigo) {
    try { await navigator.clipboard.writeText(codigo); boton.textContent = "✔ Copiado"; }
    catch { boton.textContent = "Selecciona el código y usa Ctrl+C"; }
  }

  /* ---------- Editor con ejecución en vivo ---------- */
  const vivos = [];
  function vivo(codigo, html, extra = "") {
    const i = vivos.push({ codigo, html }) - 1;
    return `<div class="js-vivo" data-vivo="${i}">
      <div>
        ${html ? `<details class="ver-arbol"><summary>📄 HTML de la página</summary><pre>${colorear(html, "html")}</pre></details>` : ""}
        <div class="editor"><pre aria-hidden="true">${colorear(codigo)}
</pre><textarea spellcheck="false" aria-label="Código JavaScript">${escapar(codigo)}</textarea></div>
        <div class="botones"><button type="button" class="principal" data-correr>▶ Ejecutar</button><button type="button" data-restaurar>↺ Restaurar</button><button type="button" data-copiar-vivo>📋 Copiar</button>${extra}</div>
      </div>
      <div><p class="rotulo">📥 Consola</p><pre class="consola">Piensa qué va a mostrar y pulsa ▶</pre>
        ${html ? `<p class="rotulo">🖥️ Página</p>` : ""}<iframe class="${html ? "" : "oculto"}" title="Página del ejemplo"></iframe></div>
    </div>`;
  }
  // El editor es un cuadro de texto transparente sobre el mismo código coloreado.
  const repintar = t => {
    const capa = t.previousElementSibling;
    capa.innerHTML = colorear(t.value) + "\n";
    capa.scrollTop = t.scrollTop;
    capa.scrollLeft = t.scrollLeft;
  };
  contenido.addEventListener("input", e => { if (e.target.matches(".editor textarea")) repintar(e.target); });
  contenido.addEventListener("scroll", e => { if (e.target.matches(".editor textarea")) repintar(e.target); }, true);

  function correr(caja, alTerminar) {
    const consola = caja.querySelector(".consola");
    const lineas = [];
    consola.textContent = "";
    window.ejecutar(caja.querySelector("iframe"), vivos[caja.dataset.vivo].html, caja.querySelector("textarea").value, t => {
      lineas.push(t);
      consola.textContent = lineas.join("\n");
    });
    if (alTerminar) setTimeout(() => alTerminar(lineas), 1500);
  }

  function pintarMenu(actual) {
    const item = (href, clave, ico, t) => `<a href="${href}" class="${actual === clave ? "activa" : ""}">${icono(ico)} ${t}</a>`;
    menu.innerHTML = `<a href="#inicio" class="${actual ? "" : "activa"}">${icono("mapa")} Mapa del curso</a>` +
      unidades.map(u => `<a href="#u${u.n}" class="${u.n === actual ? "activa" : ""} ${hechas.has(u.n) ? "hecha" : ""}">${icono("tema")} ${u.n}. ${escapar(u.titulo)}</a>`).join("") +
      item("#laboratorios", "lab", "laboratorio", "Laboratorios (6)") +
      item("#preguntas", "preguntas", "pregunta", `Preguntas (${window.PREGUNTAS.length})`) +
      item("#proyectos", "proyectos", "proyecto", `Proyectos (${proyectos.length})`);
  }

  function inicio() {
    contenido.innerHTML = `
      <section class="bloque">
        <h1>⚡ JavaScript en ${unidades.length} unidades</h1>
        <p class="frase">Mapa, conceptos que se ejecutan aquí mismo, ejercicios, talleres, preguntas, laboratorios y proyectos. Haz clic en una unidad del mapa.</p>
        <div class="mapa">${window.MAPA_CURSO}</div>
      </section>
      <section class="bloque">
        <h2>Cómo estudiar cada unidad</h2>
        <ol>
          <li><b>Mira el mapa</b> y toca cada rama: hay un ejemplo que puedes cambiar y ejecutar.</li>
          <li><b>Predice</b> qué muestra el ejemplo completo y pulsa ▶.</li>
          <li><b>Responde</b> el mini reto y resuelve tu ejercicio: se comprueba solo.</li>
          <li><b>Practica</b> con los ejercicios, el taller, el laboratorio y el proyecto.</li>
        </ol>
      </section>`;
  }

  /* Recorrido por pasos (como en Backend): talleres y proyectos. */
  function visor(pasos) {
    const n = pasos.length;
    return `<div class="visor">
      <div class="pasos-botones" role="group" aria-label="Pasos">${pasos.map((p, i) => `<button type="button" data-paso="${i}" aria-pressed="${i === 0}">${escapar(p.boton)}</button>`).join("")}</div>
      ${pasos.map((p, i) => `<div data-vista-paso="${i}" ${i ? "hidden" : ""}>
        <div class="nota"><p><b>Qué se hace:</b> ${texto(p.titulo)}.</p><p><b>Cómo:</b> ${texto(p.como)}</p><p><b>Resultado:</b> ${texto(p.resultado)}</p></div>
        ${p.cuerpo}
      </div>`).join("")}
    </div>`;
  }
  const NIVELES = { "🟢": ["basico", "Básico"], "🟡": ["intermedio", "Intermedio"], "🔴": ["avanzado", "Avanzado"], "🏆": ["desafio", "Desafío"] };
  const CLAVE_EJ = "resumen-js2-ejercicios";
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
        <p>Un trabajo más largo para hacer en tu computador: sigue los pasos y comprueba los criterios de evaluación. El curso no publica solución de los talleres.</p>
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

  const enlaceProyecto = p => `<a href="#p/${p.id}">📁 ${escapar(p.titulo)}<small>Unidad ${p.u} · ${p.pasos.length} pasos</small></a>`;
  const listaLabs = () => unidades.filter(u => u.lab).map(u => `<a href="#lab/${u.n}">🧪 ${escapar(LABS[u.lab])}<small>Unidad ${u.n}</small></a>`).join("");

  function unidad(u) {
    const plegable = (id, t, cuerpo) => `<details class="bloque paso-plegable" id="${id}"><summary><h2>${t}</h2></summary>${cuerpo}</details>`;
    const propios = proyectos.filter(p => p.u === u.n);
    contenido.innerHTML = `
      <section class="bloque">
        <h1>${u.emoji} ${u.n}. ${escapar(u.titulo)}</h1>
        <p class="frase">${texto(u.frase)}</p>
        <div class="analogia">💡 <b>Para explicarlo:</b> ${texto(u.analogia)}<br><button type="button" class="mas" data-mas aria-haspopup="dialog">📖 Ver más</button></div>
      </section>
      <section class="bloque">
        <h2>🧠 Mapa mental</h2>
        <div class="mapa">${u.svg}</div>
        <p class="ayuda">👆 Toca una rama del mapa para ver la explicación y un ejemplo de ese concepto.</p>
        <div class="detalle" id="detalle" aria-live="polite" hidden></div>
      </section>
      ${plegable("paso-ejemplo", "💻 Ejemplo completo", vivo(u.ejemplo, u.ejemplo_html || ""))}
      ${plegable("paso-reto", "🎯 Mini reto", u.quiz.map((q, i) => `<div class="pregunta" data-pregunta="${i}"><p><b>${texto(q[0])}</b></p>${q[1].map((o, j) => `<button type="button" data-opcion="${j}">${texto(o)}</button>`).join("")}<p class="veredicto" aria-live="polite"></p></div>`).join(""))}
      ${plegable("paso-ejercicio", "✍️ Tu ejercicio", `<p>${texto(u.ejercicio)}</p>
        ${vivo(u.inicio, u.ejercicio_html || "", `<button type="button" data-ver-id="pista">💡 Pista</button><button type="button" data-comprobar>✔ Comprobar</button><button type="button" data-ver-id="solucion">🔑 Solución</button>`)}
        <p class="veredicto" id="resultado" aria-live="polite"></p>
        <p class="analogia" id="pista" hidden>${texto(u.pista)}</p>
        <pre id="solucion" hidden>${colorear(u.solucion)}</pre>
        <iframe id="modelo" class="oculto" title="Solución de referencia" style="position:absolute;width:1px;height:1px;opacity:0"></iframe>
        <div class="botones"><button type="button" id="btn-hecha"></button></div>`)}
      ${practica(u)}
      ${u.lab ? plegable("paso-lab", "🧪 Laboratorio práctico", `<p>El resumen con todos los ejemplos de la unidad.</p><div class="lista-proy"><a href="#lab/${u.n}">🧪 ${escapar(LABS[u.lab])}<small>Abrir el laboratorio</small></a></div>`) : ""}
      ${propios.length ? plegable("paso-proyectos", "📁 Proyectos guiados", `<div class="lista-proy">${propios.map(enlaceProyecto).join("")}</div>`) : ""}
      <p class="avanzar"><a class="enlace-boton" href="#preguntas/${u.n}">❓ Practicar las preguntas de esta unidad →</a></p>`;
    conectar(u);
    conectarPractica();
  }

  function conectar(u) {
    const $ = id => document.getElementById(id);
    const mapa = contenido.querySelector(".mapa");
    let elegida = null;
    const partes = contenido.querySelectorAll("[data-rama]");
    const elegir = i => {
      elegida = elegida === i ? null : i;
      mapa.classList.toggle("enfocado", elegida !== null);
      partes.forEach(el => el.classList.toggle("elegida", el.dataset.rama === elegida));
      const panel = $("detalle");
      panel.hidden = elegida === null;
      if (panel.hidden) return;
      const rama = u.ramas[elegida], c = u.conceptos[elegida];
      panel.style.setProperty("--c", COLORES[elegida % 6]);
      panel.innerHTML = `
        <div class="detalle-titulo"><h3>🔎 ${texto(rama[0])}</h3><button type="button" data-cerrar aria-label="Cerrar ejemplo">✖</button></div>
        <p>${texto(rama[2])}</p>
        <ul>${c.explica.map(x => `<li>${texto(x)}</li>`).join("")}</ul>
        ${vivo(c.codigo, c.html)}`;
      panel.querySelector("[data-cerrar]").addEventListener("click", () => elegir(elegida));
      mapa.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    partes.forEach(el => {
      el.addEventListener("click", () => elegir(el.dataset.rama));
      el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); elegir(el.dataset.rama); } });
    });
    contenido.querySelectorAll(".pregunta").forEach(div => {
      const q = u.quiz[div.dataset.pregunta];
      div.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
        div.querySelectorAll("button").forEach(x => x.classList.remove("bien", "mal"));
        const ok = Number(b.dataset.opcion) === q[2];
        b.classList.add(ok ? "bien" : "mal");
        div.querySelector(".veredicto").innerHTML = ok ? `🎉 ¡Correcto! ${texto(q[3])}` : "🤔 Casi. Inténtalo otra vez.";
      }));
    });
    const etiqueta = () => { $("btn-hecha").textContent = hechas.has(u.n) ? "↺ Marcar como pendiente" : "🏁 Marcar unidad como lograda"; };
    const marcar = valor => { valor ? hechas.add(u.n) : hechas.delete(u.n); guardar(); pintarMenu(u.n); etiqueta(); };
    etiqueta();
    $("btn-hecha").addEventListener("click", () => marcar(!hechas.has(u.n)));
    contenido.querySelector("[data-comprobar]").addEventListener("click", e => {
      const caja = e.target.closest(".js-vivo"), aviso = $("resultado");
      const bien = [];
      aviso.textContent = "Comprobando…";
      window.ejecutar($("modelo") || contenido.querySelector("[title='Solución de referencia']"), u.ejercicio_html || "", u.solucion, t => bien.push(t));
      correr(caja, mias => {
        const limpia = l => l.join("\n").trim();
        const ok = limpia(mias) === limpia(bien);
        aviso.textContent = ok ? "🎉 ¡Coincide! Ejercicio logrado." : `🔎 Todavía no. Se esperaba: «${limpia(bien)}»`;
        if (ok) marcar(true);
      });
    });
  }

  function verMas(u) {
    modal.style.setProperty("--c", "#e8590c");
    modal.innerHTML = `
      <div class="modal-titulo"><h2 id="modal-titulo">${u.emoji} ${texto(u.titulo)}</h2><button type="button" data-cerrar-modal aria-label="Cerrar">✖</button></div>
      ${u.mas.map((t, k) => `<h3>${APARTADOS[k]}</h3><p>${texto(t)}</p>`).join("")}
      <div class="botones"><button type="button" class="principal" data-cerrar-modal>Entendido</button></div>`;
    modal.showModal();
  }

  function laboratorios() {
    contenido.innerHTML = `<section class="bloque"><h1>${icono("laboratorio")} Laboratorios</h1>
      <p class="frase">Los resúmenes prácticos de cada tema, con todos sus ejemplos.</p><div class="lista-proy">${listaLabs()}</div></section>`;
  }
  function laboratorio(u) {
    contenido.innerHTML = `<section class="bloque"><h1>🧪 ${escapar(LABS[u.lab])}</h1>
      <p><a href="#u${u.n}">← Unidad ${u.n}</a> · <a href="practica/${u.lab}/index.html" target="_blank">Abrir en pestaña aparte ↗</a></p>
      <iframe class="lab-marco" src="practica/${u.lab}/index.html" title="${escapar(LABS[u.lab])}"></iframe></section>`;
  }

  function listaProyectos() {
    contenido.innerHTML = `<section class="bloque"><h1>${icono("proyecto")} Proyectos guiados</h1>
      <p class="frase">Las guías paso a paso del curso, en orden.</p><div class="lista-proy">${proyectos.map(enlaceProyecto).join("")}</div></section>`;
  }
  // Los rótulos de sesión de la guía no son pasos del proyecto.
  PROYECTOS.forEach(p => { p.pasos = p.pasos.filter(s => !/^(sesión \d|cierre de la sesión)/i.test(s.titulo)); });

  // Las guías hablan al «Docente»: en la página esos rótulos sobran.
  const sinDocente = md => md.replace(/^#{3,6} +Docente *$\n?/gm, "").replace(/Explicación del docente/g, "Explicación");

  /* Paso con sus archivos completos: se copia cada uno y se reemplaza el que ya se tenía. */
  function integrado(s) {
    const cuerpo = sinDocente(s.cuerpo);
    const verificar = (cuerpo.match(/^### +Verificación\s*$[\s\S]*?(?=^### |$(?![\s\S]))/m) || [""])[0];
    // cómo probar el paso: el párrafo «Probá» (o ▶️) y las listas que le siguen
    const probar = cuerpo.match(/^(?:\*\*🔍 Probá|▶️).*(?:\n(?!\n|```|#).*)*(?:\n\n(?:- .*(?:\n|$))+)?/gm) || [];
    const hayCambios = s.completos.some(a => a.nuevas.length || a.cambiadas.length);
    return `<p class="ayuda">Copia cada archivo entero y reemplaza el que tenías.</p>
      ${hayCambios ? `<p class="leyenda"><span class="nuevo">🆕 Verde: nuevo en este paso</span><span class="cambiado">✏️ Amarillo: cambió en este paso</span><span>Sin color: ya lo tenías</span></p>` : ""}
      ${s.completos.map(a => {
        const nuevas = new Set(a.nuevas), cambiadas = new Set(a.cambiadas);
        const lineas = window.colorear(a.codigo, a.ruta.split(".").pop()).split("\n")
          .map((l, k) => `<span class="linea${nuevas.has(k) ? " nuevo" : cambiadas.has(k) ? " cambiado" : ""}">${l}\n</span>`).join("");
        const estado = a.estreno ? "archivo nuevo" : a.nuevas.length || a.cambiadas.length ? "mismo archivo, sigue creciendo" : "sin cambios";
        return `<div class="codigo-visible"><p>📄 <code>${escapar(a.ruta)}</code> <small>· ${estado}</small></p><pre class="cambios">${lineas}</pre></div>`;
      }).join("")}
      ${probar.length ? `<div class="md verificar">${window.mdAHtml(probar.join("\n\n"), colorear)}</div>` : ""}
      ${verificar ? `<div class="md verificar">${window.mdAHtml(verificar, colorear)}</div>` : ""}`;
  }

  /* Árbol de carpetas con los archivos del proyecto terminado. */
  function arbol(raiz, rutas) {
    const base = {};
    rutas.forEach(r => {
      const partes = r.split("/"), nombre = partes.pop();
      partes.reduce((n, c) => n[c + "/"] ??= {}, base)[nombre] = true;
    });
    const lineas = [`📁 ${raiz}/`];
    const bajar = (nodo, margen) => Object.entries(nodo).forEach(([nombre, hijo], i, todos) => {
      const ultimo = i === todos.length - 1;
      lineas.push(margen + (ultimo ? "└── " : "├── ") + escapar(nombre));
      if (typeof hijo === "object") bajar(hijo, margen + (ultimo ? "    " : "│   "));
    });
    bajar(base, "");
    return `<pre class="arbol">${lineas.join("\n")}</pre>`;
  }

  const caja = (titulo, clase = "pv-ver") => {
    const d = document.createElement("details"), s = document.createElement("summary");
    d.className = clase;
    s.textContent = titulo;
    d.append(s);
    return d;
  };
  const botonCopiar = pre => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "mas"; b.textContent = "📋 Copiar";
    b.addEventListener("click", () => copiar(b, pre.textContent));
    return b;
  };
  const LENGUAJES = { html: "HTML", css: "CSS", js: "JavaScript", json: "JSON", bash: "Terminal" };

  /* Cada apartado del paso y cada bloque de código quedan plegados, con su título. */
  function plegar(raiz) {
    raiz.querySelectorAll("pre:not(.mermaid)").forEach(pre => {
      // el nombre del archivo suele estar en el texto que precede al código
      let nombre = "", e = pre.closest(".diagrama") || pre;
      for (let k = 0; k < 3 && e && !nombre; k++) {
        e = e.previousElementSibling;
        if (!e || e.matches("pre, details")) break;
        const m = e.textContent.match(/[\w./-]+\.(html|css|js|json)\b/);
        if (m) nombre = m[0];
      }
      const t = pre.textContent;
      const tipo = /[│├└]/.test(t) ? "🌳 Estructura" : /^\s*(python3?|cd|mkdir|npm|code|http)\b/.test(t) ? "⌨️ Terminal" : /^\s*</.test(t) ? "📄 Código HTML"
        : /^[^\n;=(]*\{\s*\n\s*[\w-]+:[^\n]*;/.test(t) ? "📄 Código CSS" : "📄 Código";
      const d = caja(nombre ? `📄 ${nombre}` : tipo, "nodo");
      pre.replaceWith(d);
      d.append(pre, botonCopiar(pre));
    });
    let actual = null;
    [...raiz.children].forEach(e => {
      if (e.matches("h3, h4, h5, h6")) {
        actual = caja(e.textContent);
        e.replaceWith(actual);
      } else if (actual) actual.append(e);
    });
    // un título que no tiene nada debajo se queda como separador
    raiz.querySelectorAll(":scope > details.pv-ver").forEach(d => {
      if (d.children.length > 1) return;
      const h = document.createElement("h4");
      h.textContent = d.textContent;
      d.replaceWith(h);
    });
    // dentro de un apartado el código se ve directamente: un solo ocultar/mostrar
    raiz.querySelectorAll("details.pv-ver details.nodo").forEach(d => {
      const [titulo, ...resto] = d.children;
      const div = document.createElement("div"), nombre = document.createElement("p");
      div.className = "codigo-visible";
      nombre.textContent = titulo.textContent;
      div.append(nombre, ...resto);
      d.replaceWith(div);
    });
    [raiz, ...raiz.querySelectorAll(":scope > details.pv-ver")].forEach(resumir);
  }

  /* Junto a cada código, el texto largo que lo explica pasa a un botón. Los rótulos cortos siguen a la vista. */
  function resumir(cont) {
    const textos = new Map();
    let pendientes = [], ultimo = null;
    const asignar = bloque => {
      if (bloque && pendientes.length) textos.set(bloque, [...(textos.get(bloque) || []), ...pendientes]);
      pendientes = [];
    };
    [...cont.children].forEach(e => {
      if (e.matches("details.nodo, .codigo-visible")) { asignar(e); ultimo = e; }
      else if (e.matches("h3, h4, h5, h6, details")) { asignar(ultimo); ultimo = null; }
      else if (e.matches("p, ul, ol, blockquote, table, .tabla-md") && e.textContent.trim().length > 70) pendientes.push(e);
    });
    asignar(ultimo);
    textos.forEach((partes, bloque) => {
      const guardado = document.createElement("template"), ver = document.createElement("button");
      guardado.content.append(...partes);
      ver.type = "button"; ver.className = "mas"; ver.textContent = "💬 Explicación";
      ver.addEventListener("click", () => explicar(ver.closest(".paso-proy").querySelector("h2 span:nth-child(2)").textContent, guardado.content.cloneNode(true)));
      bloque.append(ver, guardado);
    });
  }

  let ventana;
  function explicar(titulo, cuerpo) {
    if (!ventana) {
      ventana = document.createElement("dialog");
      ventana.className = "explicacion";
      ventana.innerHTML = `<header><h3></h3><button type="button" class="mas">✖ Cerrar</button></header><div class="md"></div>`;
      ventana.querySelector("button").addEventListener("click", () => ventana.close());
      ventana.addEventListener("click", e => { if (e.target === ventana) ventana.close(); });
      window.addEventListener("hashchange", () => ventana.close());
      document.body.append(ventana);
    }
    ventana.querySelector("h3").textContent = `💬 ${titulo}`;
    ventana.querySelector(".md").replaceChildren(cuerpo);
    ventana.showModal();
    ventana.scrollTop = 0;
  }

  function proyecto(p) {
    const CLAVE_P = `resumen-js2-proyecto:${p.id}`;
    let hechos = [];
    try { hechos = JSON.parse(localStorage.getItem(CLAVE_P)) || []; } catch { /* sin almacenamiento */ }
    const n = p.pasos.length;
    const sinNumero = t => t.replace(/^Paso \d+\s*[.·:]\s*|^\S*\s*Paso \d+\s*·\s*|^\d+\.\s*/u, "");
    const corto = s => {
      const t = sinNumero(s.titulo).replace(/\s*\([^)]*\)\s*$/, "");
      return t.length > 26 ? t.slice(0, 25).replace(/\s\S*$/, "") + "…" : t;
    };
    const plegable = (titulo, cuerpo) => `<details class="bloque paso-plegable"><summary><h2>${titulo}</h2></summary>${cuerpo}</details>`;
    const completo = p.archivos.length ? `<div data-vista-paso="${n}" hidden><section class="paso-proy">
        <h2>✅ Código completo</h2><p>Los ${p.archivos.length} archivos del proyecto, enteros y listos para copiar.</p>
        ${arbol(p.raiz, p.archivos.map(a => a.ruta))}
        ${p.archivos.map(a => `<details class="nodo"><summary>📄 <code>${escapar(a.ruta)}</code></summary><pre>${window.colorear(a.codigo, a.ruta.split(".").pop().replace("md", "text"))}</pre></details>`).join("")}
      </section></div>` : "";
    contenido.innerHTML = `
      <section class="bloque">
        <p><a href="#proyectos">← Todos los proyectos</a> · <a href="#u${p.u}">Unidad ${p.u}</a></p>
        <h1>${escapar(p.titulo)}</h1>
      </section>
      ${plegable("👋 Empieza aquí", `<p><b>Vas a construir paso a paso</b> este proyecto. Haz los pasos en orden y márcalos al terminar.</p>
        ${p.intro ? `<div class="md intro">${window.mdAHtml(p.intro, colorear)}</div>` : ""}
        ${p.archivos.length ? `<h3>🌳 El árbol del proyecto</h3>${arbol(p.raiz, p.archivos.map(a => a.ruta))}` : ""}`)}
      ${p.demo ? plegable("🖥️ Así queda terminado", `<p>Es el proyecto funcionando: pruébalo antes de construirlo.</p>
        <div class="navegador">
          <div class="navegador-barra"><span></span><span></span><span></span><code>index.html</code>
            <button type="button" class="mas" data-recargar>↻ Reiniciar</button><a class="enlace" href="${p.demo}" target="_blank">Abrir en pestaña ↗</a></div>
          <iframe src="${p.demo}" title="Proyecto terminado" loading="lazy"></iframe>
        </div>`) : ""}
      <section class="bloque">
        <div class="avance-proy"><div class="sol-prog"><i id="barra-proy"></i></div><p id="cuenta-proy"></p></div>
      </section>
      <div class="visor visor-proy">
        <section class="bloque">
          <h2>🪜 El proyecto paso a paso</h2>
          <p class="ayuda">Se ve un paso a la vez. Inténtalo antes de pasar al siguiente.</p>
          <div class="pasos-botones" role="group" aria-label="Pasos">${p.pasos.map((s, i) => `<button type="button" data-paso="${i}" aria-pressed="${i === 0}">${i + 1}. ${escapar(corto(s))}</button>`).join("")}
            ${completo ? `<button type="button" data-paso="${n}" aria-pressed="false">✅ Código completo</button>` : ""}</div>
        </section>
        ${p.pasos.map((s, i) => `<div data-vista-paso="${i}" ${i ? "hidden" : ""}><section class="paso-proy">
          <h2 tabindex="0" role="button" aria-expanded="true"><span class="num">${i + 1}</span> <span>${texto(sinNumero(s.titulo))}</span><span class="ver-btn">🙈 Ocultar</span></h2>
          <div class="cuerpo">${s.completos ? integrado(s) : `<div class="md">${window.mdAHtml(sinDocente(s.cuerpo), colorear)}</div>`}
            <label class="resolvi"><input type="checkbox" data-hecho="${i}" ${hechos.includes(i) ? "checked" : ""}> Paso ${i + 1} hecho</label></div>
        </section></div>`).join("")}
        ${completo}
      </div>`;
    contenido.querySelectorAll(".paso-proy .cuerpo > .md").forEach(plegar);
    p.pasos.forEach((s, i) => {
      if (!s.completos) return;
      contenido.querySelectorAll(`[data-vista-paso="${i}"] .codigo-visible`).forEach(bloque => {
        const ver = document.createElement("button");
        ver.type = "button"; ver.className = "mas"; ver.textContent = "💬 Explicación";
        ver.addEventListener("click", () => {
          const md = document.createElement("div");
          md.innerHTML = window.mdAHtml(sinDocente(s.cuerpo), colorear);
          explicar(ver.closest(".paso-proy").querySelector("h2 span:nth-child(2)").textContent, md);
        });
        bloque.append(botonCopiar(bloque.querySelector("pre")), ver);
      });
    });
    contenido.querySelectorAll("[data-vista-paso] details.nodo > pre, .intro pre").forEach(pre => {
      if (!pre.nextElementSibling?.matches("button")) pre.after(botonCopiar(pre));
    });
    const avance = () => {
      const marcados = [...contenido.querySelectorAll("[data-hecho]:checked")].map(x => Number(x.dataset.hecho));
      try { localStorage.setItem(CLAVE_P, JSON.stringify(marcados)); } catch { /* sin almacenamiento */ }
      document.getElementById("barra-proy").style.width = `${marcados.length / n * 100}%`;
      document.getElementById("cuenta-proy").textContent = `${marcados.length} de ${n} pasos hechos`;
      contenido.querySelectorAll(".pasos-botones [data-paso]").forEach(b => b.classList.toggle("listo", marcados.includes(Number(b.dataset.paso))));
    };
    avance();
    contenido.querySelectorAll("[data-hecho]").forEach(c => c.addEventListener("change", avance));
    contenido.querySelectorAll(".paso-proy > h2[role=button]").forEach(h => {
      const alternar = () => {
        const cuerpo = h.nextElementSibling;
        cuerpo.hidden = !cuerpo.hidden;
        h.setAttribute("aria-expanded", !cuerpo.hidden);
        h.querySelector(".ver-btn").textContent = cuerpo.hidden ? "👁 Mostrar" : "🙈 Ocultar";
        if (!cuerpo.hidden && window.mermaid && cuerpo.querySelector(".mermaid")) window.mermaid.run({ nodes: cuerpo.querySelectorAll(".mermaid") }).catch(() => {});
      };
      h.addEventListener("click", alternar);
      h.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); alternar(); } });
    });
    // al cambiar de paso, el nuevo sale desplegado
    contenido.querySelector(".visor-proy .pasos-botones").addEventListener("click", e => {
      const k = e.target.closest("[data-paso]")?.dataset.paso;
      setTimeout(() => {
        const vista = contenido.querySelector(`.visor-proy [data-vista-paso="${k}"]`);
        const cuerpo = vista?.querySelector(".paso-proy > .cuerpo");
        if (!cuerpo) return;
        if (cuerpo.hidden) vista.querySelector("h2[role=button]").click();
        else if (window.mermaid && cuerpo.querySelector(".mermaid")) window.mermaid.run({ nodes: cuerpo.querySelectorAll(".mermaid") }).catch(() => {});
      });
    });
    contenido.querySelector("[data-recargar]")?.addEventListener("click", () => { const m = contenido.querySelector(".navegador iframe"); m.src = m.getAttribute("src"); });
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

  function navegar() {
    modal.close();
    vivos.length = 0;
    const h = location.hash;
    const u = unidades.find(x => `#u${x.n}` === h);
    const lab = unidades.find(x => x.lab && `#lab/${x.n}` === h);
    const p = proyectos.find(x => `#p/${x.id}` === h);
    const preg = h.match(/^#preguntas(?:\/(\d+))?$/);
    const titulo = u ? `${u.n}. ${u.titulo}` : preg ? "Preguntas" : p ? p.titulo : h === "#proyectos" ? "Proyectos" : lab || h === "#laboratorios" ? "Laboratorios" : "";
    u ? unidad(u) : preg ? preguntas(preg[1]) : p ? proyecto(p) : h === "#proyectos" ? listaProyectos() : lab ? laboratorio(lab) : h === "#laboratorios" ? laboratorios() : inicio();
    pintarMenu(preg ? "preguntas" : p || h === "#proyectos" ? "proyectos" : lab || h === "#laboratorios" ? "lab" : u?.n);
    document.title = titulo ? `${titulo} · JavaScript práctico` : "JavaScript en 9 unidades · resumen práctico";
    window.scrollTo(0, 0);
  }

  contenido.addEventListener("click", e => {
    const caja = e.target.closest(".js-vivo");
    if (caja) {
      if (e.target.closest("[data-correr]")) correr(caja);
      if (e.target.closest("[data-restaurar]")) { const t = caja.querySelector("textarea"); t.value = vivos[caja.dataset.vivo].codigo; repintar(t); }
      const c = e.target.closest("[data-copiar-vivo]");
      if (c) copiar(c, caja.querySelector("textarea").value);
    }
    const ver = e.target.closest("[data-ver-id]");
    if (ver) { const x = document.getElementById(ver.dataset.verId); x.hidden = !x.hidden; }
    if (e.target.closest("[data-mas]")) verMas(unidades.find(x => `#u${x.n}` === location.hash));
    const paso = e.target.closest(".visor [data-paso]");
    if (paso) {
      const v = paso.closest(".visor");
      v.querySelectorAll(".pasos-botones [data-paso]").forEach(b => b.setAttribute("aria-pressed", b.dataset.paso === paso.dataset.paso));
      v.querySelectorAll("[data-vista-paso]").forEach(d => { d.hidden = d.dataset.vistaPaso !== paso.dataset.paso; });
      if (!paso.closest(".pasos-botones")) v.scrollIntoView({ behavior: "smooth", block: "start" });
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
