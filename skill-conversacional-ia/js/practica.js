/* Integra las prácticas (páginas sueltas 01… 06) con el resto del curso: barra superior, menú lateral,
   modo clase y pizarra. Se incluye al final de cada práctica con <script src="../js/practica.js"></script>. */
(() => {
  const origen = document.currentScript.src;                    // …/skill-conversacional-ia/js/practica.js
  const de = ruta => new URL(ruta, origen).href;
  const cargar = (ruta, luego) => {
    const s = document.createElement("script");
    s.src = de(ruta);
    s.onload = luego;
    document.body.append(s);
  };
  const PRACTICAS = [["01-ollama-docker", "🦙 Ollama con Docker"], ["02-rag-documentos", "📚 RAG con documentos"],
                     ["03-openrouter", "☁️ OpenRouter"], ["04-rag-bd-relacional", "🗄️ RAG sobre PostgreSQL"],
                     ["06-asistente-api", "🤖 Asistente con API"]];

  const estilo = document.createElement("style");
  estilo.textContent = `
    body { padding-left: 17rem; }
    .pc-barra { position: sticky; top: 0; z-index: 20; display: flex; align-items: center; gap: .6rem; height: 3.6rem; margin-left: -17rem; padding: 0 1rem;
      background: #0d0f1f; border-bottom: 1px solid #292c60; }
    .pc-barra .pc-logo { margin-right: auto; font-weight: 700; font-size: 1.1rem; color: #e2e5f8; text-decoration: none; }
    .pc-barra .pc-volver { color: #e2e5f8; text-decoration: none; border: 1px solid #292c60; border-radius: 8px; padding: .35rem .8rem; }
    .pc-menu { position: fixed; left: 0; top: 3.6rem; bottom: 0; width: 17rem; box-sizing: border-box; overflow-y: auto; z-index: 10; padding: .7rem;
      background: #121429; border-right: 1px solid #292c60; font-size: .92rem; }
    .pc-menu a { display: block; padding: .35rem .6rem; border-radius: 8px; color: #e2e5f8; text-decoration: none; }
    .pc-menu a:hover { background: #181b37; }
    .pc-menu a.pc-activa { background: #5a2fd0; color: #fff; }
    .pc-menu a.pc-sub { padding-left: 1.7rem; }
    section { scroll-margin-top: 4.5rem; }
    html body.clase { font-size: 1.25rem; }
    body.clase { padding-left: 0; }
    body.clase .pc-barra { margin-left: 0; }
    body.clase .pc-menu { display: none; }
    body.clase main { max-width: 1400px; }
    body.clase pre { font-size: 1.05rem; }
    @media (max-width: 900px) { body { padding-left: 0; } .pc-barra { margin-left: 0; } .pc-menu { display: none; } }`;
  document.head.append(estilo);

  const barra = document.createElement("div");
  barra.className = "pc-barra";
  barra.innerHTML = `<a class="pc-logo" href="${de("../index.html")}">🤖 IA conversacional</a>
    <a class="pc-volver" href="${de("../../index.html")}">← Cursos</a>
    <button type="button" id="btn-proyectar" title="Letra grande para explicar en clase">🔍 Modo clase</button>`;
  barra.querySelector("button").addEventListener("click", () => document.body.classList.toggle("clase"));

  const menu = document.createElement("div");
  menu.className = "pc-menu";
  menu.setAttribute("role", "navigation");
  menu.setAttribute("aria-label", "Curso");
  const enlace = (ruta, texto, clase = "") => {
    const a = document.createElement("a");
    a.href = de(ruta);
    a.textContent = texto;
    a.className = clase;
    return a;
  };
  function pintarMenu() {
    menu.replaceChildren(enlace("../index.html#inicio", "🧭 Mapa del curso"),
      ...(window.UNIDADES || []).map(u => enlace(`../index.html#u${u.n}`, `📘 ${u.n}. ${u.titulo}`)),
      enlace("../index.html#preguntas", "💬 Preguntas"),
      enlace("../index.html#proyectos", "📁 Prácticas y proyectos"),
      ...PRACTICAS.map(([carpeta, nombre]) =>
        enlace(`../${carpeta}/index.html`, nombre, `pc-sub${location.pathname.includes(`/${carpeta}/`) ? " pc-activa" : ""}`)));
  }
  pintarMenu();
  document.body.prepend(barra, menu);

  cargar("datos.js", pintarMenu);                                // los títulos de las unidades
  cargar("../../pizarra.js");
})();
