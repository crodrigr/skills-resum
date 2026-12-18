// 1. Clases y herencia
class Persona {
    constructor(nombre) { this.nombre = nombre; }
    saludar() { return `Hola, soy ${this.nombre}`; }
}
class Estudiante extends Persona {
    constructor(nombre, curso) { super(nombre); this.curso = curso; }
    estudiar() { return `Estudiando ${this.curso}`; }
}
const persona = new Persona('Carlos');
const estudiante = new Estudiante('Ana', 'JavaScript');
console.log(persona.saludar(), estudiante.saludar(), estudiante.estudiar());
// 2. Custom Elements
class MiSaludo extends HTMLElement {
    connectedCallback() { this.innerHTML = '<h3>Hola desde Web Components</h3>'; }
}
customElements.define('mi-saludo', MiSaludo);
// 3. Ciclo de vida
class MiCiclo extends HTMLElement {
    constructor() { super(); console.log('Componente creado'); }
    connectedCallback() { console.log('Componente conectado'); this.textContent = 'Estoy en el DOM'; }
    disconnectedCallback() { console.log('Componente desconectado'); }
    adoptedCallback() { console.log('Componente movido a otro documento'); }
}
customElements.define('mi-ciclo', MiCiclo);
const contenedor = document.querySelector('#contenedor');
document.querySelector('#btnCrear').addEventListener('click', () => contenedor.appendChild(document.createElement('mi-ciclo')));
document.querySelector('#btnEliminar').addEventListener('click', () => contenedor.replaceChildren());
// 4. Atributos observados
class MiUsuario extends HTMLElement {
    static get observedAttributes() { return ['nombre']; }
    connectedCallback() { this.render(); }
    attributeChangedCallback(nombre, anterior, nuevo) { console.log(nombre, anterior, nuevo); this.render(); }
    render() { this.textContent = `Usuario: ${this.getAttribute('nombre')}`; }
}
customElements.define('mi-usuario', MiUsuario);
document.querySelector('#btnCambiarNombre').addEventListener('click', () => document.querySelector('#usuario').setAttribute('nombre','Ana'));
// 5. Get y set
class MiProducto extends HTMLElement {
    static get observedAttributes() { return ['precio']; }
    get precio() { return Number(this.getAttribute('precio')); }
    set precio(valor) { this.setAttribute('precio', valor); }
    connectedCallback() { this.render(); }
    attributeChangedCallback() { this.render(); }
    render() { this.textContent = `Precio: $${this.precio}`; }
}
customElements.define('mi-producto', MiProducto);
const producto = document.querySelector('#producto');
document.querySelector('#btnPrecio').addEventListener('click', () => producto.precio += 500);
// 6. Shadow DOM
class MiTarjeta extends HTMLElement {
    constructor() { super(); this.attachShadow({mode:'open'}); }
    connectedCallback() { this.shadowRoot.innerHTML = `<style>button{background:green;color:white;padding:15px;border:none}</style><h3>Mi tarjeta</h3><button>Botón interno</button>`; }
}
customElements.define('mi-tarjeta', MiTarjeta);
// 7. Selectores
class MiContador extends HTMLElement {
    constructor() {
        super(); this.attachShadow({mode:'open'}); this.contador = 0;
        this.shadowRoot.innerHTML = `<style>:host{display:block;padding:15px;border:1px solid #ccc}#valor{color:blue;font-size:25px}</style><p id="valor">0</p><button id="incrementar">Incrementar</button>`;
        this.shadowRoot.querySelector('#incrementar').addEventListener('click', () => {
            this.contador++;
            this.shadowRoot.querySelector('#valor').textContent = this.contador;
        });
    }
}
customElements.define('mi-contador', MiContador);
// 8. Open y closed
class SombraAbierta extends HTMLElement {
    constructor() { super(); this.attachShadow({mode:'open'}).innerHTML = '<p>Sombra abierta</p>'; }
}
class SombraCerrada extends HTMLElement {
    constructor() { super(); this.attachShadow({mode:'closed'}).innerHTML = '<p>Sombra cerrada</p>'; }
}
customElements.define('sombra-abierta', SombraAbierta);
customElements.define('sombra-cerrada', SombraCerrada);
// 9. Eventos en la sombra
class MiBoton extends HTMLElement {
    constructor() {
        super(); this.attachShadow({mode:'open'});
        this.shadowRoot.innerHTML = '<button>Presionar</button>';
        this.shadowRoot.querySelector('button').addEventListener('click', event => console.log('Interno:', event.target));
    }
}
customElements.define('mi-boton', MiBoton);
document.querySelector('mi-boton').addEventListener('click', event => { console.log('Externo:', event.target); console.log(event.composedPath()); });
// 10. Eventos propios
class SelectorProducto extends HTMLElement {
    constructor() {
        super(); this.attachShadow({mode:'open'});
        this.shadowRoot.innerHTML = '<button>Seleccionar portátil</button>';
        const boton = this.shadowRoot.querySelector('button');
        boton.addEventListener('click', () => boton.dispatchEvent(new CustomEvent('productoSeleccionado', {
            detail:{id:1,nombre:'Portátil',precio:2500000}, bubbles:true, composed:true
        })));
    }
}
customElements.define('selector-producto', SelectorProducto);
document.addEventListener('productoSeleccionado', event => {
    const producto = event.detail;
    document.querySelector('#resultadoProducto').textContent = `Seleccionado: ${producto.nombre} - $${producto.precio}`;
});
// 11. Templates
class TarjetaTemplate extends HTMLElement {
    constructor() {
        super(); this.attachShadow({mode:'open'});
        this.shadowRoot.appendChild(document.querySelector('#templateTarjeta').content.cloneNode(true));
    }
}
customElements.define('tarjeta-template', TarjetaTemplate);
// 12. Slots
class TarjetaSlot extends HTMLElement {
    constructor() {
        super(); this.attachShadow({mode:'open'});
        this.shadowRoot.innerHTML = `<style>article{border:1px solid #ccc;padding:15px;margin:10px;border-radius:8px}::slotted(h3){color:blue}</style><article><header><slot name="titulo">Sin título</slot></header><main><slot>Sin contenido</slot></main><footer><slot name="acciones">Sin acciones</slot></footer></article>`;
    }
}
customElements.define('tarjeta-slot', TarjetaSlot);
// 13. Renderizar datos
class ListaProductos extends HTMLElement {
    constructor() {
        super(); this.attachShadow({mode:'open'}); this._productos = [];
        this.shadowRoot.innerHTML = `<style>article{background:#eff6ff;padding:15px;margin:10px;border-radius:8px}</style><div id="lista"></div>`;
    }
    get productos() { return this._productos; }
    set productos(datos) { this._productos = datos; this.render(); }
    connectedCallback() { this.render(); }
    render() {
        const lista = this.shadowRoot.querySelector('#lista');
        lista.replaceChildren();
        this._productos.forEach(producto => {
            const tarjeta = document.createElement('article');
            const titulo = document.createElement('h3'); titulo.textContent = producto.nombre;
            const precio = document.createElement('p'); precio.textContent = `Precio: $${producto.precio}`;
            tarjeta.append(titulo, precio); lista.appendChild(tarjeta);
        });
    }
}
customElements.define('lista-productos', ListaProductos);
const catalogo = document.querySelector('#catalogo');
catalogo.productos = [{id:1,nombre:'Portátil',precio:2500000},{id:2,nombre:'Teclado',precio:150000},{id:3,nombre:'Monitor',precio:800000}];
document.querySelector('#btnAgregarProducto').addEventListener('click', () => {
    catalogo.productos = [...catalogo.productos,{id:Date.now(),nombre:'Mouse',precio:50000}];
});
