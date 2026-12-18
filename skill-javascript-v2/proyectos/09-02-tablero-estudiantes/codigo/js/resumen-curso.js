// <resumen-curso>Título opcional</resumen-curso>
//
// Escucha en document el evento lista-cambiada y muestra total, aprobados y promedio.
// Atributo que pone él mismo: alerta (promedio por debajo de NOTA_MINIMA)

class ResumenCurso extends HTMLElement {
  constructor() {
    super();
    const plantilla = document.getElementById('tpl-resumen');
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.append(plantilla.content.cloneNode(true));

    // Guardamos la función en una propiedad para poder quitarla después
    this.alCambiarLista = (e) => this.actualizar(e.detail.estudiantes);
  }

  connectedCallback() {
    document.addEventListener('lista-cambiada', this.alCambiarLista);
    console.log('Resumen: escuchando');
  }

  disconnectedCallback() {
    document.removeEventListener('lista-cambiada', this.alCambiarLista);
    console.log('Resumen: ya no escucha');
  }

  actualizar(estudiantes) {
    let suma = 0;
    let aprobados = 0;
    for (const estudiante of estudiantes) {
      suma += estudiante.nota;
      if (estudiante.nota >= NOTA_MINIMA) {
        aprobados++;
      }
    }
    const promedio = estudiantes.length === 0 ? 0 : suma / estudiantes.length;

    this.shadowRoot.querySelector('.total').textContent = estudiantes.length;
    this.shadowRoot.querySelector('.aprobados').textContent = aprobados;
    this.shadowRoot.querySelector('.promedio').textContent = promedio.toFixed(2);
    this.toggleAttribute('alerta', promedio < NOTA_MINIMA);
    console.log('Resumen: ' + estudiantes.length + ' estudiantes, ' + aprobados + ' aprobados, promedio ' + promedio.toFixed(2));
  }
}

customElements.define('resumen-curso', ResumenCurso);
