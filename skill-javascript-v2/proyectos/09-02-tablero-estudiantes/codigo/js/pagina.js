// La página USA los componentes: les da datos y escucha sus eventos

const lista = document.getElementById('lista');
const resumen = document.getElementById('resumen');
const registro = document.getElementById('registro');

// ─── Datos iniciales ───

lista.estudiantes = [
  { nombre: 'Ana', nota: 4.5, curso: 'Programación', comentario: 'Siempre entrega a tiempo' },
  { nombre: 'Bruno', nota: 2.5, curso: 'Programación' },
  { nombre: 'Carla', nota: 3.5, curso: 'Bases de datos', comentario: 'Lidera su equipo' },
  { nombre: 'Diego', nota: 2.5 },
];

// ─── Registro: el evento de las fichas llega hasta document ───

document.addEventListener('nota-cambiada', (e) => {
  // e.target se "retargetea": desde afuera no se ve lo que hay dentro de una sombra
  console.log('nota-cambiada → e.target: ' + e.target.tagName + ' · origen real: ' + e.composedPath()[0].tagName);

  const linea = document.createElement('li');
  linea.textContent = e.detail.nombre + ' → ' + e.detail.nota.toFixed(1) + (e.detail.aprobado ? ' ✅' : ' ❌');
  registro.prepend(linea);
});

// ─── Formulario: agregar un estudiante ───

document.getElementById('form-nuevo').addEventListener('submit', (e) => {
  e.preventDefault(); // Sin recargar la página
  const datos = new FormData(e.target);
  const nuevo = {
    nombre: datos.get('nombre').trim(),
    nota: Number(datos.get('nota')),
    curso: datos.get('curso').trim(),
  };
  if (nuevo.nombre === '') {
    return;
  }
  lista.estudiantes = [...lista.estudiantes, nuevo]; // El set vuelve a dibujar
  e.target.reset();
});

// ─── Quitar / poner el resumen: prueba de disconnectedCallback ───

document.getElementById('alternar-resumen').addEventListener('click', () => {
  if (resumen.isConnected) {
    resumen.remove();
  } else {
    document.getElementById('lateral').prepend(resumen);
  }
});

// ─── Cambiar color: una variable CSS sí entra en la sombra ───

document.getElementById('cambiar-color').addEventListener('click', () => {
  const raiz = document.documentElement;
  if (raiz.style.getPropertyValue('--color-curso') === '') {
    raiz.style.setProperty('--color-curso', 'rgb(126, 34, 206)');
  } else {
    raiz.style.removeProperty('--color-curso');
  }
});
