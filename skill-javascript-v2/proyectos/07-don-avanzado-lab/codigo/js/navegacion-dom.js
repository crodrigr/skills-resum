// 10 y 11. Navegar por el árbol y usar closest().
function inspeccionarNavegacion(id) {
  const tarjeta = obtenerTarjeta(id);
  if (!tarjeta) return "Selecciona un estudiante.";
  const padre = tarjeta.parentElement;
  const primerHijo = tarjeta.firstElementChild;
  const siguiente = tarjeta.nextElementSibling;
  const anterior = tarjeta.previousElementSibling;
  return [
    `Padre: ${padre.tagName.toLowerCase()}#${padre.id}`,
    `Hijos directos: ${tarjeta.children.length}`,
    `Primer hijo: ${primerHijo ? primerHijo.tagName.toLowerCase() : "ninguno"}`,
    `Hermano siguiente: ${siguiente ? siguiente.querySelector("h3")?.textContent : "ninguno"}`,
    `Hermano anterior: ${anterior ? anterior.querySelector("h3")?.textContent : "ninguno"}`,
    `closest('.student-card'): ${tarjeta.closest(".student-card") !== null}`
  ].join("\n");
}

// 12. Recorrer una colección estática y eliminar sin saltarse elementos.
// querySelectorAll() devuelve NodeList estática; [...nodos] hace explícita la copia.
function eliminarReprobados() {
  const nodos = [...document.querySelectorAll(".student-card.reprobado")];
  const ids = nodos.map(nodo => Number(nodo.dataset.id));
  nodos.forEach(nodo => nodo.remove());
  estudiantes = estudiantes.filter(estudiante => !ids.includes(estudiante.id));
  mostrarEstudiantes();
  return ids.length;
}

// Delegación de eventos: un solo listener en el contenedor para botones actuales y futuros.
function configurarDelegacion() {
  document.getElementById("listaEstudiantes").addEventListener("click", event => {
    const boton = event.target.closest("button[data-action]");
    if (!boton) return;
    const tarjeta = boton.closest(".student-card"); // 11. closest()
    if (!tarjeta) return;
    const id = Number(tarjeta.dataset.id);
    const accion = boton.dataset.action;
    if (accion === "editar") editarEstudiante(id);
    if (accion === "duplicar") clonarTarjeta(id);
    if (accion === "eliminar") eliminarEstudiante(id, true);
  });
}
