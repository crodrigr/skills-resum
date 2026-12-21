/* Mini conversor de Markdown a HTML para los ejercicios y talleres.
   Soporta: títulos, párrafos, listas anidadas, tablas, citas, código (Java coloreado), negrita, cursiva y `código`. */
(() => {
  const esc = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  function enLinea(t) {
    const trozos = [];
    t = t.replace(/`([^`]+)`/g, (_, c) => `\u0000${trozos.push("<code>" + esc(c) + "</code>") - 1}\u0000`);
    t = esc(t)
      .replace(/&lt;(https?:\/\/[^\s]+?)&gt;/g, '<a href="$1" target="_blank" rel="noopener">$1</a>')
      .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, '<img src="$2" alt="$1" loading="lazy">')
      .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")                 // enlaces relativos: solo el texto
      .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")
      .replace(/(^|[\s(])\*([^*\s][^*]*)\*(?=[\s).,;:!?]|$)/g, "$1<i>$2</i>")
      .replace(/(^|[\s(])_([^_\s][^_]*)_(?=[\s).,;:!?]|$)/g, "$1<i>$2</i>");
    return t.replace(/\u0000(\d+)\u0000/g, (_, i) => trozos[i]);
  }

  const celdas = l => l.trim().replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map(c => c.trim().replace(/\\\|/g, "|"));
  const esTabla = (l, s) => l.includes("|") && s !== undefined && /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(s);
  const MARCA = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/;

  function bloques(md, colorear) {
    const L = md.replace(/\r/g, "").split("\n");
    let i = 0, html = "";
    while (i < L.length) {
      const l = L[i];
      if (!l.trim()) { i++; continue; }
      let m;
      if (/^\s*<details>/.test(l)) {                            // desplegable
        const dentro = [];
        i++;
        while (i < L.length && !/^\s*<\/details>/.test(L[i])) dentro.push(L[i++]);
        i++;
        const t = dentro.join("\n"), r = t.match(/<summary>([\s\S]*?)<\/summary>/);
        html += `<details class="ver-arbol"><summary>${enLinea(r ? r[1] : "Ver")}</summary>${bloques(t.replace(r ? r[0] : "", ""), colorear)}</details>`;
        continue;
      }
      if ((m = l.match(/^\s*```(\w*)/))) {                      // código
        const lang = m[1], sangria = l.match(/^\s*/)[0].length, cod = [];
        i++;
        while (i < L.length && !/^\s*```/.test(L[i])) cod.push(L[i++].slice(Math.min(sangria, L[i - 1].match(/^\s*/)[0].length)));
        i++;
        const t = cod.join("\n");
        html += lang === "mermaid" ? `<div class="diagrama"><pre class="mermaid">${esc(t.replace(/\\n/g, "<br/>"))}</pre></div>`
          : `<pre class="${lang === "text" ? "consola" : ""}">${["java", "xml", "properties", "json", "bash", "sh", "powershell"].includes(lang) ? colorear(t, lang) : esc(t)}</pre>`;
      } else if ((m = l.match(/^(#{1,6})\s+(.*)$/))) {          // título
        const n = Math.min(6, Math.max(3, m[1].length + 1));
        html += `<h${n}>${enLinea(m[2])}</h${n}>`; i++;
      } else if (/^\s*([-*_])\1{2,}\s*$/.test(l)) { html += "<hr>"; i++;
      } else if (esTabla(l, L[i + 1])) {                        // tabla
        const cab = celdas(l); i += 2;
        let filas = "";
        while (i < L.length && L[i].includes("|") && L[i].trim()) filas += `<tr>${celdas(L[i++]).map(c => `<td>${enLinea(c)}</td>`).join("")}</tr>`;
        html += `<div class="tabla-md"><table><thead><tr>${cab.map(c => `<th>${enLinea(c)}</th>`).join("")}</tr></thead><tbody>${filas}</tbody></table></div>`;
      } else if (/^\s*>/.test(l)) {                             // cita
        const q = [];
        while (i < L.length && /^\s*>/.test(L[i])) q.push(L[i++].replace(/^\s*> ?/, ""));
        html += `<blockquote>${bloques(q.join("\n"), colorear)}</blockquote>`;
      } else if ((m = l.match(MARCA))) {                        // lista
        const orden = /\d/.test(m[2]), base = m[1].length, items = [];
        while (i < L.length) {
          const mm = L[i].match(MARCA);
          if (!mm || mm[1].length !== base) break;
          const cuerpo = [mm[3]];
          i++;
          while (i < L.length) {
            const x = L[i];
            if (!x.trim()) {                                    // línea vacía: sigue si lo próximo está indentado
              let j = i; while (j < L.length && !L[j].trim()) j++;
              if (j < L.length && L[j].match(/^\s*/)[0].length > base) { cuerpo.push(""); i++; continue; }
              break;
            }
            if (x.match(/^\s*/)[0].length > base) { cuerpo.push(x.slice(Math.min(base + 2, x.match(/^\s*/)[0].length))); i++; continue; }
            break;
          }
          let h = bloques(cuerpo.join("\n"), colorear);
          if ((h.match(/<p>/g) || []).length === 1 && h.startsWith("<p>") && h.indexOf("</p>") === h.lastIndexOf("</p>") && h.indexOf("</p>") === h.length - 4) h = h.slice(3, -4);
          items.push(`<li>${h}</li>`);
          while (i < L.length && !L[i].trim() && i + 1 < L.length && L[i + 1].match(MARCA) && L[i + 1].match(MARCA)[1].length === base) i++;
        }
        html += `<${orden ? "ol" : "ul"}>${items.join("")}</${orden ? "ol" : "ul"}>`;
      } else {                                                  // párrafo
        const p = [];
        while (i < L.length && L[i].trim() && !/^\s*(```|#{1,6}\s|>|<details)/.test(L[i]) && !L[i].match(MARCA) && !esTabla(L[i], L[i + 1])) p.push(L[i++]);
        if (!p.length) { p.push(L[i++]); }
        html += `<p>${enLinea(p.join(" "))}</p>`;
      }
    }
    return html;
  }


  /* Divide un Markdown en pasos para ir revelándolo de a poco -> [{titulo, md}] */
  function pasos(md) {
    const L = md.replace(/\r/g, "").split("\n"), B = [];
    const esTab = (l, sig) => l.includes("|") && sig !== undefined && /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(sig);
    let i = 0;
    while (i < L.length) {
      const l = L[i];
      if (!l.trim()) { i++; continue; }
      const ini = i; let tipo;
      if (/^\s*```/.test(l)) {
        const lang = l.match(/^\s*```(\w*)/)[1]; i++;
        while (i < L.length && !/^\s*```/.test(L[i])) i++;
        i++; tipo = lang === "java" ? "java" : lang === "mermaid" ? "diagrama" : "salida";
        B.push({ tipo, lang, txt: L.slice(ini, i).join("\n") }); continue;
      }
      if (/^#{1,6}\s/.test(l)) { i++; B.push({ tipo: "titulo", txt: l.replace(/^#+\s+/, "") }); continue; }
      if (esTab(l, L[i + 1])) { while (i < L.length && L[i].includes("|") && L[i].trim()) i++; tipo = "tabla"; }
      else if (/^\s*>/.test(l)) { while (i < L.length && /^\s*>/.test(L[i])) i++; tipo = "cita"; }
      else if (MARCA.test(l)) {
        i++;
        while (i < L.length) {
          if (L[i].trim()) { if (MARCA.test(L[i]) || /^\s+\S/.test(L[i])) { i++; continue; } break; }
          let j = i; while (j < L.length && !L[j].trim()) j++;
          if (j < L.length && (MARCA.test(L[j]) || /^\s+\S/.test(L[j]))) { i = j; continue; }
          break;
        }
        tipo = "lista";
      } else {
        while (i < L.length && L[i].trim() && !/^\s*(```|#{1,6}\s|>)/.test(L[i]) && !(i > ini && MARCA.test(L[i])) && !(i > ini && esTab(L[i], L[i + 1]))) i++;
        tipo = "parrafo";
      }
      B.push({ tipo, txt: L.slice(ini, i).join("\n") });
    }
    const plano = t => t.replace(/^\s*([-*+]|\d+[.)])\s+/, "").replace(/[`*_]/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/\s+/g, " ").trim();
    const corto = (t, n) => { t = plano(t).replace(/[:.]$/, ""); return t.length > n ? t.slice(0, n - 1).replace(/\s\S*$/, "") + "…" : t; };
    const intro = b => b.tipo === "parrafo" && (/:\s*$/.test(b.txt.trim()) || (/^\*\*[^*]+\*\*[^\n.]{0,60}$/.test(b.txt.trim()) && !b.txt.includes("\n")));
    const icono = b => ({ diagrama: "🗺️", java: "💻", salida: "✅", tabla: "📋", lista: "📝", cita: "💬", parrafo: "💡" }[b.tipo]);
    const P = [];
    let cur = null;
    for (const b of B) {
      if (b.tipo === "titulo") { cur = { titulo: b.txt, bloques: [], seccion: true }; P.push(cur); continue; }
      if (cur && (cur.seccion || cur.abierta)) { cur.bloques.push(b); cur.abierta = false; continue; }
      if (b.tipo === "lista" && cur && cur.bloques[cur.bloques.length - 1].tipo === "parrafo") { cur.bloques.push(b); continue; }
      cur = { bloques: [b], abierta: intro(b) };
      P.push(cur);
    }
    const salida = [];
    for (const p of P) {            // «Pasos» con lista numerada: cada ítem es un paso propio
      const k = p.titulo && /pasos/i.test(p.titulo) ? p.bloques.findIndex(x => x.tipo === "lista" && /^\d+[.)]/.test(x.txt)) : -1;
      if (k < 0) { salida.push(p); continue; }
      const items = [];
      for (const l of p.bloques[k].txt.split("\n")) { if (/^\d+[.)]\s/.test(l)) items.push([l]); else if (items.length) items[items.length - 1].push(l); }
      if (items.length < 2) { salida.push(p); continue; }
      const antes = p.bloques.slice(0, k).map(x => x.txt).join("\n\n");
      items.forEach((it, n) => {
        const cuerpo = it.map((l, j) => j === 0 ? l.replace(/^\d+[.)]\s+/, "") : l.replace(/^ {1,3}/, "")).join("\n");
        const negrita = cuerpo.match(/^\*\*([^*]+)\*\*/);
        const t = (negrita ? negrita[1] : cuerpo.split("\n")[0].replace(/[`*_]/g, "")).replace(/[.:]$/, "");
        salida.push({ titulo: `Paso ${n + 1}: ${t.length > 50 ? t.slice(0, 49).replace(/\s\S*$/, "") + "…" : t}`, bloques: [{ tipo: "parrafo", txt: (n === 0 && antes ? antes + "\n\n" : "") + cuerpo }], crudo: true });
      });
      const despues = p.bloques.slice(k + 1);
      if (despues.length) salida.push({ titulo: p.titulo + " (continuación)", bloques: despues });
    }
    return salida.map(p => {
      const [a, b2] = p.bloques;
      let titulo = p.titulo;
      if (!titulo) {
        if (intro(a) && b2) titulo = `${icono(b2)} ${corto(a.txt, 56)}`;
        else if (a.tipo === "diagrama") titulo = "🗺️ Diagrama";
        else if (a.tipo === "java") titulo = "💻 Código de la solución";
        else if (a.tipo === "salida") titulo = "✅ Salida esperada";
        else if (a.tipo === "tabla") titulo = "📋 Tabla de resultados";
        else titulo = `${icono(a)} ${corto(a.txt, 56)}`;
      }
      return { titulo, md: p.bloques.map(x => x.txt).join("\n\n") };
    });
  }
  window.mdPasos = pasos;

  window.mdAHtml = (md, colorear) => bloques(md, colorear || esc);
})();
