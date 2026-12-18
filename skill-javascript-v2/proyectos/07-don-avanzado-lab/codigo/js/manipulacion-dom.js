// 1 y 5. Crear nodos con createElement() y renderizar la lista.
function crearTarjeta(estudiante) {
  const tarjeta = document.createElement("article");
  tarjeta.classList.add("student-card");
  tarjeta.dataset.id = String(estudiante.id); // 7. dataset

  if (estudiante.nota < 3) tarjeta.classList.add("reprobado");

  // Usamos textContent para datos, evitando interpretar el nombre como HTML.
  const titulo = document.createElement("h3");
  titulo.textContent = estudiante.nombre;

  const edad = document.createElement("p");
  edad.textContent = `Edad: ${estudiante.edad}`;

  const nota = document.createElement("p");
  nota.textContent = `Nota: ${estudiante.nota.toFixed(1)}`;

  const estado = document.createElement("p");
  estado.textContent = estudiante.nota >= 3 ? "Estado: Aprobado" : "Estado: Reprobado";

  const acciones = document.createElement("div");
  acciones.className = "card-actions";

  const editar = document.createElement("button");
  editar.type = "button";
  editar.className = "button button-secondary";
  editar.textContent = "Editar";
  editar.dataset.action = "editar";

  const duplicar = document.createElement("button");
  duplicar.type = "button";
  duplicar.className = "button button-secondary";
  duplicar.textContent = "Duplicar";
  duplicar.dataset.action = "duplicar";

  const eliminar = document.createElement("button");
  eliminar.type = "button";
  eliminar.className = "button button-danger";
  eliminar.textContent = "Eliminar";
  eliminar.dataset.action = "eliminar";

  acciones.append(editar, duplicar, eliminar);
  tarjeta.append(titulo, edad, nota, estado, acciones);
  return tarjeta;
}

function mostrarEstudiantes() {
  const contenedor = document.getElementById("listaEstudiantes");
  contenedor.replaceChildren(); // 4. Reemplazar/eliminar nodos existentes.

  estudiantes.forEach(estudiante => {
    contenedor.append(crearTarjeta(estudiante)); // 1. append()
  });

  document.getElementById("listaVacia").hidden = estudiantes.length !== 0;
  actualizarSelector();
  actualizarEstadisticas();
}

function agregarEstudiante(event) {
  event.preventDefault();
  const nombre = document.getElementById("nombre").value.trim();
  const edad = Number(document.getElementById("edad").value);
  const notaTexto = document.getElementById("nota").value;
  const nota = Number(notaTexto);

  if (!nombre || !Number.isInteger(edad) || edad < 1 || edad > 100 ||
      notaTexto === "" || !Number.isFinite(nota) || nota < 0 || nota > 5) {
    mostrarMensaje("Ingresa un nombre, una edad válida y una nota entre 0 y 5.");
    return;
  }

  estudiantes.push({ id: Date.now(), nombre, edad, nota });
  mostrarEstudiantes();
  event.target.reset();
  mostrarMensaje(`Estudiante ${nombre} agregado correctamente.`);
}

function eliminarEstudiante(id, conAnimacion = false) {
  const tarjeta = obtenerTarjeta(id);
  const finalizar = () => {
    estudiantes = estudiantes.filter(estudiante => estudiante.id !== Number(id));
    mostrarEstudiantes();
  };

  if (conAnimacion && tarjeta && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    tarjeta.classList.add("removing"); // 13. transición con clase CSS.
    tarjeta.addEventListener("transitionend", finalizar, { once: true });
    // Respaldo si transitionend no se dispara.
    window.setTimeout(() => {
      if (tarjeta.isConnected) finalizar();
    }, 350);
  } else {
    finalizar();
  }
}

function editarEstudiante(id) {
  const estudiante = estudiantes.find(item => item.id === Number(id));
  if (!estudiante) return;
  const nombre = prompt("Nombre:", estudiante.nombre);
  if (nombre === null) return;
  const notaTexto = prompt("Nota entre 0 y 5:", String(estudiante.nota));
  if (notaTexto === null) return;
  const nota = Number(notaTexto);
  if (!nombre.trim() || notaTexto.trim() === "" || !Number.isFinite(nota) || nota < 0 || nota > 5) {
    mostrarMensaje("No se realizaron cambios: revisa el nombre y la nota.");
    return;
  }
  estudiante.nombre = nombre.trim();
  estudiante.nota = nota;
  mostrarEstudiantes();
  mostrarMensaje("Estudiante actualizado.");
}

function obtenerTarjeta(id) {
  return document.querySelector(`.student-card[data-id="${CSS.escape(String(id))}"]`);
}

// 3. Clonar nodos. La copia recibe un identificador nuevo para evitar IDs duplicados.
function clonarTarjeta(id) {
  const original = obtenerTarjeta(id);
  if (!original) return;
  const copia = original.cloneNode(true); // true copia también descendientes.
  const nuevoId = Date.now();
  copia.dataset.id = String(nuevoId);
  const nombreOriginal = estudiantes.find(item => item.id === Number(id));
  const clon = { ...nombreOriginal, id: nuevoId, nombre: `${nombreOriginal.nombre} (copia)` };
  estudiantes.push(clon);
  mostrarEstudiantes();
  mostrarMensaje("Tarjeta clonada. cloneNode(true) copia la estructura, no los eventos registrados con addEventListener.");
}

// 2. Mover nodos: insertBefore() mueve el nodo existente, no crea una copia.
function moverEstudiante(id, direccion) {
  const contenedor = document.getElementById("listaEstudiantes");
  const tarjeta = obtenerTarjeta(id);
  if (!tarjeta) return;
  if (direccion < 0 && tarjeta.previousElementSibling) {
    contenedor.insertBefore(tarjeta, tarjeta.previousElementSibling);
  } else if (direccion > 0 && tarjeta.nextElementSibling) {
    contenedor.insertBefore(tarjeta.nextElementSibling, tarjeta);
  }
  // Sincronizamos el arreglo con el orden visible.
  const ordenIds = [...contenedor.children].map(nodo => Number(nodo.dataset.id));
  estudiantes.sort((a, b) => ordenIds.indexOf(a.id) - ordenIds.indexOf(b.id));
  actualizarSelector();
}

// 6 y 7. Propiedades, href, src y dataset.
function inspeccionarPropiedades(id) {
  const estudiante = estudiantes.find(item => item.id === Number(id));
  const tarjeta = obtenerTarjeta(id);
  if (!estudiante || !tarjeta) return;
  tarjeta.title = `Ficha de ${estudiante.nombre}`; // propiedad title.
  tarjeta.setAttribute("aria-label", `Estudiante ${estudiante.nombre}`);
  document.getElementById("detallePropiedades").textContent =
    `textContent del título: ${tarjeta.querySelector("h3").textContent} · title: ${tarjeta.title}`;
  const enlace = document.getElementById("enlacePerfil");
  enlace.href = `#estudiante-${id}`; // href como propiedad.
  tarjeta.id = `estudiante-${id}`;
  const foto = document.getElementById("fotoPerfil");
  foto.src = `https://placehold.co/72x72/dbeafe/1e40af?text=${encodeURIComponent(estudiante.nombre.slice(0, 2).toUpperCase())}`;
  foto.alt = `Iniciales de ${estudiante.nombre}`;
  document.getElementById("datoDataset").textContent = `data-id: ${tarjeta.dataset.id}`;
}

// 8. style en línea y getComputedStyle().
function consultarEstilo(id) {
  const tarjeta = obtenerTarjeta(id);
  if (!tarjeta) return "Selecciona un estudiante.";
  tarjeta.style.borderRadius = "18px";
  tarjeta.style.padding = "20px";
  const calculado = getComputedStyle(tarjeta);
  return `border-radius calculado: ${calculado.borderRadius}\nbackground calculado: ${calculado.backgroundColor}\nfont-size calculado: ${calculado.fontSize}`;
}

// 9. Inserción adyacente.
function insertarAviso(id, posicion = "after") {
  const tarjeta = obtenerTarjeta(id);
  if (!tarjeta) return;
  const aviso = document.createElement("p");
  aviso.className = "inserted-note";
  aviso.textContent = `Aviso insertado con ${posicion}()`;
  if (posicion === "before") tarjeta.before(aviso);
  else tarjeta.after(aviso);
}

function insertarAvisoAdyacente(id) {
  const tarjeta = obtenerTarjeta(id);
  if (!tarjeta) return;
  tarjeta.insertAdjacentHTML("beforeend", '<small class="inserted-note"> · insertAdjacentHTML()</small>');
}

// 5. Comparar creación segura de nodos e innerHTML con contenido fijo de demostración.
function compararCreacion(tipo) {
  const zona = document.getElementById("zonaComparacion");
  if (tipo === "dom") {
    const mensaje = document.createElement("p");
    mensaje.textContent = "Este párrafo se creó con createElement() y textContent.";
    zona.append(mensaje);
  } else {
    zona.insertAdjacentHTML("beforeend", "<p>Este párrafo se insertó con innerHTML / insertAdjacentHTML y una plantilla fija.</p>");
  }
}
