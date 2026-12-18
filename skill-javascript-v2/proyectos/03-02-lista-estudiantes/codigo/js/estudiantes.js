// ─── Paso 1 · La lista y cómo mostrarla ───────────────────────

// Un arreglo de objetos: cada objeto es un estudiante
const estudiantes = [
  { id: 1, nombre: 'Ana', edad: 19, nota: 4.5 },
  { id: 2, nombre: 'Bruno', edad: 23, nota: 2.8 },
  { id: 3, nombre: 'Carla', edad: 17, nota: 3.9 },
];

let siguienteId = 4;

// Dibuja en la página la lista que reciba
function mostrar(lista) {
  let html = '';
  for (const { id, nombre, edad, nota } of lista) {
    const estado = nota >= 3 ? '✅' : '❌';
    html += `<li>
      <span>${estado} <strong>${nombre}</strong> · ${edad} años · nota ${nota}</span>
      <button type="button" onclick="cambiarNota(${id})">✏️</button>
      <button type="button" onclick="eliminar(${id})">🗑️</button>
    </li>`;
  }
  document.getElementById('lista').innerHTML = html;
  mostrarResumen();
}

// ─── Paso 2 · Agregar (crear) ─────────────────────────────────

function agregar() {
  const formulario = document.getElementById('formulario');
  const datos = Object.fromEntries(new FormData(formulario));

  // Set con los nombres que ya existen: no se permiten repetidos
  const nombres = new Set();
  for (const estudiante of estudiantes) {
    nombres.add(estudiante.nombre.toLowerCase());
  }
  if (nombres.has(datos.nombre.trim().toLowerCase())) {
    alert(`Ya existe un estudiante llamado ${datos.nombre}`);
    return;
  }

  // Desestructuración: saca cada campo; FormData entrega todo como texto
  const { nombre, edad, nota } = datos;
  const nuevo = { id: siguienteId, nombre: nombre.trim(), edad: Number(edad), nota: Number(nota) };
  siguienteId++;

  estudiantes.push(nuevo);
  formulario.reset();
  mostrar(estudiantes);
}

// ─── Paso 3 · Modificar (actualizar) ──────────────────────────

function cambiarNota(id) {
  const posicion = estudiantes.findIndex((e) => e.id === id);
  const estudiante = estudiantes[posicion];

  const texto = prompt(`Nueva nota para ${estudiante.nombre}:`, estudiante.nota);
  if (texto === null || texto.trim() === '') {
    return; // Canceló o no escribió nada
  }

  // Un objeto nuevo: copia del anterior con la nota cambiada
  estudiantes[posicion] = { ...estudiante, nota: Number(texto) };
  mostrar(estudiantes);
}

// ─── Paso 4 · Eliminar ────────────────────────────────────────

function eliminar(id) {
  const posicion = estudiantes.findIndex((e) => e.id === id);
  if (confirm(`¿Eliminar a ${estudiantes[posicion].nombre}?`)) {
    estudiantes.splice(posicion, 1); // Quita 1 elemento desde esa posición
    mostrar(estudiantes);
  }
}

// ─── Paso 5 · Filtrar y ordenar ───────────────────────────────

function verAprobados() {
  const aprobados = estudiantes.filter((e) => e.nota >= 3);
  mostrar(aprobados);
}

function ordenarPorNota() {
  // [...estudiantes] es una copia: sort no desordena la lista original
  const ordenados = [...estudiantes].sort((a, b) => b.nota - a.nota);
  mostrar(ordenados);
}

// ─── Paso 6 · Resumen con Map y JSON ──────────────────────────

function mostrarResumen() {
  const conteo = new Map([
    ['✅ Aprobados', 0],
    ['❌ Reprobados', 0],
  ]);
  for (const { nota } of estudiantes) {
    const clave = nota >= 3 ? '✅ Aprobados' : '❌ Reprobados';
    conteo.set(clave, conteo.get(clave) + 1);
  }

  let texto = `Total: ${estudiantes.length}`;
  for (const [clave, cantidad] of conteo) {
    texto += ` · ${clave}: ${cantidad}`;
  }
  document.getElementById('resumen').textContent = texto;
}

function verJson() {
  document.getElementById('json').textContent = JSON.stringify(estudiantes, null, 2);
}

// ─── Arranque ─────────────────────────────────────────────────

mostrar(estudiantes);
