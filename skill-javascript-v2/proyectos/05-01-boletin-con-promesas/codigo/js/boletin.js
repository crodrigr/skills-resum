// ─── Paso 1 · Los datos del «servidor» y cómo mostrarlos ──────

const estudiantes = [
  { id: 1, nombre: 'Ana' },
  { id: 2, nombre: 'Bruno' },
  { id: 3, nombre: 'Carla' },
  { id: 4, nombre: 'Diego' },
];

// Las notas están aparte: hay que pedirlas en un segundo viaje
const notasPorId = new Map([
  [1, [4.5, 4.0, 4.8]],
  [2, [3.0, 2.5, 2.9]],
  [3, [3.9, 4.1, 3.6]],
  [4, [4.2, 3.8, 4.4]],
]);

const DEMORA = 1000; // Cada viaje al servidor tarda 1 segundo

function promedio(notas) {
  let suma = 0;
  for (const nota of notas) {
    suma += nota;
  }
  return suma / notas.length;
}

// Segundos que pasaron desde "inicio", con un decimal
function segundos(inicio) {
  return ((Date.now() - inicio) / 1000).toFixed(1);
}

function leerId() {
  return Number(document.getElementById('id-buscado').value);
}

function mostrarEstado(texto) {
  document.getElementById('estado').textContent = texto;
}

function limpiar() {
  document.getElementById('lista').innerHTML = '';
}

function mostrarBoletin(estudiante, notas) {
  const prom = promedio(notas);
  const marca = prom >= 3 ? '✅' : '❌';
  document.getElementById('lista').innerHTML +=
    `<li>${marca} <strong>${estudiante.nombre}</strong> · notas ${notas.join(', ')} · promedio ${prom.toFixed(1)}</li>`;
}

// ─── Paso 2 · El problema: callbacks anidados ─────────────────

function buscarConCallback(id, alTerminar) {
  setTimeout(() => {
    const estudiante = estudiantes.find((e) => e.id === id);
    if (estudiante === undefined) {
      alTerminar(new Error(`No existe un estudiante con id ${id}`));
      return;
    }
    alTerminar(null, estudiante);
  }, DEMORA);
}

function notasConCallback(id, alTerminar) {
  setTimeout(() => {
    alTerminar(null, notasPorId.get(id));
  }, DEMORA);
}

function verConCallbacks() {
  const id = leerId();
  const inicio = Date.now();
  limpiar();
  mostrarEstado('🌀 Buscando al estudiante…');

  buscarConCallback(id, (error, estudiante) => {
    if (error !== null) {
      mostrarEstado(`❌ ${error.message}`);
      return;
    }
    mostrarEstado(`🌀 Encontré a ${estudiante.nombre}, pido sus notas…`);

    notasConCallback(id, (error2, notas) => {
      if (error2 !== null) {
        mostrarEstado(`❌ ${error2.message}`);
        return;
      }
      mostrarBoletin(estudiante, notas);
      mostrarEstado(`🌀 Listo en ${segundos(inicio)} s, con callbacks anidados`);
    });
  });
}

// ─── Paso 3 · Funciones que devuelven una promesa ─────────────

function buscarEstudiante(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const estudiante = estudiantes.find((e) => e.id === id);
      if (estudiante === undefined) {
        reject(new Error(`No existe un estudiante con id ${id}`));
        return;
      }
      resolve(estudiante);
    }, DEMORA);
  });
}

function pedirNotas(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(notasPorId.get(id));
    }, DEMORA);
  });
}

function verConThen() {
  const id = leerId();
  const inicio = Date.now();
  let estudiante; // Se guarda para usarlo en el segundo .then
  limpiar();
  mostrarEstado('🔗 Buscando al estudiante…');

  buscarEstudiante(id)
    .then((encontrado) => {
      estudiante = encontrado;
      mostrarEstado(`🔗 Encontré a ${encontrado.nombre}, pido sus notas…`);
      return pedirNotas(id); // Devolver la promesa conecta el siguiente .then
    })
    .then((notas) => {
      mostrarBoletin(estudiante, notas);
      mostrarEstado(`🔗 Listo en ${segundos(inicio)} s, con una cadena de .then()`);
    })
    .catch((error) => {
      mostrarEstado(`❌ ${error.message}`); // Un solo lugar para los errores
    });
}

// ─── Paso 4 · Lo mismo con async/await ────────────────────────

async function verConAwait() {
  const id = leerId();
  const inicio = Date.now();
  limpiar();
  mostrarEstado('✨ Buscando al estudiante…');

  try {
    const estudiante = await buscarEstudiante(id); // Espera sin bloquear la página
    mostrarEstado(`✨ Encontré a ${estudiante.nombre}, pido sus notas…`);
    const notas = await pedirNotas(id);
    mostrarBoletin(estudiante, notas);
    mostrarEstado(`✨ Listo en ${segundos(inicio)} s, con async/await`);
  } catch (error) {
    mostrarEstado(`❌ ${error.message}`);
  } finally {
    console.log(`✨ El pedido del id ${id} terminó (bien o mal)`);
  }
}

// ─── Paso 5 · Uno por uno o todos a la vez ────────────────────

async function verUnoPorUno() {
  const inicio = Date.now();
  limpiar();
  mostrarEstado('🐢 Pidiendo las notas de a una…');

  for (const estudiante of estudiantes) {
    const notas = await pedirNotas(estudiante.id); // Espera antes del siguiente
    mostrarBoletin(estudiante, notas);
  }
  mostrarEstado(`🐢 ${estudiantes.length} boletines en ${segundos(inicio)} s: cada pedido esperó al anterior`);
}

async function verTodos() {
  const inicio = Date.now();
  limpiar();
  mostrarEstado('🚀 Pidiendo las notas de todos a la vez…');

  // Se lanzan todos los pedidos sin esperar: quedan las promesas en la lista
  const pedidos = [];
  for (const estudiante of estudiantes) {
    pedidos.push(pedirNotas(estudiante.id));
  }

  // Promise.all espera a que lleguen todas; el resultado respeta el orden
  const todasLasNotas = await Promise.all(pedidos);
  for (let i = 0; i < estudiantes.length; i++) {
    mostrarBoletin(estudiantes[i], todasLasNotas[i]);
  }
  mostrarEstado(`🚀 ${estudiantes.length} boletines en ${segundos(inicio)} s: los pedidos viajaron juntos`);
}
