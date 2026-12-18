function mostrarMensaje(texto) {
  document.getElementById("mensaje").textContent = texto;
}
function mostrarMensajeLaboratorio(texto) {
  document.getElementById("mensajeLaboratorio").textContent = texto;
}

function actualizarEstadisticas() {
  const total = estudiantes.length;
  const suma = estudiantes.reduce((acumulado, estudiante) => acumulado + estudiante.nota, 0);
  const aprobados = estudiantes.filter(estudiante => estudiante.nota >= 3).length;
  document.getElementById("total").textContent = total;
  document.getElementById("promedio").textContent = total ? (suma / total).toFixed(2) : "0.00";
  document.getElementById("aprobados").textContent = aprobados;
}

function actualizarSelector() {
  const selector = document.getElementById("selectorEstudiante");
  const valorAnterior = selector.value;
  selector.replaceChildren(new Option("Selecciona un estudiante", ""));
  estudiantes.forEach(estudiante => {
    selector.add(new Option(estudiante.nombre, String(estudiante.id)));
  });
  if (estudiantes.some(estudiante => String(estudiante.id) === valorAnterior)) {
    selector.value = valorAnterior;
  }
}

function idSeleccionado() {
  return document.getElementById("selectorEstudiante").value;
}

function seleccionarTarjeta(id) {
  document.querySelectorAll(".student-card").forEach(tarjeta => tarjeta.classList.remove("selected"));
  const tarjeta = obtenerTarjeta(id);
  if (tarjeta) tarjeta.classList.add("selected");
}

function inicializarEventos() {
  document.getElementById("formEstudiante").addEventListener("submit", agregarEstudiante);
  configurarDelegacion();

  document.getElementById("selectorEstudiante").addEventListener("change", event => {
    seleccionarTarjeta(event.target.value);
    inspeccionarPropiedades(event.target.value);
  });

  document.getElementById("btnClonarPrimero").addEventListener("click", () => {
    if (estudiantes.length) clonarTarjeta(estudiantes[0].id);
    else mostrarMensaje("No hay estudiantes para clonar.");
  });
  document.getElementById("btnLimpiar").addEventListener("click", () => {
    if (!estudiantes.length) return;
    if (confirm("¿Eliminar todos los estudiantes?")) {
      estudiantes = [];
      mostrarEstudiantes();
      mostrarMensaje("Se eliminaron todos los estudiantes.");
    }
  });

  document.getElementById("btnSubir").addEventListener("click", () => {
    if (idSeleccionado()) moverEstudiante(idSeleccionado(), -1);
  });
  document.getElementById("btnBajar").addEventListener("click", () => {
    if (idSeleccionado()) moverEstudiante(idSeleccionado(), 1);
  });
  document.getElementById("btnResaltar").addEventListener("click", () => {
    if (idSeleccionado()) alternarResaltado(idSeleccionado());
  });
  document.getElementById("btnAnimar").addEventListener("click", () => {
    if (idSeleccionado()) animarTarjeta(idSeleccionado());
  });

  document.getElementById("btnBefore").addEventListener("click", () => {
    if (idSeleccionado()) insertarAviso(idSeleccionado(), "before");
  });
  document.getElementById("btnAfter").addEventListener("click", () => {
    if (idSeleccionado()) insertarAviso(idSeleccionado(), "after");
  });
  document.getElementById("btnAdjacent").addEventListener("click", () => {
    if (idSeleccionado()) insertarAvisoAdyacente(idSeleccionado());
  });
  document.getElementById("btnNavegar").addEventListener("click", () => {
    document.getElementById("salidaNavegacion").textContent = inspeccionarNavegacion(idSeleccionado());
  });
  document.getElementById("btnEliminarReprobados").addEventListener("click", () => {
    const cantidad = eliminarReprobados();
    mostrarMensajeLaboratorio(`Se eliminaron ${cantidad} tarjeta(s) con nota inferior a 3.`);
  });
  document.getElementById("btnConsultarEstilo").addEventListener("click", () => {
    document.getElementById("salidaEstilo").textContent = consultarEstilo(idSeleccionado());
  });
  document.getElementById("btnIniciarProgreso").addEventListener("click", iniciarProgreso);
  document.getElementById("btnDetenerProgreso").addEventListener("click", () => {
    detenerProgreso();
    mostrarMensajeLaboratorio("Animación de progreso detenida.");
  });
  document.getElementById("btnKeyframes").addEventListener("click", ejecutarKeyframes);
  document.getElementById("btnCrearNodo").addEventListener("click", () => compararCreacion("dom"));
  document.getElementById("btnCrearHTML").addEventListener("click", () => compararCreacion("html"));
}

document.addEventListener("DOMContentLoaded", () => {
  inicializarEventos();
  mostrarEstudiantes();
});
