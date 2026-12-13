// =====================================================================
//  Resumen: Callback  vs  Promesa  vs  async/await  con JSONPlaceholder
//  El mismo flujo en los 3 estilos:
//    1) Traer un usuario
//    2) Traer los posts de ese usuario
//    3) Traer los comentarios del primer post
//
//  El código que ves en la página es el de estas funciones: no está copiado.
// =====================================================================

const API = "https://jsonplaceholder.typicode.com";

// ---------- 1) CALLBACK: XMLHttpRequest + callback(error, datos) ----------
function getConCallback(ruta, callback) {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", API + ruta);
  xhr.onload = () => {
    if (xhr.status === 200) {
      callback(null, JSON.parse(xhr.responseText)); // ✅ éxito
    } else {
      callback(new Error(`HTTP ${xhr.status} en ${ruta}`)); // ❌ error
    }
  };
  xhr.onerror = () => callback(new Error("Sin conexión con la API"));
  xhr.send();
}

function demoCallback(id, log) {
  log(`Pidiendo usuario ${id}...`);

  // Cada paso va DENTRO del anterior
  getConCallback(`/users/${id}`, (err, usuario) => {
    if (err) return log(err.message, "error");
    log(`Usuario: ${usuario.name}`, "ok");

    getConCallback(`/posts?userId=${usuario.id}`, (err, posts) => {
      if (err) return log(err.message, "error");
      log(`Posts: ${posts.length}. El primero: "${posts[0].title}"`, "ok");

      getConCallback(`/comments?postId=${posts[0].id}`, (err, comentarios) => {
        if (err) return log(err.message, "error");
        log(`Comentarios: ${comentarios.length}`, "ok");
        comentarios.forEach((c) => log(`  → ${c.email}`));
        log("Fin", "fin");
      });
    });
  });

  log("Esta línea se imprime antes de la respuesta (no bloqueante)", "aviso");
}

// ---------- 2) PROMESA: new Promise + .then / .catch / .finally ----------
function getConPromesa(ruta) {
  return new Promise((resolve, reject) => {
    getConCallback(ruta, (err, datos) => {
      if (err) reject(err); // estado: rejected
      else resolve(datos); // estado: fulfilled
    });
  });
}

function demoPromesa(id, log) {
  log(`Pidiendo usuario ${id}...`);

  // Cadena plana: cada .then devuelve la siguiente promesa
  getConPromesa(`/users/${id}`)
    .then((usuario) => {
      log(`Usuario: ${usuario.name}`, "ok");
      return getConPromesa(`/posts?userId=${usuario.id}`);
    })
    .then((posts) => {
      log(`Posts: ${posts.length}. El primero: "${posts[0].title}"`, "ok");
      return getConPromesa(`/comments?postId=${posts[0].id}`);
    })
    .then((comentarios) => {
      log(`Comentarios: ${comentarios.length}`, "ok");
      comentarios.forEach((c) => log(`  → ${c.email}`));
    })
    .catch((err) => log(err.message, "error")) // UN solo manejo de errores
    .finally(() => log("Fin", "fin"));

  log("Esta línea se imprime antes de la respuesta (no bloqueante)", "aviso");
}

// ---------- 3) ASYNC/AWAIT: fetch ya devuelve una promesa ----------
async function getConFetch(ruta) {
  const respuesta = await fetch(API + ruta);
  // fetch NO falla con un 404: hay que revisarlo
  if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status} en ${ruta}`);
  return respuesta.json();
}

async function demoAsync(id, log) {
  log(`Pidiendo usuario ${id}...`);
  try {
    const usuario = await getConFetch(`/users/${id}`);
    log(`Usuario: ${usuario.name}`, "ok");

    const posts = await getConFetch(`/posts?userId=${usuario.id}`);
    log(`Posts: ${posts.length}. El primero: "${posts[0].title}"`, "ok");

    const comentarios = await getConFetch(`/comments?postId=${posts[0].id}`);
    log(`Comentarios: ${comentarios.length}`, "ok");
    comentarios.forEach((c) => log(`  → ${c.email}`));
  } catch (err) {
    log(err.message, "error"); // try/catch de siempre
  } finally {
    log("Fin", "fin");
  }
}

// ---------- 4) EN PARALELO: Promise.all ----------
async function demoParalelo(id, log) {
  log("Pido usuarios, posts y comentarios a la vez...");
  const inicio = performance.now();
  try {
    const [usuarios, posts, comentarios] = await Promise.all([
      getConFetch("/users"),
      getConFetch("/posts"),
      getConFetch("/comments"),
    ]);
    log(`${usuarios.length} usuarios, ${posts.length} posts, ${comentarios.length} comentarios`, "ok");
    log(`Fin en ${Math.round(performance.now() - inicio)} ms`, "fin");
  } catch (err) {
    log(err.message, "error"); // si falla UNA, falla Promise.all
  }
}

// ---------- 5) ENVIAR DATOS: POST ----------
async function demoPost(id, log) {
  try {
    const respuesta = await fetch(`${API}/posts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: Number(id), title: "Mi post", body: "Hola" }),
    });
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
    const nuevo = await respuesta.json();
    log(`Creado (${respuesta.status}): ${JSON.stringify(nuevo)}`, "ok");
    log("Ojo: JSONPlaceholder simula la escritura, no guarda nada", "aviso");
  } catch (err) {
    log(err.message, "error");
  }
}

// =====================================================================
//  A partir de acá: solo el funcionamiento de la página
// =====================================================================

const DEMOS = {
  callback: { fn: demoCallback, codigo: [getConCallback, demoCallback] },
  promesa: { fn: demoPromesa, codigo: [getConPromesa, demoPromesa] },
  async: { fn: demoAsync, codigo: [getConFetch, demoAsync] },
  paralelo: { fn: demoParalelo, codigo: [demoParalelo] },
  post: { fn: demoPost, codigo: [demoPost] },
};

function colorear(codigo) {
  const seguro = codigo.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const partes = /(`[^`]*`|"[^"\n]*")|(\/\/.*)|\b(const|function|return|if|else|async|await|new|try|catch|finally)\b/g;
  return seguro.replace(partes, (t, texto, comentario) =>
    `<span class="${texto ? "s" : comentario ? "c" : "k"}">${t}</span>`
  );
}

const panelDe = (nombre) => document.getElementById(`panel-${nombre}`);

function ejecutar(nombre) {
  const panel = panelDe(nombre);
  // Cada ejecución escribe en su propia caja: si volvés a pulsar, no se mezclan
  const caja = document.createElement("div");
  panel.replaceChildren(caja);

  const log = (mensaje, tipo = "info") => {
    const linea = document.createElement("div");
    linea.className = `linea ${tipo}`;
    linea.textContent = mensaje;
    caja.appendChild(linea);
    console.log(`[${nombre}] ${mensaje}`);
  };

  DEMOS[nombre].fn(document.getElementById("usuario").value, log);
}

for (const [nombre, demo] of Object.entries(DEMOS)) {
  document.getElementById(`codigo-${nombre}`).innerHTML = colorear(demo.codigo.join("\n\n"));
}

document.querySelectorAll("[data-run]").forEach((btn) => {
  btn.onclick = () => ejecutar(btn.dataset.run);
});

document.querySelectorAll("[data-clear]").forEach((btn) => {
  btn.onclick = () => panelDe(btn.dataset.clear).replaceChildren();
});

document.getElementById("btn-todos").onclick = () => ["callback", "promesa", "async"].forEach(ejecutar);

document.getElementById("btn-limpiar-todo").onclick = () =>
  document.querySelectorAll(".panel").forEach((p) => p.replaceChildren());
