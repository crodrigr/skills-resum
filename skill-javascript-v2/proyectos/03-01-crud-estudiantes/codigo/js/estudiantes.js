// ─── Paso 1 · Los datos ───────────────────────────────────────

// La lista (arreglo) de estudiantes: cada estudiante es un objeto
let estudiantes = [
  { id: 1, nombre: 'Ana Torres', edad: 19, curso: 'JavaScript', notas: [4.5, 4.0, 4.8] },
  { id: 2, nombre: 'Bruno Díaz', edad: 23, curso: 'Python', notas: [3.0, 2.5, 3.5] },
  { id: 3, nombre: 'Carla Méndez', edad: 17, curso: 'JavaScript', notas: [2.0, 3.0, 2.8] },
  { id: 4, nombre: 'Diego Ruiz', edad: 28, curso: 'Bases de datos', notas: [4.2, 3.9, 4.4] },
  { id: 5, nombre: 'Elena Gómez', edad: 21, curso: 'Python', notas: [5.0, 4.7, 4.9] },
  { id: 6, nombre: 'Felipe Rojas', edad: 31, curso: 'Bases de datos', notas: [3.4, 3.1, 2.9] },
];

// El id que recibirá el próximo estudiante
let siguienteId = 7;

// El id del estudiante que se está modificando (null: ninguno; se usa en el paso 3)
let idEditando = null;

// Nota mínima para aprobar
const NOTA_APROBATORIA = 3;

// Los niveles de desempeño: un Map recuerda el orden en que se agregan
const niveles = new Map([
  ['Superior', { minimo: 4.5, clase: 'superior' }],
  ['Alto', { minimo: 4.0, clase: 'alto' }],
  ['Básico', { minimo: 3.0, clase: 'basico' }],
  ['Bajo', { minimo: 0, clase: 'bajo' }],
]);

function promedio(notas) {
  if (notas.length === 0) {
    return 0;
  }
  let suma = 0;
  for (const nota of notas) {
    suma += nota;
  }
  return suma / notas.length;
}

// Recorre el Map en orden y devuelve el primer nivel que alcanza
function nivel(prom) {
  for (const [nombre, datos] of niveles) {
    if (prom >= datos.minimo) {
      return { nombre, ...datos };
    }
  }
}

// Evita que un texto escrito por el usuario se lea como HTML
function escapar(texto) {
  return String(texto)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function pintarTabla(lista) {
  document.getElementById('contador').textContent = `Mostrando ${lista.length} de ${estudiantes.length} estudiantes`;

  if (lista.length === 0) {
    document.getElementById('tabla').innerHTML = '<tr><td colspan="6" class="vacia">No hay estudiantes para mostrar.</td></tr>';
    return;
  }

  let html = '';
  for (const estudiante of lista) {
    const { id, nombre, edad, curso, notas } = estudiante;
    const prom = promedio(notas);
    const { nombre: textoNivel, clase } = nivel(prom);

    let htmlNotas = '';
    for (const nota of notas) {
      const baja = nota < NOTA_APROBATORIA ? ' baja' : '';
      htmlNotas += `<span class="nota${baja}">${nota.toFixed(1)}</span>`;
    }

    const seleccionado = id === idEditando ? ' class="seleccionado"' : '';
    html += `<tr${seleccionado}>
      <td><strong>${escapar(nombre)}</strong></td>
      <td>${edad}</td>
      <td>${escapar(curso)}</td>
      <td>${htmlNotas}</td>
      <td><span class="nivel ${clase}">${prom.toFixed(2)} · ${textoNivel}</span></td>
      <td class="botones-fila">
        <button type="button" onclick="editar(${id})">✏️ Editar</button>
        <button type="button" onclick="eliminar(${id})">🗑️</button>
      </td>
    </tr>`;
  }
  document.getElementById('tabla').innerHTML = html;
}

// ─── Paso 2 · Crear con FormData ──────────────────────────────

function mostrarMensaje(texto, tipo) {
  const mensaje = document.getElementById('mensaje');
  mensaje.textContent = texto;
  mensaje.className = `mensaje ${tipo}`;
}

// Lee el formulario y lo convierte en un objeto estudiante (sin id)
function leerFormulario() {
  const datos = Object.fromEntries(new FormData(document.getElementById('formulario')));

  const notas = [];
  for (const parte of datos.notas.split(',')) {
    if (parte.trim() !== '') {
      notas.push(Number(parte.trim()));
    }
  }

  return {
    nombre: datos.nombre.trim(),
    edad: Number(datos.edad),
    curso: datos.curso.trim(),
    notas,
  };
}

// Devuelve el texto del error, o '' si todo está bien
function validar(estudiante) {
  const { nombre, edad, curso, notas } = estudiante;

  if (nombre === '') {
    return 'Escribí el nombre.';
  }

  // Set con los nombres que ya existen (sin contar al que se está editando)
  const nombres = new Set();
  for (const otro of estudiantes) {
    if (otro.id !== idEditando) {
      nombres.add(otro.nombre.toLowerCase());
    }
  }
  if (nombres.has(nombre.toLowerCase())) {
    return `Ya existe un estudiante llamado ${nombre}.`;
  }

  if (!Number.isInteger(edad) || edad < 5 || edad > 100) {
    return 'La edad debe ser un número entero entre 5 y 100.';
  }
  if (curso === '') {
    return 'Escribí el curso.';
  }
  if (notas.length === 0) {
    return 'Escribí al menos una calificación.';
  }
  for (const nota of notas) {
    if (Number.isNaN(nota) || nota < 0 || nota > 5) {
      return 'Cada calificación debe ser un número entre 0 y 5.';
    }
  }
  return '';
}

function limpiarFormulario() {
  document.getElementById('formulario').reset();
  document.getElementById('nombre').focus();
}

function guardar() {
  const datos = leerFormulario();
  const error = validar(datos);
  if (error !== '') {
    mostrarMensaje(error, 'error');
    return;
  }

  if (idEditando === null) {
    // Crear: el id va primero y el resto se copia con spread
    estudiantes.push({ id: siguienteId, ...datos });
    siguienteId += 1;
    mostrarMensaje(`✅ ${datos.nombre} fue creado.`, 'ok');
  } else {
    // Modificar: se copia el estudiante y se pisan los campos nuevos
    const posicion = estudiantes.findIndex((e) => e.id === idEditando);
    estudiantes[posicion] = { ...estudiantes[posicion], ...datos };
    mostrarMensaje(`✅ ${datos.nombre} fue modificado.`, 'ok');
    terminarEdicion();
  }

  limpiarFormulario();
  actualizar();
}

// ─── Paso 3 · Modificar y eliminar ────────────────────────────

function editar(id) {
  const estudiante = estudiantes.find((e) => e.id === id);
  const { nombre, edad, curso, notas } = estudiante;

  idEditando = id;
  document.getElementById('nombre').value = nombre;
  document.getElementById('edad').value = edad;
  document.getElementById('curso').value = curso;
  document.getElementById('notas').value = notas.join(', ');

  document.getElementById('titulo-formulario').textContent = `✏️ Modificar a ${nombre}`;
  document.getElementById('boton-guardar').textContent = 'Guardar cambios';
  document.getElementById('boton-cancelar').classList.remove('oculto');
  document.querySelector('aside').classList.add('editando');
  mostrarMensaje('', '');
  actualizar();
}

// Vuelve el formulario al modo «crear»
function terminarEdicion() {
  idEditando = null;
  document.getElementById('titulo-formulario').textContent = '➕ Nuevo estudiante';
  document.getElementById('boton-guardar').textContent = 'Crear estudiante';
  document.getElementById('boton-cancelar').classList.add('oculto');
  document.querySelector('aside').classList.remove('editando');
}

function cancelarEdicion() {
  terminarEdicion();
  limpiarFormulario();
  mostrarMensaje('', '');
  actualizar();
}

function eliminar(id) {
  const posicion = estudiantes.findIndex((e) => e.id === id);
  const { nombre } = estudiantes[posicion];

  if (!confirm(`¿Eliminar a ${nombre}?`)) {
    return;
  }

  estudiantes.splice(posicion, 1);
  if (id === idEditando) {
    cancelarEdicion();
  }
  mostrarMensaje(`🗑️ ${nombre} fue eliminado.`, 'ok');
  actualizar();
}

// ─── Paso 4 · Ordenar ─────────────────────────────────────────

// Cada criterio del <select> con su función de comparación
const comparadores = new Map([
  ['nombre-asc', (a, b) => a.nombre.localeCompare(b.nombre)],
  ['nombre-desc', (a, b) => b.nombre.localeCompare(a.nombre)],
  ['edad-asc', (a, b) => a.edad - b.edad],
  ['edad-desc', (a, b) => b.edad - a.edad],
  ['promedio-desc', (a, b) => promedio(b.notas) - promedio(a.notas)],
  ['promedio-asc', (a, b) => promedio(a.notas) - promedio(b.notas)],
]);

function leerFiltros() {
  return Object.fromEntries(new FormData(document.getElementById('filtros')));
}

// Ordena una copia: la lista original no cambia
function ordenar(lista) {
  const { orden } = leerFiltros();
  return [...lista].sort(comparadores.get(orden));
}

// ─── Paso 5 · Filtrar ─────────────────────────────────────────

function filtrar(lista) {
  const { buscar, curso, edadMin, edadMax, notaMin, estado } = leerFiltros();
  const texto = buscar.trim().toLowerCase();

  return lista.filter((e) => {
    const prom = promedio(e.notas);
    const aprobado = prom >= NOTA_APROBATORIA;

    return e.nombre.toLowerCase().includes(texto)
      && (curso === '' || e.curso === curso)
      && (edadMin === '' || e.edad >= Number(edadMin))
      && (edadMax === '' || e.edad <= Number(edadMax))
      && (notaMin === '' || prom >= Number(notaMin))
      && (estado === 'todos'
        || (estado === 'aprobados' && aprobado)
        || (estado === 'reprobados' && !aprobado));
  });
}

// Un Set guarda cada curso una sola vez
function pintarCursos() {
  const cursos = new Set();
  for (const { curso } of estudiantes) {
    cursos.add(curso);
  }

  const select = document.getElementById('filtro-curso');
  const elegido = select.value;

  let opciones = '<option value="">Todos</option>';
  let sugerencias = '';
  for (const curso of [...cursos].sort((a, b) => a.localeCompare(b))) {
    opciones += `<option value="${escapar(curso)}">${escapar(curso)}</option>`;
    sugerencias += `<option value="${escapar(curso)}">`;
  }
  select.innerHTML = opciones;
  document.getElementById('lista-cursos').innerHTML = sugerencias;

  // Si el curso elegido todavía existe, se deja elegido
  select.value = cursos.has(elegido) ? elegido : '';
}

// ─── Paso 6 · Resumen con Map ─────────────────────────────────

// Map: curso → { cantidad, suma de promedios }
function resumenPorCurso(lista) {
  const resumen = new Map();
  for (const { curso, notas } of lista) {
    const actual = resumen.get(curso) || { cantidad: 0, suma: 0 };
    resumen.set(curso, {
      cantidad: actual.cantidad + 1,
      suma: actual.suma + promedio(notas),
    });
  }
  return resumen;
}

function pintarResumen(lista) {
  let suma = 0;
  let aprobados = 0;
  for (const { notas } of lista) {
    const prom = promedio(notas);
    suma += prom;
    if (prom >= NOTA_APROBATORIA) {
      aprobados += 1;
    }
  }
  const general = lista.length === 0 ? 0 : suma / lista.length;
  const resumen = resumenPorCurso(lista);

  document.getElementById('tarjetas').innerHTML = `
    <div class="tarjeta"><span>👥 Estudiantes</span><strong>${lista.length}</strong></div>
    <div class="tarjeta"><span>📊 Promedio general</span><strong>${general.toFixed(2)}</strong></div>
    <div class="tarjeta"><span>✅ Aprobados</span><strong>${aprobados}</strong></div>
    <div class="tarjeta"><span>❌ Reprobados</span><strong>${lista.length - aprobados}</strong></div>
    <div class="tarjeta"><span>📚 Cursos</span><strong>${resumen.size}</strong></div>`;

  let html = '';
  for (const [curso, { cantidad, suma: sumaCurso }] of resumen) {
    html += `<span class="chip-curso">📘 ${escapar(curso)}: ${cantidad} · promedio ${(sumaCurso / cantidad).toFixed(2)}</span>`;
  }
  document.getElementById('por-curso').innerHTML = html;
}

// ─── Paso 7 · Guardar con JSON ────────────────────────────────

const CLAVE = 'crud-estudiantes';

// Convierte los datos en texto JSON y los guarda en el navegador
function guardarDatos() {
  localStorage.setItem(CLAVE, JSON.stringify({ siguienteId, estudiantes }));
}

// Si hay datos guardados, los vuelve a convertir en objetos
function cargarDatos() {
  const texto = localStorage.getItem(CLAVE);
  if (texto !== null) {
    const datos = JSON.parse(texto);
    estudiantes = datos.estudiantes;
    siguienteId = datos.siguienteId;
  }
}

function verJson() {
  document.getElementById('json').textContent = JSON.stringify(vista(), null, 2);
  document.getElementById('ventana-json').showModal();
}

// Borra lo guardado y recarga: vuelven los 6 estudiantes de ejemplo
function restablecer() {
  if (confirm('¿Borrar los cambios y volver a los datos de ejemplo?')) {
    localStorage.removeItem(CLAVE);
    location.reload();
  }
}

// ─── Arranque ─────────────────────────────────────────────────

// La lista que se ve: primero se filtra y después se ordena
function vista() {
  return ordenar(filtrar(estudiantes));
}

// Vuelve a dibujar todo después de cada cambio
function actualizar() {
  pintarCursos();
  const lista = vista();
  pintarTabla(lista);
  pintarResumen(lista);
  guardarDatos();
}

cargarDatos();
actualizar();
