/* Da a los proyectos (#mini y #proyecto) la forma de la práctica «Soporte TI»:
   «Empieza aquí», avance, un paso a la vez oculto hasta pulsar «Mostrar», «Extras» y «Código completo».
   Trabaja sobre lo que ya pintó cada curso: mueve los nodos, así sus botones siguen funcionando. */
(() => {
  const contenido = document.getElementById("contenido");
  const INTRO = /qu[eé] (vas|se va) a construir|árbol completo/i;
  const EXTRA = /si algo falla|verificación final|prueba rápida|^\s*➕/i;
  const nuevo = (tag, clase, html = "") => Object.assign(document.createElement(tag), { className: clase, innerHTML: html });
  const limpio = t => t.replace(/^\s*(?:\d️⃣|🔟)+\s*|^\s*\d+\.\s*/u, "").trim();
  const corto = t => {
    const s = limpio(t).replace(/\s*\([^)]*\)\s*$/, "").replace(/^[^\p{L}\p{N}]+/u, "");
    return s.length > 26 ? s.slice(0, 25).replace(/\s\S*$/, "") + "…" : s;
  };
  const titulo = d => d.querySelector(":scope > summary").textContent.trim();
  const cuerpoDe = d => [...d.childNodes].filter(n => n.nodeName !== "SUMMARY");

  const caja = (rotulo, nodos, clase = "pe-caja") => {
    const d = nuevo("details", clase), s = document.createElement("summary");
    s.innerHTML = `<h2></h2>`;
    s.firstChild.textContent = rotulo;
    d.append(s, ...nodos);
    return d;
  };

  /* Un paso: número, título, «Mostrar» y «Paso hecho». El contenido empieza oculto. */
  const paso = (i, nombre, nodos) => {
    const sec = nuevo("section", "pe-paso",
      `<h2 tabindex="0" role="button" aria-expanded="true"><span class="pe-num">${i + 1}</span><span></span><span class="pe-ver">🙈 Ocultar</span></h2>
       <div class="pe-cuerpo"></div>`);
    sec.querySelector("h2 > span:nth-child(2)").textContent = nombre;
    const cuerpo = sec.querySelector(".pe-cuerpo");
    cuerpo.append(...nodos, nuevo("label", "pe-hecho", `<input type="checkbox" data-pe-hecho="${i}"> Paso ${i + 1} hecho`));
    const h = sec.firstElementChild;
    const alternar = () => {
      cuerpo.hidden = !cuerpo.hidden;
      h.setAttribute("aria-expanded", !cuerpo.hidden);
      h.querySelector(".pe-ver").textContent = cuerpo.hidden ? "👁 Mostrar" : "🙈 Ocultar";
      if (!cuerpo.hidden) {
        window.dispatchEvent(new Event("resize"));
        cuerpo.dispatchEvent(new Event("toggle"));      // los cursos dibujan ahí sus diagramas
      }
    };
    h.addEventListener("click", alternar);
    h.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); alternar(); } });
    return sec;
  };

  /* El rótulo de un bloque de código: dentro de él o justo antes (tras la lista que lo explica). */
  const rotuloDe = c => {
    let r = c.querySelector(":scope > .rotulo");
    for (let e = c.previousElementSibling; !r && e && e.matches("ul, p.rotulo"); e = e.previousElementSibling)
      if (e.matches("p.rotulo")) r = e;
    return r;
  };

  /* Cada código queda plegado, con el nombre del archivo como título. */
  function plegar(vista) {
    vista.querySelectorAll(".codigo-paso").forEach(c => {
      const r = rotuloDe(c), d = nuevo("details", "pe-nodo", "<summary></summary>");
      d.firstChild.textContent = r ? r.textContent.trim() : "📄 Código";
      const explica = c.previousElementSibling?.matches("ul.por-que") ? c.previousElementSibling : null;
      c.replaceWith(d);
      if (r) { d.dataset.archivo = r.querySelector("code")?.textContent.trim() || ""; r.remove(); }
      if (explica) d.append(explica);
      d.append(c);
      let r2 = [...c.querySelectorAll(":scope > .rotulo")].find(x => x !== r && /responde|imprime/i.test(x.textContent));
      if (r2) { const salida = r2.nextElementSibling; d.after(r2); if (salida?.matches("pre")) r2.after(salida); }
    });
    vista.querySelectorAll("details[open]").forEach(d => { d.open = false; });
  }

  /* Al cambiar de paso, el que queda a la vista sale desplegado. */
  contenido.addEventListener("click", e => {
    const boton = e.target.closest(".pasos-botones button");
    const visor = boton?.closest(".visor");
    if (!visor || visor.classList.contains("visor-proy")) return;
    setTimeout(() => visor.querySelectorAll(".pe-paso > .pe-cuerpo").forEach(c => {
      if (c.closest(".visor") !== visor || c.closest("[hidden]:not(.pe-cuerpo)")) return;
      if (c.hidden) c.previousElementSibling.click();
      else { window.dispatchEvent(new Event("resize")); c.dispatchEvent(new Event("toggle")); }
    }));
  }, true);

  /* La última versión de cada archivo que aparece en los pasos. */
  function archivos(vistas) {
    const mapa = new Map();
    vistas.forEach(v => v.querySelectorAll("details.archivo, details.pe-nodo[data-archivo]").forEach(b => {
      const nombre = b.dataset.archivo || b.querySelector(":scope > summary code")?.textContent.trim();
      const pre = b.querySelector("pre[data-fuente]") || b.querySelector("pre");
      if (!nombre || !pre) return;
      const copia = pre.cloneNode(true);
      copia.querySelectorAll(".quitada").forEach(x => x.remove());
      copia.hidden = false;
      copia.removeAttribute("data-fuente");
      mapa.delete(nombre);
      mapa.set(nombre, copia);
    }));
    return mapa;
  }

  function codigoCompleto(mapa) {
    const sec = nuevo("section", "pe-paso", `<h2>✅ Código completo</h2><p>Los ${mapa.size} archivos, con su última versión.</p>`);
    if (window.PE_ARBOL_FINAL) {                    // el curso puede poner el árbol final del proyecto al principio
      const d = nuevo("details", "pe-nodo", `<summary>🌳 Árbol final del proyecto</summary>`), pre = nuevo("pre", "consola");
      pre.textContent = window.PE_ARBOL_FINAL;
      d.open = true;
      d.append(pre);
      sec.append(d);
    }
    mapa.forEach((pre, nombre) => {
      const d = nuevo("details", "pe-nodo", `<summary></summary>`), b = nuevo("button", "mas", "📋 Copiar");
      // Si el curso lo pide (window.PE_RUTA_DENTRO), el título lleva solo el archivo y la ruta va dentro.
      const ruta = window.PE_RUTA_DENTRO ? window.PE_RUTA_DENTRO(nombre) : null;
      d.firstChild.textContent = `📄 ${ruta ? nombre.split("/").pop() : nombre}`;
      if (ruta) d.firstChild.after(ruta);
      b.type = "button";
      b.addEventListener("click", () => navigator.clipboard?.writeText(pre.textContent).then(() => { b.textContent = "✔ Copiado"; }));
      d.append(pre, b);
      sec.append(d);
    });
    return sec;
  }

  function transformar() {
    const hash = location.hash;
    if (!/^#(mini$|proyecto$|proyecto\/)/.test(hash) || contenido.querySelector(".pe-marca")) return;
    const cabecera = contenido.querySelector(":scope > section.bloque");
    const plegables = [...contenido.querySelectorAll(":scope > details.paso-plegable")];
    if (!cabecera || !plegables.length) return;
    cabecera.classList.add("pe-cabecera", "pe-marca");
    contenido.querySelectorAll(".visor").forEach(v => { v.dataset.pe = "1"; });

    const intro = plegables.filter(d => d.dataset.peRol ? d.dataset.peRol === "intro" : INTRO.test(titulo(d)));
    const extras = plegables.filter(d => d.dataset.peRol ? d.dataset.peRol === "extra" : EXTRA.test(titulo(d)));
    let visor = contenido.querySelector(".visor"), seccionVisor = visor?.closest("section.bloque"), vistas;

    if (visor) {                                   // el curso ya tiene sus botones de paso
      vistas = [...visor.querySelectorAll("[data-vista-paso]")].filter(v => v.closest(".visor") === visor);
      const botones = [...visor.querySelector(".pasos-botones").children];
      vistas.forEach((v, i) => {
        v.querySelectorAll(":scope > .avance").forEach(a => a.remove());
        plegar(v);
        v.append(paso(i, limpio(botones[i]?.textContent || `Paso ${i + 1}`), [...v.childNodes]));
      });
      seccionVisor.querySelector(":scope > h2").textContent = "🪜 El proyecto paso a paso";
    } else {                                       // pasos sueltos: se arma el visor
      const pasos = plegables.filter(d => !intro.includes(d) && !extras.includes(d));
      seccionVisor = nuevo("section", "bloque", `<h2>🪜 El proyecto paso a paso</h2>
        <p class="ayuda">Se ve un paso a la vez. Inténtalo antes de pasar al siguiente.</p>
        <div class="visor"><div class="pasos-botones" role="group" aria-label="Pasos"></div></div>`);
      visor = seccionVisor.querySelector(".visor");
      visor.dataset.pe = "1";
      const barra = visor.firstElementChild;
      vistas = pasos.map((d, i) => {
        const b = nuevo("button", "", ""), v = nuevo("div", "pe-vista");
        const num = d.dataset.peNum ?? i + 1;
        b.type = "button"; b.textContent = `${num}. ${corto(titulo(d))}`; b.dataset.pe = i;
        barra.append(b);
        v.append(paso(i, limpio(titulo(d)), cuerpoDe(d)));
        v.querySelector(".pe-num").textContent = num;
        v.querySelector(".pe-hecho").lastChild.textContent = ` Paso ${num} hecho`;
        plegar(v);
        visor.append(v);
        d.remove();
        return v;
      });
    }

    const n = vistas.length, barra = visor.querySelector(".pasos-botones");
    const completo = archivos(vistas);
    if (completo.size) {
      const b = nuevo("button", "", "✅ Código completo"), v = nuevo("div", "pe-vista pe-completo");
      b.type = "button"; b.dataset.pe = n;
      barra.append(b);
      v.append(codigoCompleto(completo));
      v.hidden = true;
      visor.append(v);
    }

    const propios = !barra.querySelector("[data-paso]");
    const botones = [...barra.children];
    const ver = i => {
      vistas.forEach((v, k) => { if (propios) v.hidden = k !== i; });
      const todo = visor.querySelector(":scope > .pe-completo");
      if (todo) todo.hidden = i !== n;
      botones.forEach((b, k) => b.setAttribute("aria-pressed", k === i));
    };
    barra.addEventListener("click", e => {
      const b = e.target.closest("button");
      if (!b) return;
      const i = botones.indexOf(b);
      if (propios) ver(i);
      else if (i === n) { e.stopPropagation(); vistas.forEach(v => { v.hidden = true; }); ver(i); }
      else { const t = visor.querySelector(":scope > .pe-completo"); if (t) t.hidden = true; botones[n]?.setAttribute("aria-pressed", false); }
    });
    if (propios) ver(0);

    const empieza = caja("👋 Empieza aquí", []);
    empieza.append(nuevo("p", "", "<b>Vas a construir paso a paso</b> este proyecto. Haz los pasos en orden y márcalos al terminar."));
    intro.forEach((d, i) => { const h = nuevo("h3", ""); h.textContent = d.dataset.peRol ? titulo(d) : ["🎯 Qué vas a construir", "🌳 El árbol del proyecto"][i] || titulo(d); empieza.append(h, ...cuerpoDe(d)); d.remove(); });
    const avance = nuevo("section", "bloque pe-avance", `<div class="pe-barra"><div></div></div><p></p>`);
    cabecera.after(empieza, avance, seccionVisor);
    if (extras.length) {
      extras.forEach(d => d.classList.remove("bloque"));
      seccionVisor.after(caja("Extras", extras));
    }

    const clave = `proyecto:${location.pathname}${hash}`;
    let hechos = [];
    try { hechos = JSON.parse(localStorage.getItem(clave)) || []; } catch { /* sin almacenamiento */ }
    const marcas = [...visor.querySelectorAll("[data-pe-hecho]")];
    const pintar = () => {
      const listos = marcas.filter(c => c.checked).map(c => Number(c.dataset.peHecho));
      try { localStorage.setItem(clave, JSON.stringify(listos)); } catch { /* sin almacenamiento */ }
      avance.querySelector(".pe-barra > div").style.width = `${listos.length / n * 100}%`;
      avance.querySelector("p").textContent = `${listos.length} de ${n} pasos hechos`;
      botones.forEach((b, k) => b.classList.toggle("pe-listo", listos.includes(k)));
    };
    marcas.forEach((c, i) => { c.checked = hechos.includes(i); c.addEventListener("change", pintar); });
    pintar();
  }

  /* ---------- Lo mismo para cualquier otro «paso a paso» de una unidad ---------- */

  function avanceDe(clave, botones, raiz) {
    const barra = nuevo("div", "pe-avance", `<div class="pe-barra"><div></div></div><p></p>`);
    let hechos = [];
    try { hechos = JSON.parse(localStorage.getItem(clave)) || []; } catch { /* sin almacenamiento */ }
    const marcas = [...raiz.querySelectorAll("[data-pe-hecho]")].filter(c => c.closest(".visor") === raiz);
    const pintar = () => {
      const listos = marcas.filter(c => c.checked).map(c => Number(c.dataset.peHecho));
      try { localStorage.setItem(clave, JSON.stringify(listos)); } catch { /* sin almacenamiento */ }
      barra.querySelector(".pe-barra > div").style.width = `${listos.length / marcas.length * 100}%`;
      barra.querySelector("p").textContent = `${listos.length} de ${marcas.length} pasos hechos`;
      botones.forEach((b, k) => b.classList.toggle("pe-listo", listos.includes(k)));
    };
    marcas.forEach((c, i) => { c.checked = hechos.includes(i); c.addEventListener("change", pintar); });
    pintar();
    return barra;
  }

  const claveDe = (visor, nombre) => `pasos:${location.pathname}${location.hash}:${nombre}:${[...contenido.querySelectorAll(".visor")].indexOf(visor)}`;
  const numerado = (i, t) => `${i + 1}. ${corto(t)}`;

  /* Soluciones y enunciados que se destapaban uno tras otro: pasan a ser un visor. */
  function convertirSolucion(sol) {
    const lis = [...sol.querySelectorAll(".paso-sol")];
    if (!lis.length) return;
    const visor = nuevo("div", "visor pe-visor", `<div class="pasos-botones" role="group" aria-label="Pasos"></div>`);
    visor.dataset.pe = "1";
    const barra = visor.firstElementChild;
    const vistas = lis.map((li, i) => {
      const nombre = li.querySelector(".paso-titulo").dataset.titulo || `Paso ${i + 1}`;
      const b = nuevo("button", ""), v = nuevo("div", "pe-vista");
      b.type = "button"; b.textContent = numerado(i, nombre); b.setAttribute("aria-pressed", i === 0);
      barra.append(b);
      v.append(paso(i, limpio(nombre), [...li.querySelector(".paso-cuerpo").childNodes]));
      v.hidden = i > 0;
      visor.append(v);
      plegar(v);
      return v;
    });
    barra.addEventListener("click", e => {
      const k = [...barra.children].indexOf(e.target.closest("button"));
      if (k < 0) return;
      vistas.forEach((v, j) => { v.hidden = j !== k; });
      [...barra.children].forEach((b, j) => b.setAttribute("aria-pressed", j === k));
    });
    sol.replaceChildren(visor);
    visor.prepend(avanceDe(claveDe(visor, lis.length), [...barra.children], visor));
  }

  /* Visores que ya tenían botones: cada paso queda oculto, con su número y «Paso hecho». */
  function decorar(visor) {
    visor.dataset.pe = "1";
    const barra = visor.querySelector(":scope > .pasos-botones");
    const vistas = [...visor.querySelectorAll("[data-vista-paso]")].filter(v => v.closest(".visor") === visor);
    if (!barra || !vistas.length) return;
    const botones = [...barra.children];
    vistas.forEach((v, i) => {
      v.querySelectorAll(":scope > .avance").forEach(a => a.remove());
      const nombre = limpio(botones[i]?.textContent || `Paso ${i + 1}`);
      if (botones[i] && !/^\d/.test(botones[i].textContent.trim())) botones[i].textContent = `${i + 1}. ${botones[i].textContent.trim()}`;
      plegar(v);
      v.append(paso(i, nombre, [...v.childNodes]));
      const num = parseInt(botones[i]?.textContent, 10);
      if (!Number.isNaN(num)) {
        v.querySelector(":scope > .pe-paso > h2 .pe-num").textContent = num;
        v.querySelector(":scope > .pe-paso > .pe-cuerpo > .pe-hecho").lastChild.textContent = ` Paso ${num} hecho`;
      }
    });
    visor.prepend(avanceDe(claveDe(visor, botones.length), botones, visor));
  }

  /* Los botones de paso llevan número y nombre, sin emojis. */
  function soloNumero(b) {
    const texto = b.textContent.replace(/\d\uFE0F?\u20E3|[\p{Extended_Pictographic}\uFE0F\u200D]/gu, "").replace(/\s+/g, " ").trim()
      .replace(/^(\d+\.)(\s*\d+\.)+/, "$1");
    const k = [...b.parentElement.children].indexOf(b);
    const nuevoTexto = /^\d+\. /.test(texto) || /^código completo/i.test(texto) ? texto : `${k + 1}. ${texto}`;
    if (b.textContent !== nuevoTexto) b.textContent = nuevoTexto;
  }

  function estandarizar() {
    transformar();
    contenido.querySelectorAll(".sol:not([data-pe])").forEach(s => { s.dataset.pe = "1"; convertirSolucion(s); });
    contenido.querySelectorAll(".visor:not([data-pe]):not(.visor-proy)").forEach(decorar);
    contenido.querySelectorAll(".pasos-botones button").forEach(soloNumero);
  }

  new MutationObserver(estandarizar).observe(contenido, { childList: true, subtree: true });
  estandarizar();
})();
