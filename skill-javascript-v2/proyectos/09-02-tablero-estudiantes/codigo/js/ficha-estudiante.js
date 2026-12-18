// <ficha-estudiante nombre="Ana" nota="4.5">
//   <span slot="curso">Programación</span>   ← va al slot "curso"
//   Comentario libre                         ← va al slot por defecto
// </ficha-estudiante>
//
// Atributos: nombre, nota · Propiedades: nombre, nota
// Atributo que pone ella misma: aprobado · Evento: nota-cambiada

const NOTA_MINIMA = 3;

class FichaEstudiante extends HTMLElement {
  // Los atributos que el navegador vigila por nosotros
  static get observedAttributes() {
    return ['nombre', 'nota'];
  }

  constructor() {
    super(); // Siempre primero: construye el HTMLElement

    // La sombra con una copia de la plantilla
    const plantilla = document.getElementById('tpl-ficha');
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.append(plantilla.content.cloneNode(true));

    // Los botones viven en la sombra: se buscan en this.shadowRoot
    this.shadowRoot.querySelector('.subir').addEventListener('click', () => this.cambiarNota(0.5));
    this.shadowRoot.querySelector('.bajar').addEventListener('click', () => this.cambiarNota(-0.5));
  }

  connectedCallback() {
    console.log('Ficha conectada: ' + this.nombre);
  }

  // ─── Propiedades que reflejan los atributos ───

  get nombre() {
    return this.getAttribute('nombre');
  }

  set nombre(valor) {
    this.setAttribute('nombre', valor);
  }

  get nota() {
    return Number(this.getAttribute('nota')); // El atributo es texto: lo pasamos a número
  }

  set nota(valor) {
    this.setAttribute('nota', valor);
  }

  // ─── Se ejecuta cada vez que cambia un atributo vigilado ───

  attributeChangedCallback(atributo, anterior, nuevo) {
    if (atributo === 'nombre') {
      this.shadowRoot.querySelector('.nombre').textContent = nuevo;
    }
    if (atributo === 'nota') {
      const aprobado = this.nota >= NOTA_MINIMA;
      this.shadowRoot.querySelector('.nota').textContent = this.nota.toFixed(1);
      this.shadowRoot.querySelector('.estado').textContent = aprobado ? '✅ Aprobado' : '❌ Reprobado';
      this.toggleAttribute('aprobado', aprobado); // :host([aprobado]) cambia el borde
    }
  }

  // ─── Botones: cambian la nota y avisan afuera con un evento ───

  cambiarNota(cambio) {
    let nueva = this.nota + cambio;
    if (nueva > 5) {
      nueva = 5;
    }
    if (nueva < 0) {
      nueva = 0;
    }
    if (nueva === this.nota) {
      return; // Ya estaba en el límite: no hay cambio que avisar
    }

    this.nota = nueva; // Cambia el atributo → attributeChangedCallback actualiza la vista

    this.dispatchEvent(new CustomEvent('nota-cambiada', {
      detail: { nombre: this.nombre, nota: this.nota, aprobado: this.hasAttribute('aprobado') },
      bubbles: true, // Sube por los antepasados
      composed: true // Cruza el borde de la sombra
    }));
  }
}

customElements.define('ficha-estudiante', FichaEstudiante);
