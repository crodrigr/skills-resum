// ─── Paso 1 · Los datos, la lista y el reloj ──────────────────

// Hacemos de cuenta que estos datos están en un servidor lejano
const datosDelServidor = [
  { id: 1, nombre: 'Ana', nota: 4.5 },
  { id: 2, nombre: 'Bruno', nota: 2.8 },
  { id: 3, nombre: 'Carla', nota: 3.9 },
  { id: 4, nombre: 'Diego', nota: 4.2 },
];

function mostrar(lista) {
  let html = '';
  for (const { id, nombre, nota } of lista) {
    html += `<li>#${id} · <strong>${nombre}</strong> · nota ${nota}</li>`;
  }
  document.getElementById('lista').innerHTML = html;
}

function mostrarEstado(texto) {
  document.getElementById('estado').textContent = texto;
}

// El reloj suma 1 cada segundo. Si se detiene, la página está congelada
let segundos = 0;
setInterval(() => {
  segundos++;
  document.getElementById('reloj').textContent = `⏱️ ${segundos} s`;
}, 1000);

// ─── Paso 2 · El problema: esperar bloqueando ─────────────────

// Ocupa a JavaScript durante "ms" milisegundos sin hacer nada útil
function esperarBloqueando(ms) {
  const fin = Date.now() + ms;
  while (Date.now() < fin) {
    // Da vueltas hasta que pase el tiempo
  }
}

function cargarBloqueando() {
  mostrar([]);
  mostrarEstado('⏳ Cargando…'); // Este mensaje no se llega a ver
  esperarBloqueando(2000);
  mostrar(datosDelServidor);
  mostrarEstado('🐢 Llegaron los datos, pero la página estuvo congelada 2 s');
}

// ─── Paso 3 · La solución: un callback ────────────────────────

// Pide los estudiantes al "servidor": la respuesta llega en 2 s.
// Cuando llega, llama a la función alTerminar (el callback)
function pedirEstudiantes(alTerminar) {
  setTimeout(() => {
    alTerminar([...datosDelServidor]);
  }, 2000);
}

function cargarSinBloquear() {
  mostrar([]);
  mostrarEstado('⏳ Cargando…');
  console.log('1. Pido los estudiantes');

  pedirEstudiantes((estudiantes) => {
    console.log('3. Llegaron los estudiantes');
    mostrar(estudiantes);
    mostrarEstado(`⚡ Llegaron ${estudiantes.length} estudiantes y la página nunca se congeló`);
  });

  console.log('2. Sigo con lo demás mientras espero');
}

// ─── Paso 4 · Cuando algo sale mal: error primero ─────────────

// El callback recibe (error, estudiante): si no hubo error, error es null
function buscarEstudiante(id, alTerminar) {
  setTimeout(() => {
    const estudiante = datosDelServidor.find((e) => e.id === id);
    if (estudiante === undefined) {
      alTerminar(`No existe un estudiante con id ${id}`);
      return;
    }
    alTerminar(null, estudiante);
  }, 1000);
}

function buscar() {
  const id = Number(document.getElementById('id-buscado').value);
  mostrar([]);
  mostrarEstado(`🔎 Buscando el id ${id}…`);

  buscarEstudiante(id, (error, estudiante) => {
    if (error !== null) {
      mostrarEstado(`❌ ${error}`);
      return;
    }
    mostrar([estudiante]);
    mostrarEstado(`✅ Encontrado: ${estudiante.nombre}`);
  });
}
