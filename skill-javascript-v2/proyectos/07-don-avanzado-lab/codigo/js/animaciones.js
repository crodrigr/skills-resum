let frameActual = null;
let inicioAnimacion = null;
let animacionElemento = null;

// 13 y 14. Transición CSS por clase y Web Animations API con control.
function animarTarjeta(id) {
  const tarjeta = obtenerTarjeta(id);
  if (!tarjeta) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    mostrarMensajeLaboratorio("La animación se omitió porque el sistema solicita movimiento reducido.");
    return;
  }
  const animacion = tarjeta.animate(
    [
      { transform: "translateY(0) scale(1)", boxShadow: "0 0 0 rgba(37,99,235,0)" },
      { transform: "translateY(-8px) scale(1.02)", boxShadow: "0 12px 24px rgba(37,99,235,.2)" },
      { transform: "translateY(0) scale(1)", boxShadow: "0 0 0 rgba(37,99,235,0)" }
    ],
    { duration: 650, iterations: 1, easing: "ease-in-out" }
  );
  animacion.onfinish = () => mostrarMensajeLaboratorio("Animación terminada (element.animate()).");
  mostrarMensajeLaboratorio("Animación iniciada. La API devuelve un objeto Animation que permite controlarla.");
  // Para experimentar con pause/cancel: la referencia queda disponible en window.
  window.ultimaAnimacionDOM = animacion;
}

// 15. requestAnimationFrame() para animar una barra de progreso.
function iniciarProgreso() {
  detenerProgreso();
  const barra = document.getElementById("barraProgreso");
  barra.style.width = "0%";
  inicioAnimacion = null;
  const duracion = 2200;

  function actualizar(tiempo) {
    if (inicioAnimacion === null) inicioAnimacion = tiempo;
    const progreso = Math.min((tiempo - inicioAnimacion) / duracion, 1);
    barra.style.width = `${progreso * 100}%`;
    if (progreso < 1) {
      frameActual = requestAnimationFrame(actualizar);
    } else {
      frameActual = null;
      mostrarMensajeLaboratorio("Progreso completado.");
    }
  }
  frameActual = requestAnimationFrame(actualizar);
}

function detenerProgreso() {
  if (frameActual !== null) cancelAnimationFrame(frameActual); // cancela el frame pendiente.
  frameActual = null;
  inicioAnimacion = null;
}

function ejecutarKeyframes() {
  const caja = document.getElementById("cajaKeyframes");
  caja.classList.remove("play");
  // Fuerza el cálculo de estilo para reiniciar la animación CSS en cada clic.
  void caja.offsetWidth;
  caja.classList.add("play");
}

function alternarResaltado(id) {
  const tarjeta = obtenerTarjeta(id);
  if (tarjeta) tarjeta.classList.toggle("highlighted"); // 13. transición por clase.
}
