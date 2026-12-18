// ───── 1. Eventos básicos ─────
const btnSaludar = document.querySelector("#btnSaludar");
const resultado = document.querySelector("#resultado");

btnSaludar.addEventListener("click", function () {
    resultado.textContent = "Hola estudiante";
});

// ───── 2. Parámetros, this y event ─────
function saludar(nombre) {
    alert(`Hola ${nombre}`);
}

// Pasar parámetros
document.querySelector("#btnParametro")
    .addEventListener("click", () => {
        saludar("Carlos");
    });

// Utilizar this
document.querySelector("#btnThis")
    .addEventListener("click", function () {
        this.style.backgroundColor = "green";
    });

// Utilizar event
document.querySelector("#btnEvent")
    .addEventListener("click", event => {
        console.log(event);
        console.log(event.type);
        console.log(event.target);
    });

// ───── 3. Registro de eventos ─────
const btnRegistro = document.querySelector("#btnRegistro");

// Reemplaza el manejador anterior
btnRegistro.onclick = () => console.log("Primero");
btnRegistro.onclick = () => console.log("Segundo");

// Registra múltiples manejadores
btnRegistro.addEventListener("click", () => {
    console.log("Listener 1");
});

btnRegistro.addEventListener("click", () => {
    console.log("Listener 2");
});

// ───── 4. Control de eventos ─────
// Ejecutar una sola vez
document.querySelector("#btnOnce")
    .addEventListener("click", () => {
        alert("Ejecutado una vez");
    }, { once: true });

const btnAccion = document.querySelector("#btnAccion");

function ejecutar() {
    alert("Acción ejecutada");
}

// Activar listener
document.querySelector("#btnActivar")
    .addEventListener("click", () => {
        btnAccion.addEventListener("click", ejecutar);
    });

// Eliminar listener
document.querySelector("#btnDesactivar")
    .addEventListener("click", () => {
        btnAccion.removeEventListener("click", ejecutar);
    });

// ───── 5. Eventos del ratón ─────
const zona = document.querySelector("#zona");
const resultadoRaton = document.querySelector("#resultadoRaton");

zona.addEventListener("click", event => {
    console.log(event.target);
    console.log(event.currentTarget);
    resultadoRaton.textContent = "Click";
});

zona.addEventListener("dblclick", () => {
    resultadoRaton.textContent = "Doble click";
});

zona.addEventListener("mouseenter", () => {
    zona.style.backgroundColor = "orange";
});

zona.addEventListener("mouseleave", () => {
    zona.style.backgroundColor = "lightblue";
});

zona.addEventListener("mousemove", event => {
    resultadoRaton.textContent =
        `X: ${event.clientX} - Y: ${event.clientY}`;
});

// ───── 6. Eventos del teclado ─────
const campoTexto = document.querySelector("#campoTexto");
const resultadoTeclado = document.querySelector("#resultadoTeclado");

campoTexto.addEventListener("keydown", event => {
    console.log("Presionada:", event.key);
});

campoTexto.addEventListener("keyup", event => {
    console.log("Liberada:", event.key);
});

campoTexto.addEventListener("input", event => {
    resultadoTeclado.textContent = event.target.value;
});

// ───── 7. Eventos de formulario ─────
const formulario = document.querySelector("#formulario");
const actividad = document.querySelector("#actividad");
const lista = document.querySelector("#lista");

formulario.addEventListener("submit", event => {

    event.preventDefault();

    const nombre = actividad.value.trim();

    if (!nombre) return;

    const li = document.createElement("li");

    li.textContent = nombre;

    lista.appendChild(li);

    formulario.reset();
});

actividad.addEventListener("focus", () => {
    actividad.style.backgroundColor = "lightblue";
});

actividad.addEventListener("blur", () => {
    actividad.style.backgroundColor = "white";
});

actividad.addEventListener("change", event => {
    console.log(event.target.value);
});

// ───── 8. Eventos del navegador ─────
function mostrarConexion() {
    document.querySelector("#estadoConexion").textContent =
        navigator.onLine ? "Conectado" : "Desconectado";
}

function mostrarTamano() {
    document.querySelector("#tamanoVentana").textContent =
        `${window.innerWidth} x ${window.innerHeight}`;
}

window.addEventListener("online", mostrarConexion);
window.addEventListener("offline", mostrarConexion);
window.addEventListener("resize", mostrarTamano);

window.addEventListener("load", () => {
    console.log("Página cargada");
});

document.addEventListener("DOMContentLoaded", () => {
    console.log("DOM disponible");
});

mostrarConexion();
mostrarTamano();

// ───── 9. Eventos personalizados ─────
// Escuchar el evento
document.addEventListener("actividadCreada", event => {
    alert(event.detail.nombre);
});

// Crear y emitir el evento
document.querySelector("#btnCustom")
    .addEventListener("click", () => {

        const evento = new CustomEvent("actividadCreada", {
            detail: {
                nombre: "Estudiar JavaScript"
            }
        });

        document.dispatchEvent(evento);
    });

// ───── 10. Emisor propio ─────
const emisor = new EventTarget();

// Escuchar y validar
emisor.addEventListener("antesDeCrear", event => {

    if (!event.detail.nombre ||
        event.detail.nombre === "prohibida") {

        event.preventDefault();
    }
});

// Emitir el evento
document.querySelector("#btnEmisor")
    .addEventListener("click", () => {

        const nombre = document.querySelector("#nombreEmisor")
            .value.trim();

        const evento = new CustomEvent("antesDeCrear", {
            detail: { nombre },
            cancelable: true
        });

        const permitido = emisor.dispatchEvent(evento);

        document.querySelector("#resultadoEmisor").textContent =
            permitido ? "Nombre aceptado" : "Operación cancelada";
    });

// ───── 11. Propagación ─────
const padre = document.querySelector("#padre");
const hijo = document.querySelector("#hijo");

// Captura
padre.addEventListener("click", () => {
    console.log("1. Captura");
}, { capture: true });

// Objetivo
hijo.addEventListener("click", event => {

    console.log("2. Hijo");

    if (document.querySelector("#detener").checked) {
        event.stopPropagation();
    }
});

// Burbujeo
padre.addEventListener("click", () => {
    console.log("3. Burbujeo");
});

// ───── 12. Delegación de eventos ─────
const listaDelegada = document.querySelector("#listaDelegada");

// Un único listener
listaDelegada.addEventListener("click", event => {

    const li = event.target.closest("li");

    if (li) {
        li.classList.toggle("seleccionado");
    }
});

// Agregar elementos dinámicamente
document.querySelector("#btnAgregar")
    .addEventListener("click", () => {

        const campo = document.querySelector("#nuevaActividad");

        if (!campo.value.trim()) return;

        const li = document.createElement("li");

        li.textContent = campo.value.trim();

        listaDelegada.appendChild(li);

        campo.value = "";
    });
