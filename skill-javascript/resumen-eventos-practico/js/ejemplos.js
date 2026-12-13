// Los ejemplos del resumen del módulo 08. Cada uno tiene:
//   html     → el HTML de la mini-página (laboratorio) sobre la que trabaja el código
//   css      → (opcional) el CSS de esa mini-página
//   ejecutar → el código que se MUESTRA y se EJECUTA: corre como un <script> real al final del <body>
//              de la mini-página, así que `document`, `window` y las funciones globales (las que se
//              llaman desde onclick="...") son los de esa mini-página. Es el mismo código que escribirías.
//   console  → dentro del código, console.log/warn/error escriben en el panel negro y en la consola del navegador
//
// Los eventos del navegador los provoca una persona; aquí también se provocan por código
// (click(), dispatchEvent, requestSubmit) para que el ejemplo tenga salida sin tocar nada.
// Después de ▶ Ejecutar podés interactuar con el laboratorio y verás los mismos mensajes.

const EJEMPLOS = [
  // ───────────────────────── 1 · Qué es un evento y cómo registrarlo ─────────────────────────
  {
    id: 'onclick-html',
    modulo: '01–03',
    titulo: 'Qué es un evento: onclick escrito en el HTML',
    resumen: 'Un <b>evento</b> es algo que <b>ocurre</b> en la página: un clic, una tecla, un envío de formulario… El navegador lo avisa y vos decidís <b>qué función ejecutar</b>. La forma más simple es el atributo <code>onclick="función()"</code> en la etiqueta; la función se define en el JavaScript.',
    analogia: '🔔 Como el timbre de una casa: el timbre suena (evento) y vos decidís qué hacer cuando suena (la función).',
    observar: ['El HTML dice <b>qué evento</b> (<code>onclick</code>) y <b>qué función</b> llamar.', 'El JavaScript solo define la función: sale «saludar() se ejecutó».', 'Después de ▶ Ejecutar hacé clic vos mismo en los botones.'],
    html: `
<button id="b1" onclick="saludar()">Saludar</button>
<button id="b2" onclick="console.log('Clic en el segundo botón')">Log directo</button>
<p id="mensaje">Nadie ha hecho clic</p>`,
    ejecutar() {
      // La función que el HTML llama con onclick="saludar()"
      function saludar() {
        document.getElementById('mensaje').textContent = '¡Hola! Hiciste clic';
        console.log('saludar() se ejecutó');
      }

      // Una persona haría clic; aquí lo provocamos por código con click()
      document.getElementById('b1').click();
      document.getElementById('b2').click();
    },
  },
  {
    id: 'parametros',
    modulo: '06–07',
    titulo: 'Pasar parámetros, this y event al manejador',
    resumen: 'En el atributo podés pasar <b>datos</b> a la función: <code>onclick="comprar(\'Café\', 4.5)"</code>. Dentro del atributo, <code>this</code> es <b>el elemento</b> y <code>event</code> es <b>el objeto del evento</b>. Con <code>setAttribute("onclick", "…")</code> el atributo es solo <b>texto</b> que el navegador interpreta.',
    analogia: '📦 Es como mandar un pedido con una nota: «llevá este café, de $4.5». La función recibe la nota.',
    observar: ['Cada botón llama a la <b>misma función</b> con datos distintos.', '<code>this</code> es el botón; <code>event.target</code> también.', 'El botón creado con <code>setAttribute</code> funciona igual.'],
    html: `
<button onclick="comprar('Café', 4.5)">Café</button>
<button onclick="comprar('Té', 3.2)">Té</button>
<button id="revelar" onclick="revelar(this, event)">Revelar</button>
<div id="zona"></div>`,
    ejecutar() {
      function comprar(nombre, precio) {
        console.log('Compraste ' + nombre + ' a $' + precio);
      }

      function revelar(elemento, evento) {
        console.log('this → <' + elemento.nodeName.toLowerCase() + '> con texto "' + elemento.textContent + '"');
        console.log('event.type → ' + evento.type + ' · event.target === this → ' + (evento.target === elemento));
      }

      // Un botón creado desde JS: el atributo onclick es solo TEXTO
      const nuevo = document.createElement('button');
      nuevo.textContent = 'Medialuna';
      nuevo.setAttribute('onclick', "comprar('Medialuna', 2.2)");
      document.getElementById('zona').append(nuevo);

      for (const boton of document.querySelectorAll('button')) {
        boton.click();
      }
    },
  },
  {
    id: 'onclick-vs-listener',
    modulo: '04–05, 08, 11',
    titulo: 'La propiedad onclick frente a addEventListener',
    resumen: 'La propiedad <code>elemento.onclick = función</code> guarda <b>una sola</b> función: asignar otra <b>reemplaza</b> la anterior. <code>elemento.addEventListener("click", función)</code> <b>acumula</b>: todos los manejadores se ejecutan, en el orden en que se registraron. Por eso <b>addEventListener es la forma recomendada</b>.',
    analogia: '📋 onclick es una pizarra con un solo renglón: lo que escribís borra lo anterior. addEventListener es una lista: cada anotación se suma.',
    observar: ['«onclick A» <b>nunca aparece</b>: la B la reemplazó.', 'Los dos <code>addEventListener</code> se ejecutan, en orden.'],
    html: `
<button id="boton">Clic</button>`,
    ejecutar() {
      const boton = document.getElementById('boton');

      // onclick: UNA sola función, la segunda reemplaza a la primera
      boton.onclick = function () {
        console.log('onclick A');
      };
      boton.onclick = function () {
        console.log('onclick B');
      };

      // addEventListener: los manejadores se acumulan
      boton.addEventListener('click', () => console.log('listener 1'));
      boton.addEventListener('click', () => console.log('listener 2'));

      boton.click();
      console.warn('Solo se ve "onclick B": la función A se perdió');
    },
  },
  {
    id: 'once-remove',
    modulo: '09–10',
    titulo: 'once y removeEventListener',
    resumen: 'La opción <code>{ once: true }</code> hace que el manejador se ejecute <b>una sola vez</b> y se quite solo. Para quitar uno a mano se usa <code>removeEventListener(evento, función)</code> con <b>la misma función</b> que se registró: una función <b>anónima</b> escrita de nuevo no sirve, porque es otra distinta.',
    analogia: '🎟️ once es una entrada de un solo uso. removeEventListener es devolver una entrada, pero hay que presentar <b>esa misma</b> entrada, no otra igual.',
    observar: ['Después de <code>removeEventListener</code>, el clic ya no llama a <code>saludar</code>.', 'El de <code>once</code> responde una vez y se calla.', 'El intento de quitar una función anónima <b>falla</b> en silencio.'],
    html: `
<button id="boton">Clic</button>`,
    ejecutar() {
      const boton = document.getElementById('boton');

      function saludar() {
        console.log('saludar');
      }

      boton.addEventListener('click', saludar);
      boton.click();
      boton.removeEventListener('click', saludar);
      boton.click();
      console.warn('Tras removeEventListener, el clic ya no ejecuta saludar');

      boton.addEventListener('click', () => console.log('solo una vez'), { once: true });
      boton.click();
      boton.click();
      console.warn('El segundo clic no imprimió nada: once se quitó solo');

      boton.addEventListener('click', () => console.log('anónima'));
      boton.removeEventListener('click', () => console.log('anónima')); // otra función: no la quita
      boton.click();
      console.warn('La anónima sigue ahí: removeEventListener necesita la misma función');
    },
  },

  // ───────────────────────── 2 · Eventos nativos ─────────────────────────
  {
    id: 'raton',
    modulo: '13, 16',
    titulo: 'Eventos del ratón: clic, doble clic, coordenadas y botones',
    resumen: 'El ratón genera varios eventos: <code>click</code>, <code>dblclick</code>, <code>mouseover</code>/<code>mouseout</code> (entrar y salir), <code>contextmenu</code> (clic derecho). El objeto del evento trae <b>dónde</b> fue (<code>clientX</code>, <code>clientY</code>), <b>qué botón</b> (<code>button</code>: 0 izquierdo, 1 central, 2 derecho) y las teclas pulsadas (<code>shiftKey</code>, <code>ctrlKey</code>…).',
    analogia: '🖱️ Cada gesto es un «mensaje» distinto: entrar, salir, un toque, dos toques, un toque con el botón derecho…',
    observar: ['Después de ▶ Ejecutar, <b>pasá el puntero, hacé clic, doble clic y clic derecho</b> sobre la zona.', 'La consola muestra las coordenadas y el botón de cada clic.'],
    html: `
<div id="zona" class="zona">Zona de pruebas: pasá el mouse, clic, doble clic, clic derecho</div>`,
    css: `
.zona {
  padding: 22px;
  border: 2px dashed #94a3b8;
  border-radius: 8px;
  background: #f8fafc;
  user-select: none;
}`,
    ejecutar() {
      const zona = document.getElementById('zona');

      zona.addEventListener('mouseover', () => console.log('mouseover: entró el puntero'));
      zona.addEventListener('mouseout', () => console.log('mouseout: salió el puntero'));
      zona.addEventListener('dblclick', () => console.log('dblclick: doble clic'));
      zona.addEventListener('contextmenu', (evento) => {
        evento.preventDefault();
        console.log('contextmenu: clic derecho (botón ' + evento.button + ')');
      });
      zona.addEventListener('click', (evento) => {
        console.log('click → x: ' + evento.clientX + ', y: ' + evento.clientY + ' · botón ' + evento.button + ' · shift: ' + evento.shiftKey);
      });

      // Provocamos un clic por código, con coordenadas y la tecla Shift
      zona.dispatchEvent(new MouseEvent('click', { clientX: 40, clientY: 25, shiftKey: true, bubbles: true }));
    },
  },
  {
    id: 'target',
    modulo: '14–15',
    titulo: 'El objeto del evento: target y currentTarget',
    resumen: 'Todo manejador recibe un <b>objeto evento</b>. Dos propiedades importantes: <code>target</code> es el elemento <b>donde ocurrió</b> el evento (el más interno) y <code>currentTarget</code> es el elemento <b>que tiene el oyente</b>. También trae <code>type</code>, <code>bubbles</code> y <code>eventPhase</code>.',
    analogia: '📮 target es la casa donde se tocó el timbre; currentTarget es el portero del edificio que escuchó el timbre.',
    observar: ['El oyente está en el <code>&lt;ul&gt;</code>, pero el clic fue en un <code>&lt;b&gt;</code> o en un <code>&lt;li&gt;</code>.', '<code>target</code> cambia según dónde se hace clic; <code>currentTarget</code> siempre es el <code>&lt;ul&gt;</code>.'],
    html: `
<ul id="menu">
  <li>Café <b>caliente</b></li>
  <li>Té</li>
</ul>`,
    ejecutar() {
      const menu = document.getElementById('menu');

      menu.addEventListener('click', (evento) => {
        console.log('target (donde se hizo clic): <' + evento.target.nodeName.toLowerCase() + '> "' + evento.target.textContent + '"');
        console.log('currentTarget (quien escucha): <' + evento.currentTarget.nodeName.toLowerCase() + '>');
        console.log('type: ' + evento.type + ' · bubbles: ' + evento.bubbles + ' · eventPhase: ' + evento.eventPhase);
      });

      menu.querySelector('b').click();            // clic en un hijo de un hijo
      menu.querySelectorAll('li')[1].click();     // clic en el segundo <li>
    },
  },
  {
    id: 'teclado',
    modulo: '17',
    titulo: 'Eventos del teclado: keydown y la tecla',
    resumen: '<code>keydown</code> se dispara al <b>presionar</b> una tecla y <code>keyup</code> al <b>soltarla</b>. El evento trae <code>key</code> (el carácter o nombre: <code>"a"</code>, <code>"Enter"</code>, <code>"Escape"</code>), <code>code</code> (la tecla física: <code>"KeyA"</code>) y los modificadores <code>ctrlKey</code>, <code>shiftKey</code>, <code>altKey</code>.',
    analogia: '⌨️ key es «qué letra salió»; code es «qué tecla del teclado se apretó» (importa en otros idiomas de teclado).',
    observar: ['Después de ▶ Ejecutar, escribí en el campo: cada tecla aparece en la consola.', '<b>Enter</b> envía lo escrito; <b>Escape</b> lo borra.'],
    html: `
<input id="campo" placeholder="Escribí y presioná Enter">
<p id="eco">Nada enviado todavía</p>`,
    ejecutar() {
      const campo = document.getElementById('campo');
      const eco = document.getElementById('eco');

      campo.addEventListener('keydown', (evento) => {
        console.log('keydown → key: "' + evento.key + '" · code: ' + evento.code + ' · ctrl: ' + evento.ctrlKey);

        if (evento.key === 'Enter') {
          eco.textContent = 'Enviado: ' + campo.value;
          campo.value = '';
        }
        if (evento.key === 'Escape') {
          campo.value = '';
        }
      });

      // Provocamos teclas por código
      campo.value = 'Hola';
      campo.dispatchEvent(new KeyboardEvent('keydown', { key: 'a', code: 'KeyA', ctrlKey: true }));
      campo.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter' }));
    },
  },
  {
    id: 'formulario',
    modulo: '18',
    titulo: 'Eventos de formulario: input, change y submit',
    resumen: '<code>input</code> se dispara <b>en cada cambio</b> mientras se escribe; <code>change</code> al <b>confirmar</b> el cambio (al salir del campo, al elegir una opción o marcar una casilla); <code>submit</code> al <b>enviar</b> el formulario. Para leer todos los campos juntos: <code>new FormData(formulario)</code>.',
    analogia: '📝 input es «cada letra que escribís»; change es «cuando terminás de escribir y salís»; submit es «cuando entregás la hoja».',
    observar: ['Asignar <code>.value</code> por código <b>no</b> dispara <code>input</code>: hay que emitirlo a mano.', 'El <code>submit</code> se cancela con <code>preventDefault()</code> para no recargar la página.'],
    html: `
<form id="form">
  <input name="nombre" placeholder="Nombre">
  <select name="categoria">
    <option value="">Categoría…</option>
    <option value="bebida">Bebida</option>
    <option value="postre">Postre</option>
  </select>
  <label><input type="checkbox" name="acepto"> Acepto</label>
  <button>Enviar</button>
</form>`,
    ejecutar() {
      const form = document.getElementById('form');

      form.elements.nombre.addEventListener('input', () => {
        console.log('input → "' + form.elements.nombre.value + '"');
      });
      form.elements.categoria.addEventListener('change', (evento) => {
        console.log('change (select) → ' + evento.target.value);
      });
      form.elements.acepto.addEventListener('change', (evento) => {
        console.log('change (casilla) → marcada: ' + evento.target.checked);
      });
      form.addEventListener('submit', (evento) => {
        evento.preventDefault();
        const datos = new FormData(form);
        console.log('submit → nombre: ' + datos.get('nombre') + ' · categoría: ' + datos.get('categoria') + ' · acepto: ' + datos.get('acepto'));
      });

      // Provocamos los eventos por código
      form.elements.nombre.value = 'Ana';
      form.elements.nombre.dispatchEvent(new Event('input'));
      form.elements.categoria.value = 'bebida';
      form.elements.categoria.dispatchEvent(new Event('change'));
      form.elements.acepto.click();
      form.requestSubmit();
    },
  },
  {
    id: 'prevent-default',
    modulo: '19–21',
    titulo: 'preventDefault: evitar lo que el navegador haría solo',
    resumen: 'Muchos eventos tienen una <b>acción por defecto</b>: un enlace navega, un formulario se envía y recarga. <code>evento.preventDefault()</code> la <b>cancela</b>. Solo funciona en eventos <b>cancelables</b> (<code>evento.cancelable</code>); en los que no lo son (como <code>scroll</code>) no hace nada. <code>defaultPrevented</code> dice si se canceló.',
    analogia: '🚦 El navegador va a cruzar la calle por su cuenta; preventDefault es el semáforo en rojo. Pero algunos eventos (scroll) ya ocurrieron: no hay semáforo que valga.',
    observar: ['Ni el enlace ni el formulario salen de la mini-página.', 'En <code>scroll</code>, <code>cancelable</code> es <code>false</code> y <code>defaultPrevented</code> sigue en <code>false</code>.'],
    html: `
<a id="enlace" href="https://ejemplo.com/otra-pagina">Ir a otra página</a>
<form id="form">
  <input name="q" value="javascript">
  <button>Buscar</button>
</form>`,
    ejecutar() {
      const enlace = document.getElementById('enlace');
      const form = document.getElementById('form');

      enlace.addEventListener('click', (evento) => {
        evento.preventDefault();
        console.log('click en el enlace → cancelable: ' + evento.cancelable + ' · defaultPrevented: ' + evento.defaultPrevented);
      });

      form.addEventListener('submit', (evento) => {
        evento.preventDefault();
        console.log('submit → no se recarga la página · búsqueda: ' + form.elements.q.value);
      });

      // scroll NO es cancelable: preventDefault no hace nada
      document.addEventListener('scroll', (evento) => {
        evento.preventDefault();
        console.warn('scroll → cancelable: ' + evento.cancelable + ' · defaultPrevented: ' + evento.defaultPrevented);
      });

      enlace.click();
      form.requestSubmit();
      document.dispatchEvent(new Event('scroll'));
    },
  },
  {
    id: 'navegador',
    modulo: '22–24',
    titulo: 'Eventos del navegador: carga, scroll, resize, conexión y visibilidad',
    resumen: 'El navegador también emite eventos propios: <code>DOMContentLoaded</code> y <code>load</code> (la página terminó de cargar), <code>scroll</code> (alguien desplazó un área), <code>resize</code> (cambió el tamaño de la ventana), <code>online</code>/<code>offline</code> (cambió la conexión) y <code>visibilitychange</code> (se cambió de pestaña).',
    analogia: '🌦️ Son como el parte del clima de la ventana: te avisan de cambios que no hiciste vos (el tamaño, la conexión, la pestaña oculta).',
    observar: ['Los tres eventos de ventana se <b>emiten por código</b> para poder verlos.', 'En el área con scroll, <code>scrollTop = 80</code> dispara un <code>scroll</code> de verdad.', 'Probá también hacer scroll con el mouse en el laboratorio.'],
    html: `
<div id="caja" class="caja">
  <div class="largo">Contenido largo: hacé scroll acá adentro</div>
</div>`,
    css: `
.caja {
  height: 60px;
  border: 2px solid #94a3b8;
  overflow: auto;
}

.largo {
  height: 220px;
  padding: 6px;
}`,
    ejecutar() {
      console.log('document.readyState: ' + document.readyState);

      const caja = document.getElementById('caja');
      caja.addEventListener('scroll', () => {
        console.log('scroll → scrollTop: ' + caja.scrollTop);
      });
      caja.scrollTop = 80;     // un cambio real de scroll: el navegador emite el evento

      window.addEventListener('resize', () => {
        console.log('resize → ancho de la ventana: ' + window.innerWidth + ' px');
      });
      window.addEventListener('offline', () => console.warn('offline: se perdió la conexión'));
      window.addEventListener('online', () => console.log('online: volvió la conexión'));
      document.addEventListener('visibilitychange', () => {
        console.log('visibilitychange → document.visibilityState: ' + document.visibilityState);
      });

      // Los emitimos por código (normalmente los provoca el navegador)
      window.dispatchEvent(new Event('resize'));
      window.dispatchEvent(new Event('offline'));
      window.dispatchEvent(new Event('online'));
      document.dispatchEvent(new Event('visibilitychange'));
    },
  },

  // ───────────────────────── 3 · Eventos personalizados ─────────────────────────
  {
    id: 'custom-event',
    modulo: '26–28',
    titulo: 'Eventos personalizados: CustomEvent y detail',
    resumen: 'Podés <b>inventar tus propios eventos</b>: <code>new CustomEvent("nombre", { detail: datos })</code> y se emiten con <code>elemento.dispatchEvent(evento)</code>. Los datos viajan en <code>evento.detail</code>. Un <code>Event</code> simple también sirve, pero <b>no puede llevar datos</b>.',
    analogia: '📣 Es como crear tu propio tipo de timbre: «timbre de pedido nuevo», y mandar junto al sonido una notita con los datos.',
    observar: ['El oyente recibe el nombre y el precio por <code>evento.detail</code>.', '<code>Event</code> simple no tiene <code>detail</code>: devuelve <code>undefined</code>.'],
    html: `
<div id="aviso">Escucho el evento «producto-agregado»</div>`,
    ejecutar() {
      const aviso = document.getElementById('aviso');

      aviso.addEventListener('producto-agregado', (evento) => {
        console.log('Recibido: ' + evento.type + ' · detail: ' + evento.detail.nombre + ' a $' + evento.detail.precio);
        console.log('¿Es un CustomEvent? ' + (evento instanceof CustomEvent));
      });

      aviso.dispatchEvent(new CustomEvent('producto-agregado', {
        detail: { nombre: 'Café', precio: 4.5 }
      }));

      const simple = new Event('algo');
      console.warn('Un Event simple no lleva datos → detail: ' + simple.detail);
    },
  },
  {
    id: 'event-target',
    modulo: '29, 35',
    titulo: 'Un emisor propio con EventTarget y eventos cancelables',
    resumen: '<code>new EventTarget()</code> crea un <b>emisor</b> que no es un elemento de la página: sirve de «canal» entre partes del programa. Se usa con <code>addEventListener</code> y <code>dispatchEvent</code> igual que cualquier otro. Con <code>{ cancelable: true }</code> quien escucha puede vetar la acción con <code>preventDefault()</code>, y <code>dispatchEvent</code> devuelve <code>false</code>.',
    analogia: '📻 Un EventTarget es una radio: quien quiere se sintoniza. Un evento cancelable es una pregunta: «¿puedo quitar este producto?» y cualquiera puede decir que no.',
    observar: ['Los dos oyentes del <code>pedido</code> reciben el mismo evento.', 'En <code>quitar</code>, un oyente dice «no» y <code>dispatchEvent</code> devuelve <code>false</code>.'],
    html: `
<p>Este ejemplo no usa HTML: el emisor vive solo en JavaScript.</p>`,
    ejecutar() {
      const bus = new EventTarget();

      // Varios oyentes escuchan el mismo evento
      bus.addEventListener('pedido', (evento) => console.log('Cocina recibió: ' + evento.detail));
      bus.addEventListener('pedido', (evento) => console.log('Caja registró: ' + evento.detail));
      bus.dispatchEvent(new CustomEvent('pedido', { detail: 'Café' }));

      // Evento cancelable: un oyente puede vetarlo
      bus.addEventListener('quitar', (evento) => {
        if (evento.detail === 'Café') {
          evento.preventDefault();   // «no se puede quitar el Café»
        }
      });

      const quitarTe = bus.dispatchEvent(new CustomEvent('quitar', { detail: 'Té', cancelable: true }));
      console.log('quitar "Té" → dispatchEvent devolvió ' + quitarTe + ' (se puede quitar)');

      const quitarCafe = bus.dispatchEvent(new CustomEvent('quitar', { detail: 'Café', cancelable: true }));
      console.warn('quitar "Café" → dispatchEvent devolvió ' + quitarCafe + ' (alguien lo vetó)');
    },
  },

  // ───────────────────────── 4 · Propagación ─────────────────────────
  {
    id: 'fases',
    modulo: '30–32',
    titulo: 'Propagación: captura, objetivo y burbujeo',
    resumen: 'Cuando ocurre un evento en un elemento, <b>viaja</b> por el árbol: primero <b>baja</b> desde <code>window</code> hasta el elemento (<b>captura</b>), llega al <b>objetivo</b> y luego <b>sube</b> de vuelta (<b>burbujeo</b>). Los oyentes normales escuchan al <b>subir</b>; con <code>addEventListener(evento, función, true)</code> escuchan al <b>bajar</b>. <code>eventPhase</code> dice en qué fase está.',
    analogia: '🫧 Como una burbuja en un vaso: nace en el fondo (el elemento donde hiciste clic) y sube pasando por cada nivel hasta la superficie. La captura es el viaje de bajada previo.',
    observar: ['Orden en la consola: <b>captura del abuelo</b> → <b>hijo</b> (objetivo) → <b>padre</b> (burbujeo) → <b>abuelo</b> (burbujeo).', 'Cada línea dice en qué <b>fase</b> está.'],
    html: `
<div id="abuelo" class="caja a">Abuelo
  <div id="padre" class="caja p">Padre
    <button id="hijo">Hijo (clic acá)</button>
  </div>
</div>`,
    css: `
.caja {
  padding: 10px;
  border: 2px solid #94a3b8;
}

.a {
  background: #eff6ff;
}

.p {
  background: #dbeafe;
}`,
    ejecutar() {
      const abuelo = document.getElementById('abuelo');
      const padre = document.getElementById('padre');
      const hijo = document.getElementById('hijo');

      function oyente(nombre) {
        return (evento) => {
          const fase = ['', 'captura', 'objetivo', 'burbujeo'][evento.eventPhase];
          console.log(nombre + ' · fase: ' + fase + ' · target: ' + evento.target.id);
        };
      }

      abuelo.addEventListener('click', oyente('Abuelo (burbujeo)'));
      padre.addEventListener('click', oyente('Padre (burbujeo)'));
      hijo.addEventListener('click', oyente('Hijo'));
      abuelo.addEventListener('click', oyente('Abuelo (captura)'), true);   // true = al bajar

      hijo.click();
    },
  },
  {
    id: 'detener',
    modulo: '33',
    titulo: 'Detener la propagación: stopPropagation',
    resumen: '<code>evento.stopPropagation()</code> <b>corta el viaje</b>: los elementos que están más arriba ya no se enteran. <code>stopImmediatePropagation()</code> además impide que se ejecuten <b>otros oyentes del mismo elemento</b>. Úsalos con cuidado: pueden dejar sin funcionar código que depende del evento.',
    analogia: '✋ Es un portero que dice «de aquí no pasa»: el mensaje queda en ese piso y los de arriba no lo reciben.',
    observar: ['Clic en <b>Hermano</b>: el <b>padre frena</b> el evento y el abuelo no se entera.', 'Clic en <b>Hijo</b>: <code>stopImmediatePropagation</code> evita incluso al segundo oyente del hijo y al padre.'],
    html: `
<div id="abuelo" class="caja a">Abuelo
  <div id="padre" class="caja p">Padre
    <button id="hijo">Hijo</button>
    <button id="hermano">Hermano</button>
  </div>
</div>`,
    css: `
.caja {
  padding: 10px;
  border: 2px solid #94a3b8;
}

.a {
  background: #eff6ff;
}

.p {
  background: #dbeafe;
}`,
    ejecutar() {
      const abuelo = document.getElementById('abuelo');
      const padre = document.getElementById('padre');
      const hijo = document.getElementById('hijo');
      const hermano = document.getElementById('hermano');

      abuelo.addEventListener('click', () => console.log('Abuelo recibió el clic'));

      padre.addEventListener('click', (evento) => {
        console.log('Padre: freno la propagación (stopPropagation)');
        evento.stopPropagation();
      });

      hijo.addEventListener('click', (evento) => {
        console.log('Hijo A: freno incluso a los demás oyentes (stopImmediatePropagation)');
        evento.stopImmediatePropagation();
      });
      hijo.addEventListener('click', () => console.log('Hijo B (no debería ejecutarse)'));

      console.log('— clic en el hermano —');
      hermano.click();
      console.warn('El abuelo no se enteró: el padre cortó el viaje');

      console.log('— clic en el hijo —');
      hijo.click();
      console.warn('Ni Hijo B, ni el padre, ni el abuelo se enteraron');
    },
  },
  {
    id: 'delegacion',
    modulo: '34',
    titulo: 'Delegación de eventos: un solo oyente en el padre',
    resumen: 'En vez de poner un oyente en <b>cada</b> elemento, se pone <b>uno solo en el padre</b> y, gracias al burbujeo, ahí llegan los clics de todos los hijos. Con <code>evento.target.closest("li")</code> se sabe <b>cuál</b> fue. Además funciona con los elementos que se <b>agreguen después</b>.',
    analogia: '🏢 En vez de un guardia por cada oficina, un solo portero en la entrada del edificio que anota quién entra a cuál.',
    observar: ['Un único oyente atiende los <code>&lt;li&gt;</code> de antes y los <b>nuevos</b>.', 'Después de ▶ Ejecutar, probá <b>+ Agregar producto</b> y hacé clic en el producto nuevo.'],
    html: `
<ul id="menu">
  <li>Café</li>
  <li>Té</li>
</ul>
<button id="agregar">+ Agregar producto</button>`,
    css: `
li {
  cursor: pointer;
}

.marcado {
  background: #fef3c7;
  outline: 2px solid #f59e0b;
}`,
    ejecutar() {
      const menu = document.getElementById('menu');

      // UN solo oyente en el padre atiende a todos los <li>, incluso a los futuros
      menu.addEventListener('click', (evento) => {
        const item = evento.target.closest('li');
        if (item === null) {
          return;
        }
        item.classList.toggle('marcado');
        console.log('Clic en: ' + item.textContent + ' · marcado: ' + item.classList.contains('marcado'));
      });

      document.getElementById('agregar').addEventListener('click', () => {
        const nuevo = document.createElement('li');
        nuevo.textContent = 'Producto ' + (menu.children.length + 1);
        menu.append(nuevo);
        console.log('Agregado: ' + nuevo.textContent + ' (sin registrar ningún oyente nuevo)');
      });

      menu.children[0].click();
      document.getElementById('agregar').click();
      menu.lastElementChild.click();     // el <li> nuevo también responde
    },
  },

  // ───────────────────────── 5 · Integrador ─────────────────────────
  {
    id: 'integrador',
    modulo: '36',
    titulo: 'Todo junto: un panel de pedidos con eventos',
    resumen: 'Se combinan las piezas del módulo: <b>delegación</b> en el menú y en el pedido, un <b>evento propio</b> (<code>producto-agregado</code>, con <code>detail</code> y burbujeo) que conecta el menú con el pedido <b>sin que se conozcan</b>, <code>closest</code> para saber qué quitar y <code>dataset</code> para guardar el precio.',
    analogia: '🧩 El menú «grita» que se agregó un producto; el pedido, que escucha desde otra parte, lo anota. Ninguno sabe quién es el otro.',
    observar: ['Después de ▶ Ejecutar, hacé clic en los productos del menú y en la ✕ del pedido.', 'El total se recalcula en cada cambio.'],
    html: `
<div id="menu">
  <button data-nombre="Café" data-precio="4.5">Café $4.5</button>
  <button data-nombre="Té" data-precio="3.2">Té $3.2</button>
  <button data-nombre="Galleta" data-precio="1.8">Galleta $1.8</button>
</div>
<ul id="pedido"></ul>
<p>Total: $<b id="total">0</b> <button id="vaciar">Vaciar</button></p>`,
    ejecutar() {
      const menu = document.getElementById('menu');
      const pedido = document.getElementById('pedido');
      const total = document.getElementById('total');
      let suma = 0;

      // 1. Delegación en el menú: avisa con un evento PROPIO
      menu.addEventListener('click', (evento) => {
        const boton = evento.target.closest('button');
        if (boton === null) {
          return;
        }
        boton.dispatchEvent(new CustomEvent('producto-agregado', {
          detail: { nombre: boton.dataset.nombre, precio: Number(boton.dataset.precio) },
          bubbles: true
        }));
      });

      // 2. El pedido escucha el evento propio (no conoce los botones del menú)
      document.addEventListener('producto-agregado', (evento) => {
        const linea = document.createElement('li');
        linea.textContent = evento.detail.nombre + ' $' + evento.detail.precio + ' ';
        const quitar = document.createElement('button');
        quitar.textContent = '✕';
        quitar.dataset.precio = evento.detail.precio;
        linea.append(quitar);
        pedido.append(linea);

        suma += evento.detail.precio;
        total.textContent = suma.toFixed(2);
        console.log('producto-agregado: ' + evento.detail.nombre + ' · total $' + total.textContent);
      });

      // 3. Delegación en el pedido: quitar una línea
      pedido.addEventListener('click', (evento) => {
        const quitar = evento.target.closest('button');
        if (quitar === null) {
          return;
        }
        suma -= Number(quitar.dataset.precio);
        total.textContent = suma.toFixed(2);
        quitar.closest('li').remove();
        console.log('Línea quitada · total $' + total.textContent);
      });

      // 4. Vaciar
      document.getElementById('vaciar').addEventListener('click', () => {
        pedido.replaceChildren();
        suma = 0;
        total.textContent = '0';
        console.warn('Pedido vaciado');
      });

      menu.children[0].click();
      menu.children[2].click();
      console.log('Listo: agregá y quitá productos en el laboratorio');
    },
  },
];
