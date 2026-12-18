// <lista-estudiantes></lista-estudiantes>
//
// Propiedad: estudiantes (arreglo de { nombre, nota, curso, comentario })
// Evento: lista-cambiada (detail: { estudiantes })

class ListaEstudiantes extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.datos = [];

    // Las fichas están en MI sombra: escucho sus avisos acá
    this.shadowRoot.addEventListener('nota-cambiada', (e) => {
      const indice = Number(e.target.dataset.indice);
      this.datos[indice].nota = e.detail.nota; // Guardo la nota nueva
      this.avisarCambio();
    });
  }

  get estudiantes() {
    return [...this.datos]; // Una copia: desde afuera no se cambia el original
  }

  set estudiantes(valor) {
    this.datos = [];
    for (const estudiante of valor) {
      this.datos.push({ ...estudiante });
    }
    this.dibujar();
    this.avisarCambio();
  }

  dibujar() {
    const estilo = document.createElement('style');
    estilo.textContent = ':host { display: grid; gap: 0.8rem; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); }';
    const nodos = [estilo];

    for (let i = 0; i < this.datos.length; i++) {
      const estudiante = this.datos[i];
      const ficha = document.createElement('ficha-estudiante');
      ficha.setAttribute('nombre', estudiante.nombre);
      ficha.setAttribute('nota', estudiante.nota);
      ficha.dataset.indice = i; // Para saber qué dato cambió

      if (estudiante.curso) {
        const curso = document.createElement('span');
        curso.setAttribute('slot', 'curso');
        curso.textContent = estudiante.curso;
        ficha.append(curso);
      }
      if (estudiante.comentario) {
        ficha.append(estudiante.comentario); // Texto suelto → slot por defecto
      }
      nodos.push(ficha);
    }

    this.shadowRoot.replaceChildren(...nodos); // Borra lo anterior y pone lo nuevo
    console.log('Lista: ' + this.datos.length + ' fichas');
  }

  avisarCambio() {
    this.dispatchEvent(new CustomEvent('lista-cambiada', {
      detail: { estudiantes: this.estudiantes },
      bubbles: true
    }));
  }
}

customElements.define('lista-estudiantes', ListaEstudiantes);
