// Los ejemplos del resumen del módulo 09. Cada uno tiene:
//   html     → el HTML de la mini-página (laboratorio) sobre la que trabaja el código
//   css      → (opcional) el CSS de esa mini-página
//   ejecutar → el código que se MUESTRA y se EJECUTA: corre como un <script> real al final del <body>
//              de la mini-página, así que `document`, `customElements` y las clases son los de esa
//              mini-página. Es el mismo código que escribirías en tu proyecto.
//   console  → dentro del código, console.log/warn/error escriben en el panel negro y en la consola del navegador
//
// Cada ▶ Ejecutar y cada ↺ Reiniciar crean un laboratorio NUEVO: un nombre de etiqueta
// solo se puede registrar una vez por página (customElements.define), por eso hace falta.

const EJEMPLOS = [
  // ───────────────────────── 1 · Clases y Custom Elements ─────────────────────────
  {
    id: 'clases',
    modulo: '02–04',
    titulo: 'Repaso mínimo de clases: constructor, get, set, static y extends',
    resumen: 'Un Custom Element <b>es una clase</b>, así que antes hay que dominar lo básico: <code>constructor</code> (se ejecuta al crear el objeto), <code>get</code> (se lee como propiedad), <code>set</code> (una asignación ejecuta código), <code>static</code> (pertenece a la <b>clase</b>, no a los objetos) y <code>extends</code> con <code>super</code> (heredar de otra clase).',
    analogia: '🏭 Una clase es el <b>molde</b> de una fábrica; cada objeto es una pieza hecha con ese molde. <code>extends</code> es un molde nuevo basado en otro.',
    observar: ['Las líneas muestran cada característica por separado.', '<code>extends HTMLElement</code> (próximo ejemplo) usa exactamente esta misma herencia.'],
    html: `
<p>Este ejemplo no usa HTML: son clases de JavaScript.</p>`,
    ejecutar() {
      class Producto {
        constructor(nombre, precio) {
          this.nombre = nombre;
          this.precio = precio;
        }

        get conIva() {                      // se lee como propiedad: cafe.conIva
          return Math.round(this.precio * 1.19 * 100) / 100;
        }

        set descuento(porcentaje) {         // una asignación ejecuta código: cafe.descuento = 10
          this.precio = this.precio * (1 - porcentaje / 100);
        }

        static desde(texto) {               // pertenece a la CLASE: Producto.desde(...)
          const [nombre, precio] = texto.split(':');
          return new Producto(nombre, Number(precio));
        }

        describir() {
          return this.nombre + ' a $' + this.precio;
        }
      }

      class Bebida extends Producto {
        constructor(nombre, precio, tamano) {
          super(nombre, precio);            // primero el constructor del padre
          this.tamano = tamano;
        }

        describir() {
          return super.describir() + ' (' + this.tamano + ')';
        }
      }

      const cafe = new Producto('Café', 4.5);
      console.log('constructor → ' + cafe.describir());
      console.log('get conIva (sin paréntesis) → ' + cafe.conIva);

      cafe.descuento = 10;
      console.log('set descuento = 10 → precio: ' + cafe.precio);

      const te = Producto.desde('Té:3.2');
      console.log('static desde → ' + te.describir() + ' · ¿cafe.desde? ' + typeof cafe.desde);

      const jugo = new Bebida('Jugo', 2.5, 'grande');
      console.log('extends + super → ' + jugo.describir());
      console.log('¿jugo es un Producto? ' + (jugo instanceof Producto));
    },
  },
  {
    id: 'primer-custom-element',
    modulo: '05–07',
    titulo: 'Tu primer Custom Element: crear y registrar',
    resumen: 'Inventar una etiqueta propia tiene <b>2 pasos</b>: <b>① escribir una clase</b> que hereda de <code>HTMLElement</code> (qué hace la etiqueta) y <b>② registrarla</b> con <code>customElements.define("nombre-con-guion", Clase)</code> (decirle al navegador que esa etiqueta existe). <b>Antes</b> de registrarla, <code>&lt;saludo-cafe&gt;</code> es una etiqueta «vacía» que el navegador no entiende; <b>después</b>, cada etiqueta <code>&lt;saludo-cafe&gt;</code> se convierte en un objeto de tu clase y ejecuta tu código.',
    analogia: '📖 La clase es la <b>receta</b> y <code>define</code> es <b>anotarla en el recetario</b> con un nombre. Hasta que no la anotás, escribir «saludo-cafe» en el HTML no hace nada; después, cada vez que aparece ese nombre, el navegador cocina la receta.',
    observar: ['<b>Antes de ▶ Ejecutar</b>: el laboratorio muestra «(etiqueta sin registrar)»: el navegador no sabe qué hacer con <code>&lt;saludo-cafe&gt;</code>.', '<b>Después</b>: el texto cambia solo, porque ahora la etiqueta ejecuta tu clase (<code>connectedCallback</code>).', 'La tercera etiqueta no estaba en el HTML: se creó con <code>createElement</code> y también usa tu clase.', 'El nombre <b>necesita un guion</b>: sin él, <code>define</code> falla con un mensaje claro.'],
    html: `
<saludo-cafe nombre="Ana">(etiqueta sin registrar)</saludo-cafe>
<saludo-cafe nombre="Luis">(etiqueta sin registrar)</saludo-cafe>
<div id="zona"></div>`,
    css: `
saludo-cafe {
  display: block;
  margin-bottom: 6px;
  padding: 6px 10px;
  border: 2px dashed #94a3b8;
  border-radius: 8px;
}`,
    ejecutar() {
      // PASO 1 · La clase: describe qué hace la etiqueta
      class SaludoCafe extends HTMLElement {
        connectedCallback() {
          // "this" es la etiqueta <saludo-cafe> concreta
          this.textContent = '☕ ¡Hola, ' + this.getAttribute('nombre') + '!';
          this.style.borderStyle = 'solid';
          this.style.borderColor = '#16a34a';
        }
      }

      // PASO 2 · Registrarla: "cuando veas <saludo-cafe>, usá la clase SaludoCafe"
      customElements.define('saludo-cafe', SaludoCafe);
      console.log('1. Registrada: las dos etiquetas del HTML ya ejecutaron la clase');

      // PASO 3 · También se puede crear una por código
      const nueva = document.createElement('saludo-cafe');
      nueva.setAttribute('nombre', 'Marta');
      document.getElementById('zona').append(nueva);
      console.log('2. Creada con createElement: ¿es un SaludoCafe? ' + (nueva instanceof SaludoCafe));

      // PASO 4 · El nombre debe llevar guion
      try {
        customElements.define('saludo', class extends HTMLElement {});
      } catch (error) {
        console.error('3. Nombre sin guion → ' + error.message);
      }
    },
  },
  {
    id: 'ciclo-de-vida',
    modulo: '08–10',
    titulo: 'El ciclo de vida: constructor, connectedCallback y disconnectedCallback',
    resumen: 'El navegador llama a ciertos métodos <b>por su cuenta</b>: <code>constructor</code> cuando el elemento <b>nace</b>, <code>connectedCallback</code> cuando <b>entra en la página</b> y <code>disconnectedCallback</code> cuando <b>sale</b>. Un elemento puede entrar y salir varias veces. En el <b>constructor</b> no se deben leer atributos ni agregar hijos a mano: el elemento aún no está «armado» del todo.',
    analogia: '👶 Nacer (constructor), mudarse a una casa (connected), mudarse de ahí (disconnected). Se puede mudar muchas veces; nacer, una sola.',
    observar: ['La etiqueta del HTML ya estaba: pasa por <b>constructor y connected</b> en cuanto se registra la clase (<i>upgrade</i>).', 'El elemento creado con <code>createElement</code> tiene el <code>id</code> <b>vacío</b> en el constructor: se lo ponen después.'],
    html: `
<ficha-demo id="a"></ficha-demo>
<div id="zona"></div>`,
    ejecutar() {
      class FichaDemo extends HTMLElement {
        constructor() {
          super();
          console.log('1. constructor (id: "' + this.id + '")');
        }

        connectedCallback() {
          console.log('2. connectedCallback: entró a la página (id: "' + this.id + '")');
        }

        disconnectedCallback() {
          console.log('3. disconnectedCallback: salió de la página (id: "' + this.id + '")');
        }
      }

      console.log('— la etiqueta "a" ya estaba en el HTML antes del define —');
      customElements.define('ficha-demo', FichaDemo);

      console.log('— una nueva con createElement —');
      const b = document.createElement('ficha-demo');
      b.id = 'b';
      console.warn('Todavía no está en la página: aún no hubo connectedCallback');

      document.getElementById('zona').append(b);
      console.log('— la quito —');
      b.remove();
      console.log('— la vuelvo a poner —');
      document.getElementById('zona').append(b);
    },
  },
  {
    id: 'attribute-changed',
    modulo: '11',
    titulo: 'observedAttributes y attributeChangedCallback',
    resumen: 'Para que el componente <b>reaccione</b> cuando cambia un atributo, se declara cuáles <b>vigilar</b> con <code>static get observedAttributes()</code>; el navegador llama entonces a <code>attributeChangedCallback(nombre, anterior, nuevo)</code>, también al principio por cada atributo que ya venía escrito. Los atributos que <b>no</b> se listan, no avisan.',
    analogia: '🔔 Es poner una alarma solo en las puertas que te importan: si se abre otra, no suena.',
    observar: ['El primer aviso llega <b>al arrancar</b>, por el atributo que ya estaba en el HTML (<code>anterior</code> es <code>null</code>).', 'Cambiar <code>color</code> no avisa: no está vigilado.'],
    html: `
<contador-pedidos id="c" cantidad="2"></contador-pedidos>`,
    css: `
contador-pedidos {
  display: block;
  padding: 8px;
  border: 2px solid #94a3b8;
  border-radius: 8px;
}`,
    ejecutar() {
      class ContadorPedidos extends HTMLElement {
        static get observedAttributes() {
          return ['cantidad'];
        }

        attributeChangedCallback(nombre, anterior, nuevo) {
          console.log('attributeChangedCallback → ' + nombre + ': ' + anterior + ' → ' + nuevo);
          this.textContent = 'Pedidos: ' + (nuevo === null ? '0' : nuevo);
        }
      }

      customElements.define('contador-pedidos', ContadorPedidos);

      const contador = document.getElementById('c');
      contador.setAttribute('cantidad', '5');

      contador.setAttribute('color', 'rojo');
      console.warn('"color" no está en observedAttributes: no hubo aviso');

      contador.removeAttribute('cantidad');
    },
  },
  {
    id: 'atributos-propiedades',
    modulo: '12–13',
    titulo: 'Atributos y propiedades sincronizados con get y set',
    resumen: 'Un <b>atributo</b> vive en el HTML y es siempre <b>texto</b> (<code>precio="4.5"</code>); una <b>propiedad</b> vive en el objeto y puede ser de cualquier tipo (<code>tarjeta.precio</code> → número). Con <code>get</code>/<code>set</code> se las <b>sincroniza</b>: el <code>set</code> escribe el atributo y <code>attributeChangedCallback</code> actualiza la vista, así hay un <b>solo lugar</b> que la modifica. Los atributos <b>booleanos</b> se usan por presencia (<code>toggleAttribute</code>).',
    analogia: '🔌 El atributo es el enchufe de la pared (siempre del mismo tipo); la propiedad es el aparato que conectás (hace lo que quiera). El get/set es el adaptador entre los dos.',
    observar: ['<code>typeof</code> del atributo es <code>string</code> y de la propiedad <code>number</code>.', 'Asignar por propiedad <b>cambia el atributo</b> del HTML, y al revés.', 'La estrella y el borde dorado siguen al atributo <code>destacado</code>.'],
    html: `
<tarjeta-producto id="t" nombre="Café" precio="4.5" destacado></tarjeta-producto>`,
    css: `
tarjeta-producto {
  display: block;
  padding: 8px 12px;
  border: 2px solid #94a3b8;
  border-radius: 8px;
}

tarjeta-producto[destacado] {
  border-color: #f59e0b;
  background: #fffbeb;
}`,
    ejecutar() {
      class TarjetaProducto extends HTMLElement {
        static get observedAttributes() {
          return ['nombre', 'precio', 'destacado'];
        }

        get nombre() {
          return this.getAttribute('nombre');
        }

        set nombre(valor) {
          this.setAttribute('nombre', valor);
        }

        get precio() {
          return Number(this.getAttribute('precio'));
        }

        set precio(valor) {
          this.setAttribute('precio', valor);
        }

        get destacado() {
          return this.hasAttribute('destacado');
        }

        set destacado(valor) {
          this.toggleAttribute('destacado', Boolean(valor));
        }

        attributeChangedCallback() {
          this.textContent = (this.destacado ? '⭐ ' : '') + this.nombre + ' · $' + this.precio;
        }
      }

      customElements.define('tarjeta-producto', TarjetaProducto);
      const t = document.getElementById('t');

      console.log('Atributo → ' + typeof t.getAttribute('precio') + ' · Propiedad → ' + typeof t.precio);

      t.nombre = 'Té';
      t.precio = 3.2;
      console.log('Por propiedades → atributos: ' + t.getAttribute('nombre') + ', ' + t.getAttribute('precio'));

      t.setAttribute('nombre', 'Galleta');
      console.log('Por setAttribute → propiedad nombre: ' + t.nombre);

      t.destacado = false;
      console.warn('destacado = false → ¿tiene el atributo? ' + t.hasAttribute('destacado'));
    },
  },

  // ───────────────────────── 2 · Shadow DOM ─────────────────────────
  {
    id: 'shadow-aislamiento',
    modulo: '14–15',
    titulo: 'Shadow DOM: un árbol aparte con estilos aislados',
    resumen: '<code>this.attachShadow({ mode: "open" })</code> crea una <b>sombra</b>: un árbol de nodos privado pegado al elemento. Los <b>estilos quedan aislados en las dos direcciones</b>: el CSS de la página <b>no entra</b> en la sombra y el <code>&lt;style&gt;</code> de la sombra <b>no sale</b>.',
    analogia: '🏠 Es una casa con paredes: lo que pasa adentro (estilos, nodos) no se mezcla con la calle, y las reglas de la calle no cambian la decoración de adentro.',
    observar: ['La página pinta <b>todos</b> los párrafos de rojo… menos el de la sombra, que es verde.', 'El párrafo de la página es rojo aunque el de la sombra sea verde: tampoco sale.'],
    html: `
<p>Soy un párrafo de la página</p>
<mi-aviso></mi-aviso>`,
    css: `
p {
  color: rgb(220, 38, 38);
  font-weight: bold;
}`,
    ejecutar() {
      class MiAviso extends HTMLElement {
        constructor() {
          super();
          const sombra = this.attachShadow({ mode: 'open' });
          sombra.innerHTML = '<style>p { color: rgb(22, 163, 74); }</style><p>Soy un párrafo de la sombra</p>';
        }
      }

      customElements.define('mi-aviso', MiAviso);

      const fuera = document.querySelector('p');
      const dentro = document.querySelector('mi-aviso').shadowRoot.querySelector('p');
      console.log('Párrafo de la página → ' + getComputedStyle(fuera).color);
      console.log('Párrafo de la sombra → ' + getComputedStyle(dentro).color);
      console.warn('La regla "p { color: rojo }" de la página NO entró en la sombra');
    },
  },
  {
    id: 'host-variables',
    modulo: '16–19',
    titulo: 'Selectores, :host y variables CSS',
    resumen: 'Los selectores de la página <b>no atraviesan</b> la sombra (<code>document.querySelector("p")</code> no ve lo de adentro): se entra por <code>elemento.shadowRoot</code>. Dentro de la sombra, <code>:host</code> es <b>el propio componente</b> y <code>:host([atributo])</code> lo estiliza según un atributo. Las <b>variables CSS</b> (<code>var(--color-marca)</code>) <b>sí cruzan</b> la sombra: es la forma de personalizar un componente desde afuera.',
    analogia: '🪟 Los selectores son como mirar la casa desde la calle: no ves adentro. Pero una variable CSS es una nota que pasás por debajo de la puerta: el componente decide cómo usarla.',
    observar: ['<code>document.querySelector("p")</code> da <code>null</code>: el párrafo está en la sombra.', 'Al cambiar <code>--color-marca</code> <b>en la página</b>, cambia el borde <b>dentro</b> del componente.', 'La segunda ficha tiene fondo amarillo por <code>:host([destacado])</code>.'],
    html: `
<ficha-menu></ficha-menu>
<ficha-menu destacado></ficha-menu>`,
    css: `
:root {
  --color-marca: rgb(180, 83, 9);
}`,
    ejecutar() {
      class FichaMenu extends HTMLElement {
        constructor() {
          super();
          this.attachShadow({ mode: 'open' }).innerHTML = `
            <style>
              :host {
                display: block;
                margin-bottom: 6px;
                padding: 6px 10px;
                border: 3px solid var(--color-marca, rgb(30, 64, 175));
              }
              :host([destacado]) {
                background: #fef3c7;
              }
            </style>
            <p>Ficha del menú</p>`;
        }
      }

      customElements.define('ficha-menu', FichaMenu);

      console.log('document.querySelector("p") → ' + document.querySelector('p'));
      const ficha = document.querySelector('ficha-menu');
      console.log('ficha.shadowRoot.querySelector("p") → ' + ficha.shadowRoot.querySelector('p').textContent);

      console.log('Borde con --color-marca marrón → ' + getComputedStyle(ficha).borderTopColor);
      document.documentElement.style.setProperty('--color-marca', 'rgb(126, 34, 206)');
      console.log('Borde tras cambiar la variable en la página → ' + getComputedStyle(ficha).borderTopColor);
    },
  },
  {
    id: 'open-closed',
    modulo: '20–21',
    titulo: 'Modo open frente a closed y los límites de attachShadow',
    resumen: 'Con <code>mode: "open"</code>, el código de afuera puede entrar con <code>elemento.shadowRoot</code> (útil para depurar). Con <code>mode: "closed"</code>, <code>shadowRoot</code> vale <code>null</code> y solo el propio componente guarda la referencia. Un elemento admite <b>una sola</b> sombra: llamar a <code>attachShadow</code> dos veces es un error. Ojo: «closed» no es seguridad, solo un límite de uso.',
    analogia: '🔐 open es una puerta con cristal: se puede mirar. closed es una puerta opaca: solo el dueño tiene la llave… pero igual no es una caja fuerte.',
    observar: ['<code>shadowRoot</code> es un objeto en el abierto y <code>null</code> en el cerrado.', 'El cerrado igual funciona <b>por dentro</b>: su método <code>leer()</code> sí accede.'],
    html: `
<caja-abierta></caja-abierta>
<caja-cerrada></caja-cerrada>`,
    ejecutar() {
      class CajaAbierta extends HTMLElement {
        constructor() {
          super();
          this.attachShadow({ mode: 'open' }).innerHTML = '<p>Sombra abierta</p>';
        }
      }

      class CajaCerrada extends HTMLElement {
        constructor() {
          super();
          this.sombra = this.attachShadow({ mode: 'closed' });   // guardamos la referencia nosotros
          this.sombra.innerHTML = '<p>Sombra cerrada</p>';
        }

        leer() {
          return this.sombra.querySelector('p').textContent;
        }
      }

      customElements.define('caja-abierta', CajaAbierta);
      customElements.define('caja-cerrada', CajaCerrada);

      const abierta = document.querySelector('caja-abierta');
      const cerrada = document.querySelector('caja-cerrada');

      console.log('open → shadowRoot: ' + abierta.shadowRoot);
      console.warn('closed → shadowRoot: ' + cerrada.shadowRoot);
      console.log('closed, por dentro → leer(): "' + cerrada.leer() + '"');

      try {
        abierta.attachShadow({ mode: 'open' });
      } catch (error) {
        console.error('Segundo attachShadow → ' + error.message);
      }
    },
  },
  {
    id: 'retargeting',
    modulo: '22–23',
    titulo: 'Eventos en la sombra: retargeting y composedPath',
    resumen: 'Los eventos de usuario (como <code>click</code>) <b>salen</b> de la sombra y llegan a la página. Pero el navegador <b>oculta lo que hay adentro</b>: para quien escucha desde afuera, <code>evento.target</code> es <b>el componente</b> (<i>retargeting</i>), no el botón interno. <code>evento.composedPath()</code> devuelve el <b>camino completo</b>, y su primer elemento es quien disparó el evento de verdad.',
    analogia: '📮 Como una carta que sale de un edificio: desde la calle solo ves que vino «del edificio 5»; no sabés de qué oficina. composedPath es el registro interno.',
    observar: ['Adentro de la sombra, <code>target</code> es el botón (<code>interno</code>).', 'En <code>document</code>, <code>target</code> pasa a ser <code>&lt;caja-botones&gt;</code>.', '<code>composedPath()[0]</code> recupera el botón real.'],
    html: `
<caja-botones id="c"></caja-botones>`,
    ejecutar() {
      class CajaBotones extends HTMLElement {
        constructor() {
          super();
          const sombra = this.attachShadow({ mode: 'open' });
          sombra.innerHTML = '<button id="interno">Pulsar</button>';
          sombra.getElementById('interno').addEventListener('click', (evento) => {
            console.log('Dentro de la sombra → target: #' + evento.target.id);
          });
        }
      }

      customElements.define('caja-botones', CajaBotones);

      document.addEventListener('click', (evento) => {
        console.log('En document → target: <' + evento.target.nodeName.toLowerCase() + '> (retargeting)');
        console.log('composedPath()[0] → <' + evento.composedPath()[0].nodeName.toLowerCase() + ' id="' + evento.composedPath()[0].id + '">');
      });

      document.getElementById('c').shadowRoot.getElementById('interno').click();
    },
  },
  {
    id: 'eventos-propios',
    modulo: '24–25',
    titulo: 'Eventos propios que salen del componente: bubbles y composed',
    resumen: 'Un componente <b>avisa hacia afuera</b> con un <code>CustomEvent</code>. Si lo emite <b>el propio componente</b> (<code>this.dispatchEvent</code>), alcanza con <code>bubbles: true</code>. Si nace <b>dentro de la sombra</b>, además necesita <code>composed: true</code> para <b>cruzar el borde</b>; sin eso se queda adentro. Los datos van en <code>detail</code>.',
    analogia: '📣 Gritar dentro de una habitación con la puerta cerrada: sin <code>composed</code> nadie afuera oye; con <code>composed</code> abrís la puerta.',
    observar: ['Los tres eventos nacen del mismo clic; solo <b>llegan a la página</b> los que cruzan la sombra.', '<code>sin-composed</code> <b>no aparece</b> en <code>document</code>.'],
    html: `
<mi-boton id="m"></mi-boton>`,
    ejecutar() {
      class MiBoton extends HTMLElement {
        constructor() {
          super();
          const sombra = this.attachShadow({ mode: 'open' });
          sombra.innerHTML = '<button>Pedir</button>';
          const boton = sombra.querySelector('button');

          boton.addEventListener('click', () => {
            // 1. Desde adentro de la sombra, SIN composed: se queda adentro
            boton.dispatchEvent(new CustomEvent('sin-composed', { bubbles: true }));
            // 2. Desde adentro de la sombra, CON composed: cruza el borde
            boton.dispatchEvent(new CustomEvent('con-composed', { bubbles: true, composed: true }));
            // 3. Desde el propio componente (afuera de la sombra): basta con bubbles
            this.dispatchEvent(new CustomEvent('pedido', { detail: { nombre: 'Café' }, bubbles: true }));
          });
        }
      }

      customElements.define('mi-boton', MiBoton);

      for (const nombre of ['sin-composed', 'con-composed', 'pedido']) {
        document.addEventListener(nombre, (evento) => {
          console.log('document recibió "' + nombre + '"' + (evento.detail ? ' · detail: ' + evento.detail.nombre : ''));
        });
      }

      console.log('Un clic en el botón interno emite tres eventos…');
      document.getElementById('m').shadowRoot.querySelector('button').click();
      console.warn('…pero "sin-composed" nunca llegó a document');
    },
  },

  // ───────────────────────── 3 · Templates y slots ─────────────────────────
  {
    id: 'template',
    modulo: '26–28',
    titulo: 'HTML Templates: un molde inerte que se clona',
    resumen: 'Un <code>&lt;template&gt;</code> guarda HTML que el navegador <b>no muestra ni ejecuta</b>: es un <b>molde inerte</b>. Su contenido está en <code>plantilla.content</code>. Para usarlo hay que <b>clonarlo</b> con <code>content.cloneNode(true)</code>; si se agrega <code>content</code> directamente, el contenido <b>se muda</b> y el molde queda vacío.',
    analogia: '🍪 El template es el cortador de galletas: no es una galleta, sirve para hacer muchas. Si te comés el cortador… ya no podés hacer más.',
    observar: ['Los hijos del template <b>no están en la página</b>: están en su <code>content</code>.', 'Dos clones dan dos tarjetas y el molde <b>sigue intacto</b>.', 'Al mover <code>content</code> sin clonar, el molde se vacía.'],
    html: `
<template id="tpl">
  <p class="nombre"></p>
</template>
<div id="destino"></div>`,
    ejecutar() {
      const plantilla = document.getElementById('tpl');
      console.log('Hijos del <template> en la página: ' + plantilla.children.length + ' · en su content: ' + plantilla.content.children.length);

      const copia1 = plantilla.content.cloneNode(true);
      copia1.querySelector('.nombre').textContent = 'Café';
      const copia2 = plantilla.content.cloneNode(true);
      copia2.querySelector('.nombre').textContent = 'Té';
      document.getElementById('destino').append(copia1, copia2);

      console.log('Tras clonar dos veces → en la página: ' + document.querySelectorAll('.nombre').length + ' · el molde conserva: ' + plantilla.content.children.length);

      // ❌ Sin clonar: el contenido se MUDA al destino y el molde queda vacío
      document.getElementById('destino').append(plantilla.content);
      console.warn('Sin cloneNode → el molde ahora tiene ' + plantilla.content.children.length + ' hijos (se perdió)');
    },
  },
  {
    id: 'slots',
    modulo: '29–30',
    titulo: 'Slots: huecos que llena la página',
    resumen: 'Un <code>&lt;slot&gt;</code> es un <b>hueco</b> en la sombra que se llena con lo que la página escribe <b>entre las etiquetas</b> del componente. <code>&lt;slot name="x"&gt;</code> recibe el hijo con <code>slot="x"</code>; el <code>&lt;slot&gt;</code> <b>sin nombre</b> recibe el resto. El texto <b>dentro</b> del slot es el contenido de <b>reserva</b>, que se ve si nadie lo llena.',
    analogia: '🎁 Es una caja con ventanas: cada ventana tiene un cartel («nombre», «precio») y vos decidís qué mostrar en cada una. Si no ponés nada, se ve el cartel.',
    observar: ['La primera tarjeta usa los tres slots; la segunda <b>no recibe nada</b> y muestra los textos de reserva.', '<code>assignedNodes()</code> dice qué nodos de la página cayeron en cada hueco.'],
    html: `
<tarjeta-slot>
  <span slot="nombre">Café</span>
  <b slot="precio">$4.5</b>
  <em>Recién molido</em>
</tarjeta-slot>
<tarjeta-slot></tarjeta-slot>`,
    css: `
tarjeta-slot {
  display: block;
  margin-bottom: 6px;
  padding: 6px 12px;
  border: 2px solid #94a3b8;
  border-radius: 8px;
}`,
    ejecutar() {
      class TarjetaSlot extends HTMLElement {
        constructor() {
          super();
          this.attachShadow({ mode: 'open' }).innerHTML = `
            <h4><slot name="nombre">Sin nombre</slot></h4>
            <p><slot name="precio">Sin precio</slot></p>
            <p><slot>Sin descripción</slot></p>`;
        }
      }

      customElements.define('tarjeta-slot', TarjetaSlot);

      const tarjetas = document.querySelectorAll('tarjeta-slot');
      const nombres = ['primera', 'segunda'];
      for (let i = 0; i < tarjetas.length; i++) {
        const sombra = tarjetas[i].shadowRoot;
        console.log('Tarjeta ' + nombres[i] + ' → nombre: ' + sombra.querySelector('slot[name="nombre"]').assignedNodes().length
          + ' · precio: ' + sombra.querySelector('slot[name="precio"]').assignedNodes().length
          + ' · resto: ' + sombra.querySelector('slot:not([name])').assignedNodes().length);
      }
      console.warn('La segunda tarjeta no recibió nada: se ven los textos de reserva');
    },
  },
  {
    id: 'renderizar',
    modulo: '31–35',
    titulo: 'Renderizar datos: plantilla, textContent y volver a dibujar',
    resumen: 'Para dibujar una <b>lista a partir de un arreglo</b>: una propiedad con <code>set</code>, una <b>copia de la plantilla por cada dato</b> y los datos escritos con <code>textContent</code> (<b>texto seguro</b>: aunque el dato traiga <code>&lt;b&gt;</code> o código, se muestra como texto). Con <code>replaceChildren(...)</code> se <b>reemplaza todo</b>: al dibujar de nuevo no se duplican las tarjetas.',
    analogia: '🖨️ Es una impresora de etiquetas: le das una lista de nombres y precios, usa la misma plantilla para cada una y, si le das otra lista, tira las anteriores.',
    observar: ['El segundo producto trae <code>&lt;b&gt;Té&lt;/b&gt;</code>: se ve <b>literal</b>, sin negrita (seguro).', 'Asignar la lista <b>otra vez</b> deja 2 tarjetas, no 5.'],
    html: `
<template id="tpl-tarjeta">
  <style>
    .tarjeta { margin-bottom: 4px; padding: 4px 10px; border: 2px solid #94a3b8; border-radius: 6px; }
    p { margin: 0; }
  </style>
  <article class="tarjeta">
    <p><b class="nombre"></b> · <span class="precio"></span></p>
  </article>
</template>
<lista-menu id="lista"></lista-menu>`,
    ejecutar() {
      class ListaMenu extends HTMLElement {
        constructor() {
          super();
          this.attachShadow({ mode: 'open' });
        }

        set productos(valor) {
          const tarjetas = [];
          for (const producto of valor) {
            const copia = document.getElementById('tpl-tarjeta').content.cloneNode(true);
            copia.querySelector('.nombre').textContent = producto.nombre;     // texto seguro
            copia.querySelector('.precio').textContent = '$' + producto.precio;
            tarjetas.push(copia);
          }
          this.shadowRoot.replaceChildren(...tarjetas);                        // reemplaza todo
        }
      }

      customElements.define('lista-menu', ListaMenu);
      const lista = document.getElementById('lista');

      lista.productos = [
        { nombre: 'Café', precio: 4.5 },
        { nombre: '<b>Té</b>', precio: 3.2 },
      ];
      console.log('Tarjetas dibujadas: ' + lista.shadowRoot.querySelectorAll('.tarjeta').length);
      console.log('Nombre del segundo (textContent) → ' + lista.shadowRoot.querySelectorAll('.nombre')[1].textContent);

      lista.productos = [
        { nombre: 'Café', precio: 4.5 },
        { nombre: 'Galleta', precio: 1.8 },
      ];
      console.warn('Al asignar otra vez → tarjetas: ' + lista.shadowRoot.querySelectorAll('.tarjeta').length + ' (no se duplicaron)');
    },
  },

  // ───────────────────────── 4 · Integrador ─────────────────────────
  {
    id: 'integrador',
    modulo: '36',
    titulo: 'Todo junto: el menú de Aroma con dos componentes que no se conocen',
    resumen: 'Se combinan las tres tecnologías: <b>Custom Elements</b> (clases y ciclo de vida), <b>Shadow DOM</b> (aislamiento y eventos con <code>composed</code>) y <b>Templates</b> (moldes y slots). <code>&lt;lista-menu&gt;</code> dibuja los productos y emite <code>producto-agregado</code>; <code>&lt;carrito-aroma&gt;</code> lo escucha, calcula el total y se <b>desuscribe al salir</b> de la página. <b>No se conocen</b>: solo hablan con eventos.',
    analogia: '🧩 Dos empleados que nunca se vieron: uno cuelga pedidos en un tablero (evento) y el otro los lee. Si el segundo se va, deja de leerlos.',
    observar: ['Después de ▶ Ejecutar, hacé clic en <b>Pedir</b> de los productos y mirá el carrito.', '<b>Quitar el carrito de la página</b> dispara <code>disconnectedCallback</code>: los pedidos ya no llegan.', 'El título «Tu pedido» llega por el <b>slot</b>.'],
    html: `
<template id="tpl-tarjeta">
  <style>
    .tarjeta { display: inline-block; margin: 0 6px 6px 0; padding: 4px 10px; border: 2px solid #94a3b8; border-radius: 6px; }
    p { margin: 2px 0; }
  </style>
  <article class="tarjeta">
    <b class="nombre"></b>
    <p class="precio"></p>
    <button class="pedir">Pedir</button>
  </article>
</template>
<template id="tpl-linea">
  <p class="linea"><span class="nombre"></span> <span class="precio"></span></p>
</template>
<lista-menu id="lista"></lista-menu>
<carrito-aroma id="carrito">Tu pedido</carrito-aroma>
<button id="quitar">Quitar / poner el carrito</button>`,
    ejecutar() {
      class ListaMenu extends HTMLElement {
        constructor() {
          super();
          this.attachShadow({ mode: 'open' });
          this.shadowRoot.addEventListener('click', (evento) => {
            const boton = evento.target.closest('.pedir');
            if (boton !== null) {
              const tarjeta = boton.closest('.tarjeta');
              this.dispatchEvent(new CustomEvent('producto-agregado', {
                detail: { nombre: tarjeta.dataset.nombre, precio: Number(tarjeta.dataset.precio) },
                bubbles: true,
                composed: true
              }));
            }
          });
        }

        set productos(valor) {
          const tarjetas = [];
          for (const producto of valor) {
            const copia = document.getElementById('tpl-tarjeta').content.cloneNode(true);
            copia.querySelector('.nombre').textContent = producto.nombre;
            copia.querySelector('.precio').textContent = '$' + producto.precio;
            copia.querySelector('.tarjeta').dataset.nombre = producto.nombre;
            copia.querySelector('.tarjeta').dataset.precio = producto.precio;
            tarjetas.push(copia);
          }
          this.shadowRoot.replaceChildren(...tarjetas);
        }
      }

      class CarritoAroma extends HTMLElement {
        constructor() {
          super();
          this.attachShadow({ mode: 'open' }).innerHTML = '<h4><slot>Carrito</slot></h4><div class="lineas"></div><p>Total: $<b class="total">0</b></p>';
          this.total = 0;
          this.alAgregar = (evento) => this.agregar(evento.detail);
        }

        connectedCallback() {
          document.addEventListener('producto-agregado', this.alAgregar);
          console.log('Carrito: escuchando pedidos');
        }

        disconnectedCallback() {
          document.removeEventListener('producto-agregado', this.alAgregar);
          console.warn('Carrito: ya no escucha');
        }

        agregar(producto) {
          const copia = document.getElementById('tpl-linea').content.cloneNode(true);
          copia.querySelector('.nombre').textContent = producto.nombre;
          copia.querySelector('.precio').textContent = '$' + producto.precio;
          this.shadowRoot.querySelector('.lineas').append(copia);
          this.total = Math.round((this.total + producto.precio) * 100) / 100;
          this.shadowRoot.querySelector('.total').textContent = this.total;
          console.log('Carrito: agregó ' + producto.nombre + ' · total $' + this.total);
        }
      }

      customElements.define('lista-menu', ListaMenu);
      customElements.define('carrito-aroma', CarritoAroma);

      const lista = document.getElementById('lista');
      lista.productos = [
        { nombre: 'Café', precio: 4.5 },
        { nombre: 'Té', precio: 3.2 },
        { nombre: 'Galleta', precio: 1.8 },
      ];
      console.log('Menú: ' + lista.shadowRoot.querySelectorAll('.tarjeta').length + ' tarjetas');

      // Provocamos dos pedidos por código (una persona haría clic en «Pedir»)
      lista.shadowRoot.querySelectorAll('.pedir')[0].click();
      lista.shadowRoot.querySelectorAll('.pedir')[2].click();

      // Quitar / poner el carrito de la página
      const carrito = document.getElementById('carrito');
      document.getElementById('quitar').addEventListener('click', () => {
        if (carrito.isConnected) {
          carrito.remove();
        } else {
          document.body.append(carrito);
        }
      });
    },
  },
];
