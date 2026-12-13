// Los ejemplos del resumen del módulo 03. Cada uno tiene:
//   html     → el HTML de la mini-página (laboratorio) sobre la que trabaja el código
//   css      → (opcional) el CSS de esa mini-página
//   ejecutar → el código que se MUESTRA y se EJECUTA (es la misma función)
//   document → la mini-página del laboratorio (cada ejemplo tiene la suya, dentro de un <iframe>)
//   console  → la consola del ejemplo (se ve en el panel negro y también en la consola del navegador)

const CSS_TARJETA = `
.tarjeta {
  padding: 8px 12px;
  border: 2px solid #94a3b8;
  border-radius: 8px;
}`;

const EJEMPLOS = [
  // ───────────────────────── 1 · Objetos ─────────────────────────
  {
    id: 'objeto',
    modulo: '01–02',
    titulo: 'Objetos: declarar y cambiar propiedades',
    resumen: 'Un <b>objeto</b> agrupa datos relacionados en pares <b>clave: valor</b> entre llaves. Las propiedades se pueden <b>agregar</b>, <b>modificar</b>, <b>borrar</b> (<code>delete</code>) y <b>comprobar</b> (<code>in</code>).',
    analogia: '🗂️ Como la ficha de un producto: una sola ficha con varios renglones (nombre, precio, stock).',
    observar: ['El mismo objeto va cambiando: tiene <code>const</code>, pero sus <b>propiedades</b> sí se modifican.', 'Una propiedad que no existe vale <code>undefined</code>.'],
    html: `
<div id="ficha" class="tarjeta"></div>`,
    css: CSS_TARJETA,
    ejecutar(document, console) {
      const producto = { nombre: 'Café', precio: 4.5 };

      producto.stock = 12;    // agregar
      producto.precio = 4.8;  // modificar
      console.log(producto);

      console.log('¿Tiene stock?', 'stock' in producto);
      delete producto.stock;  // borrar
      console.log(producto);
      console.log('color:', producto.color);

      document.getElementById('ficha').textContent = producto.nombre + ' — $' + producto.precio;
    },
  },
  {
    id: 'metodos',
    modulo: '03 y 05',
    titulo: 'Métodos y this: el objeto hace cosas',
    resumen: 'Un <b>método</b> es una función guardada en un objeto. Dentro de él, <code>this</code> es <b>el objeto con el que se llamó</b>: el que está antes del punto.',
    analogia: '🙋 <code>this</code> es la palabra «yo»: significa una persona distinta según quién la diga.',
    observar: ['El mismo método <code>describir</code> responde distinto según el objeto.', '<code>vender</code> solo cambia el stock del café.'],
    html: `
<p id="cafe"></p>
<p id="te"></p>`,
    ejecutar(document, console) {
      const cafe = {
        nombre: 'Café',
        precio: 4.5,
        stock: 12,
        describir() {
          return this.nombre + ' cuesta $' + this.precio + ' (stock ' + this.stock + ')';
        },
        vender(unidades) {
          this.stock = this.stock - unidades;
        }
      };
      // El té reutiliza el mismo método
      const te = { nombre: 'Té', precio: 3.2, stock: 5, describir: cafe.describir };

      cafe.vender(2);
      console.log(cafe.describir());
      console.log(te.describir());

      document.getElementById('cafe').textContent = cafe.describir();
      document.getElementById('te').textContent = te.describir();
    },
  },
  {
    id: 'acceso',
    modulo: '04',
    titulo: 'Acceso: punto, corchetes y ?.',
    resumen: 'El <b>punto</b> sirve cuando conocés el nombre de la propiedad. Los <b>corchetes</b> sirven cuando el nombre está en una <b>variable</b> o tiene espacios. <code>?.</code> evita el error cuando lo de la izquierda no existe.',
    analogia: '🔑 El punto es una llave fija; los corchetes, un llavero del que elegís la llave en el momento.',
    observar: ['Elegí otra propiedad en la lista: <code>producto[clave]</code> cambia.', 'La última línea falla <b>a propósito</b>: lee algo de <code>undefined</code>.'],
    html: `
<label>Propiedad:
  <select id="clave">
    <option>nombre</option>
    <option>precio</option>
    <option>país de origen</option>
  </select>
</label>
<p id="valor"></p>`,
    ejecutar(document, console) {
      const producto = {
        nombre: 'Café',
        precio: 4.5,
        'país de origen': 'Colombia'
      };
      const select = document.getElementById('clave');
      const salida = document.getElementById('valor');

      console.log(producto.nombre, producto['nombre']);
      console.log(producto['país de origen']);

      function mostrarValor() {
        salida.textContent = select.value + ' → ' + producto[select.value];
        console.log('producto["' + select.value + '"] =', producto[select.value]);
      }
      select.addEventListener('change', mostrarValor);
      mostrarValor();

      console.log('Con ?. :', producto.proveedor?.nombre);
      console.log(producto.proveedor.nombre); // ❌ error
    },
  },
  {
    id: 'this-perdido',
    modulo: '06',
    titulo: 'this perdido: llamar sin el objeto',
    resumen: 'Si guardás un método en una variable y lo llamás <b>solo</b>, ya no hay un objeto antes del punto y <code>this</code> <b>deja de ser</b> el producto. Una función flecha que <b>llama al método con su objeto</b> lo conserva.',
    analogia: '📵 Es como anotar «llamame» en un papel sin poner quién sos: el que lo lee no sabe a quién llamar.',
    observar: ['<code>suelto()</code> da <code>NaN</code>: <code>this.precio</code> es <code>undefined</code>.', 'El botón funciona bien porque el oyente llama <code>producto.total()</code>.'],
    html: `
<button type="button" id="boton">Calcular 2 cafés</button>
<p id="total"></p>`,
    ejecutar(document, console) {
      const producto = {
        precio: 4.5,
        total() {
          return this.precio * 2;
        }
      };

      console.log('Con el objeto:', producto.total());

      const suelto = producto.total;
      console.log('Suelto:', suelto());

      document.getElementById('boton').addEventListener('click', () => {
        document.getElementById('total').textContent = 'Total: $' + producto.total();
      });
      console.warn('Tocá el botón del laboratorio');
    },
  },
  {
    id: 'referencia',
    modulo: '07',
    titulo: 'Referencias: dos nombres, un solo objeto',
    resumen: 'Una variable guarda una <b>referencia</b> al objeto. Asignarla a otra <b>no copia</b> el objeto, y dos objetos con el mismo contenido <b>no son</b> <code>===</code>. <code>const</code> impide <b>reasignar</b>, no modificar.',
    analogia: '🏠 Dos personas con la llave de la <b>misma casa</b>: si una pinta la pared, la otra la ve pintada.',
    observar: ['Al cambiar <code>c.stock</code> también cambia <code>a.stock</code>.', 'El error final es intencional: no se puede reasignar una <code>const</code>.'],
    html: `
<p id="resultado"></p>`,
    ejecutar(document, console) {
      const a = { stock: 10 };
      const b = { stock: 10 };
      const c = a; // no es una copia: es el mismo objeto

      console.log('a === b:', a === b, '· a === c:', a === c);

      c.stock = 99;
      console.log('a.stock:', a.stock, '· b.stock:', b.stock);
      document.getElementById('resultado').textContent = 'a.stock ahora es ' + a.stock;

      a = { stock: 0 }; // ❌ error
    },
  },

  // ───────────────────────── 2 · JSON, desestructuración, spread ─────────────────────────
  {
    id: 'json-texto',
    modulo: '08',
    titulo: 'JSON.stringify: de objeto a texto',
    resumen: '<code>JSON.stringify(objeto)</code> convierte un objeto en un <b>texto</b> para guardarlo o enviarlo. Los <b>métodos</b> y las propiedades <code>undefined</code> <b>se pierden</b>. Con <code>(objeto, null, 2)</code> queda indentado.',
    analogia: '📦 Como desarmar un mueble para enviarlo por correo: viaja plano, y algunas piezas no entran en la caja.',
    observar: ['El texto no tiene <code>total</code> ni <code>nota</code>.', '<code>typeof</code> del resultado es <code>string</code>.'],
    html: `
<pre id="texto"></pre>`,
    ejecutar(document, console) {
      const producto = {
        nombre: 'Café',
        precio: 4.5,
        origen: null,
        nota: undefined,
        total() {
          return this.precio * 2;
        }
      };

      const texto = JSON.stringify(producto);
      console.log(texto);
      console.log(typeof texto);

      document.getElementById('texto').textContent = JSON.stringify(producto, null, 2);
    },
  },
  {
    id: 'json-objeto',
    modulo: '09–10',
    titulo: 'JSON.parse: de texto a objeto',
    resumen: '<code>JSON.parse(texto)</code> convierte el texto de vuelta en un objeto <b>nuevo</b>. El JSON es estricto: claves y textos con <b>comillas dobles</b> y sin comas sobrantes.',
    analogia: '🔧 Volver a armar el mueble: queda igual de forma, pero es <b>otro</b> mueble.',
    observar: ['Escribí en el cuadro y tocá <b>Convertir</b>: probá cambiar el precio.', 'La última línea falla <b>a propósito</b>: usa comillas simples.'],
    html: `
<textarea id="json" rows="2" cols="40">{"nombre":"Café","precio":4.5}</textarea>
<br><button type="button" id="convertir">Convertir</button>
<p id="resultado"></p>`,
    ejecutar(document, console) {
      const caja = document.getElementById('json');

      function convertir() {
        const producto = JSON.parse(caja.value);
        console.log(producto);
        document.getElementById('resultado').textContent = producto.nombre + ' cuesta $' + producto.precio;
      }

      convertir();
      document.getElementById('convertir').addEventListener('click', convertir);

      JSON.parse("{'nombre':'Café'}"); // ❌ error
    },
  },
  {
    id: 'desestructurar',
    modulo: '11',
    titulo: 'Desestructuración: sacar propiedades en variables',
    resumen: '<code>const { nombre, precio } = producto</code> crea variables a partir de propiedades. Se puede <b>renombrar</b> (<code>stock: unidades</code>), dar un <b>valor por defecto</b> y juntar el <b>resto</b> con <code>...</code>.',
    analogia: '🛍️ Como vaciar una bolsa: sacás en la mano lo que necesitás y lo demás queda junto.',
    observar: ['<code>color</code> no existe en el producto y toma el valor por defecto.', 'La función recibe el objeto y extrae los datos en sus parámetros.'],
    html: `
<div id="ficha" class="tarjeta"></div>`,
    css: CSS_TARJETA,
    ejecutar(document, console) {
      const producto = { nombre: 'Café', precio: 4.5, stock: 12, activo: true };

      const { nombre, precio } = producto;
      console.log(nombre, precio);

      const { stock: unidades, color = 'sin color' } = producto;
      console.log(unidades, color);

      const { nombre: titulo, ...resto } = producto;
      console.log(titulo, resto);

      function describir({ nombre, precio }) {
        return nombre + ': $' + precio;
      }
      document.getElementById('ficha').textContent = describir(producto);
    },
  },
  {
    id: 'spread',
    modulo: '12–13',
    titulo: 'Spread y Object.assign: copiar y combinar',
    resumen: '<code>{ ...base, precio: 3.9 }</code> crea un objeto <b>nuevo</b> con todo lo de <code>base</code> y el cambio. Si una clave se repite, <b>gana la última</b>. <code>Object.assign(destino, origen)</code> hace lo mismo pero <b>modifica</b> el destino.',
    analogia: '📋 <i>Spread</i> es fotocopiar un formulario y corregir la copia; <code>Object.assign</code> puede escribir sobre el original.',
    observar: ['Después de crear la oferta, <code>base</code> sigue igual.', '<code>Object.assign(base, …)</code> sí cambia <code>base</code>.'],
    html: `
<p id="base"></p>
<p id="oferta"></p>`,
    ejecutar(document, console) {
      const base = { nombre: 'Café', precio: 4.5 };

      const oferta = { ...base, precio: 3.9 };
      console.log('oferta:', oferta);
      console.log('base:', base);
      document.getElementById('oferta').textContent = 'Oferta: $' + oferta.precio;

      // El orden importa: gana lo último
      console.log({ precio: 1, ...base });

      Object.assign(base, { stock: 12 });
      console.log('base tras assign:', base);
      document.getElementById('base').textContent = 'Base: $' + base.precio + ' · stock ' + base.stock;
    },
  },
  {
    id: 'copias',
    modulo: '14',
    titulo: 'Copia superficial y copia profunda',
    resumen: '<i>Spread</i> copia solo el <b>primer nivel</b>: los objetos de adentro siguen <b>compartidos</b>. <code>structuredClone</code> copia <b>todo</b> (no admite funciones).',
    analogia: '🗄️ Copia superficial: otra carpeta con los <b>mismos</b> sobres adentro. Copia profunda: otra carpeta con sobres fotocopiados.',
    observar: ['Cambiar la ciudad en la copia superficial <b>cambia el original</b>.', 'Con <code>structuredClone</code> ya no.'],
    html: `
<p id="original"></p>`,
    ejecutar(document, console) {
      const pedido = { numero: 101, cliente: { nombre: 'Lucía', ciudad: 'Rosario' } };

      const superficial = { ...pedido };
      superficial.cliente.ciudad = 'Córdoba';
      console.log('Superficial → original:', pedido.cliente.ciudad);

      const profunda = structuredClone(pedido);
      profunda.cliente.ciudad = 'Salta';
      console.log('Profunda → original:', pedido.cliente.ciudad, '· copia:', profunda.cliente.ciudad);

      document.getElementById('original').textContent = 'El pedido original es de ' + pedido.cliente.ciudad;
    },
  },

  // ───────────────────────── 3 · Colecciones y arreglos ─────────────────────────
  {
    id: 'colecciones',
    modulo: '15',
    titulo: 'Cuatro colecciones: ¿cuál elegir?',
    resumen: '<b>Arreglo</b>: lista ordenada, con repetidos. <b>Objeto</b>: ficha con nombres fijos. <b>Set</b>: valores <b>sin repetir</b>. <b>Map</b>: pares clave-valor que cambian.',
    analogia: '🧺 Arreglo = fila en la caja · Objeto = documento de identidad · Set = lista de invitados · Map = agenda telefónica.',
    observar: ['El <code>Set</code> tiene un elemento menos que el arreglo.', 'Cada colección se lee de una forma distinta.'],
    html: `
<ul id="datos"></ul>`,
    ejecutar(document, console) {
      const arreglo = ['Café', 'Té', 'Café'];
      const objeto = { nombre: 'Café', precio: 4.5 };
      const conjunto = new Set(arreglo);
      const mapa = new Map([['Café', 12], ['Té', 0]]);

      console.log(arreglo);
      console.log(objeto);
      console.log(conjunto);
      console.log(mapa);

      const lista = document.getElementById('datos');
      lista.innerHTML = '<li></li><li></li><li></li><li></li>';
      lista.children[0].textContent = 'arreglo[0] = ' + arreglo[0];
      lista.children[1].textContent = 'objeto.precio = ' + objeto.precio;
      lista.children[2].textContent = 'conjunto.has("Té") = ' + conjunto.has('Té');
      lista.children[3].textContent = 'mapa.get("Café") = ' + mapa.get('Café');
    },
  },
  {
    id: 'arreglos',
    modulo: '16',
    titulo: 'Arreglos: leer y recorrer',
    resumen: 'Un arreglo guarda valores en <b>posiciones</b> que empiezan en <code>0</code>; <code>length</code> dice cuántos hay. Se recorre con <code>for</code>, <code>for...of</code> o <code>forEach</code>.',
    analogia: '🚂 Un tren con vagones numerados desde el cero.',
    observar: ['El último elemento está en <code>length - 1</code>.', 'Una posición que no existe da <code>undefined</code>.'],
    html: `
<ol id="pedido"></ol>`,
    ejecutar(document, console) {
      const pedido = ['Café', 'Té', 'Medialuna'];
      console.log(pedido, 'length:', pedido.length);
      console.log('primero:', pedido[0], '· último:', pedido[pedido.length - 1]);
      console.log('posición 10:', pedido[10]);

      for (const producto of pedido) {
        console.log('for...of:', producto);
      }

      const lista = document.getElementById('pedido');
      pedido.forEach(function (producto, indice) {
        const li = document.createElement('li');
        li.textContent = producto + ' (índice ' + indice + ')';
        lista.append(li);
      });
    },
  },
  {
    id: 'modificar',
    modulo: '17–18',
    titulo: 'Agregar, quitar y cortar: push, splice, slice',
    resumen: '<code>push</code>/<code>pop</code> trabajan al <b>final</b>; <code>unshift</code>/<code>shift</code>, al <b>principio</b>. <code>splice</code> quita o inserta en el medio y <b>modifica</b> el arreglo; <code>slice</code> y <code>concat</code> devuelven uno <b>nuevo</b>.',
    analogia: '✂️ <code>splice</code> corta la cinta original; <code>slice</code> saca una foto de un tramo.',
    observar: ['Seguí el arreglo línea por línea en la consola.', 'Los botones agregan y quitan del final.'],
    html: `
<button type="button" id="agregar">+ push</button>
<button type="button" id="quitar">− pop</button>
<p id="estado"></p>`,
    ejecutar(document, console) {
      const items = ['Café', 'Té'];

      items.push('Brownie');        // al final
      items.unshift('Galleta');     // al principio
      console.log(items);

      const tramo = items.slice(1, 3);   // NO modifica
      console.log('slice:', tramo, '· items:', items);

      const quitados = items.splice(1, 1, 'Scone'); // quita 1 e inserta 'Scone'
      console.log('splice quitó:', quitados, '· items:', items);

      const estado = document.getElementById('estado');
      function pintar() {
        estado.textContent = items.join(', ');
      }
      pintar();

      document.getElementById('agregar').addEventListener('click', () => {
        items.push('Alfajor');
        pintar();
        console.log('push →', items);
      });
      document.getElementById('quitar').addEventListener('click', () => {
        console.log('pop quitó:', items.pop());
        pintar();
      });
    },
  },
  {
    id: 'buscar',
    modulo: '19–20',
    titulo: 'Buscar: includes, find, findIndex y filter',
    resumen: '<code>includes</code> e <code>indexOf</code> buscan <b>valores simples</b>. Con objetos se busca con una <b>condición</b>: <code>find</code> (el primero), <code>findIndex</code> (su posición) y <code>filter</code> (todos).',
    analogia: '🔍 <code>find</code> se detiene en el primer libro rojo; <code>filter</code> junta todos los libros rojos.',
    observar: ['Escribí un nombre en el cuadro: la lista se filtra mientras escribís.', 'Si <code>find</code> no encuentra da <code>undefined</code>; <code>findIndex</code>, <code>-1</code>.'],
    html: `
<input id="texto" placeholder="Buscar producto…">
<ul id="lista"></ul>`,
    ejecutar(document, console) {
      const productos = [
        { nombre: 'Café', precio: 4.5, stock: 12 },
        { nombre: 'Té', precio: 3.2, stock: 0 },
        { nombre: 'Galleta', precio: 1.8, stock: 40 }
      ];

      console.log(['Café', 'Té'].includes('Té'), ['Café', 'Té'].indexOf('Scone'));
      console.log('find:', productos.find(p => p.stock === 0));
      console.log('findIndex:', productos.findIndex(p => p.precio > 10));
      console.log('filter:', productos.filter(p => p.stock > 0).length, 'con stock');

      const caja = document.getElementById('texto');
      const lista = document.getElementById('lista');

      function pintar() {
        const buscado = caja.value.toLowerCase();
        const encontrados = productos.filter(p => p.nombre.toLowerCase().includes(buscado));
        lista.innerHTML = '';
        for (const p of encontrados) {
          const li = document.createElement('li');
          li.textContent = p.nombre + ' — $' + p.precio;
          lista.append(li);
        }
      }
      caja.addEventListener('input', pintar);
      pintar();
    },
  },
  {
    id: 'ordenar',
    modulo: '21',
    titulo: 'Ordenar: sort con comparador',
    resumen: '<code>sort()</code> sin comparador ordena <b>como texto</b>. Para números: <code>(a, b) => a - b</code>. Para textos: <code>a.localeCompare(b)</code>. <code>sort</code> y <code>reverse</code> <b>modifican</b> el arreglo: copialo antes con <code>[...]</code>.',
    analogia: '📏 El comparador es el juez: dice quién va primero.',
    observar: ['Sin comparador, <code>100</code> queda antes que <code>9</code>.', 'El arreglo original no cambia porque se ordena una copia.'],
    html: `
<button type="button" id="precio">Por precio</button>
<button type="button" id="nombre">Por nombre</button>
<ul id="lista"></ul>`,
    ejecutar(document, console) {
      const numeros = [10, 9, 1, 100];
      console.log('sort():', [...numeros].sort());
      console.log('a - b:', [...numeros].sort((a, b) => a - b));
      console.log('original:', numeros);

      const productos = [
        { nombre: 'Café', precio: 4.5 },
        { nombre: 'Té', precio: 3.2 },
        { nombre: 'Galleta', precio: 1.8 }
      ];
      const lista = document.getElementById('lista');

      function pintar(arreglo) {
        lista.innerHTML = '';
        for (const p of arreglo) {
          const li = document.createElement('li');
          li.textContent = p.nombre + ' — $' + p.precio;
          lista.append(li);
        }
      }
      pintar(productos);

      document.getElementById('precio').addEventListener('click', () => {
        pintar([...productos].sort((a, b) => a.precio - b.precio));
      });
      document.getElementById('nombre').addEventListener('click', () => {
        pintar([...productos].sort((a, b) => a.nombre.localeCompare(b.nombre)));
      });
    },
  },

  // ───────────────────────── 4 · Set, Map, FormData ─────────────────────────
  {
    id: 'set',
    modulo: '22',
    titulo: 'Set: valores sin repetir',
    resumen: 'Un <code>Set</code> guarda cada valor <b>una sola vez</b>. Tiene <code>add</code>, <code>has</code>, <code>delete</code> y <code>size</code>. <code>[...conjunto]</code> lo convierte en arreglo.',
    analogia: '🎟️ La lista de invitados: anotar dos veces a la misma persona no agrega otra silla.',
    observar: ['Agregar «Café» otra vez no cambia el <code>size</code>.', 'Probá el botón con un producto repetido y con uno nuevo.'],
    html: `
<input id="nuevo" value="Café">
<button type="button" id="agregar">Agregar</button>
<p id="estado"></p>`,
    ejecutar(document, console) {
      const ventas = ['Café', 'Té', 'Café', 'Té', 'Café'];
      const unicos = new Set(ventas);
      console.log(unicos, 'size:', unicos.size);
      console.log('¿Hay Té?', unicos.has('Té'));

      const estado = document.getElementById('estado');
      function pintar() {
        estado.textContent = unicos.size + ' distintos: ' + [...unicos].join(', ');
      }
      pintar();

      document.getElementById('agregar').addEventListener('click', () => {
        unicos.add(document.getElementById('nuevo').value);
        pintar();
        console.log(unicos);
      });
    },
  },
  {
    id: 'map',
    modulo: '23',
    titulo: 'Map: clave y valor para contar',
    resumen: 'Un <code>Map</code> asocia una <b>clave</b> con un <b>valor</b>: <code>set</code>, <code>get</code>, <code>has</code>, <code>delete</code>, <code>size</code>. Para <b>contar</b>: <code>conteo.set(v, (conteo.get(v) || 0) + 1)</code>.',
    analogia: '🧮 Una pizarra de ventas: cada producto tiene su renglón con un número que va subiendo.',
    observar: ['Cada botón suma una venta.', '<code>get</code> de una clave que no está da <code>undefined</code>; por eso el <code>|| 0</code>.'],
    html: `
<button type="button" class="vender">Café</button>
<button type="button" class="vender">Té</button>
<button type="button" class="vender">Galleta</button>
<ul id="conteo"></ul>`,
    ejecutar(document, console) {
      const conteo = new Map();
      const lista = document.getElementById('conteo');

      function vender(producto) {
        conteo.set(producto, (conteo.get(producto) || 0) + 1);

        lista.innerHTML = '';
        for (const [nombre, cantidad] of conteo) {
          const li = document.createElement('li');
          li.textContent = nombre + ': ' + cantidad;
          lista.append(li);
        }
        console.log(conteo);
      }

      vender('Café');
      vender('Té');
      vender('Café');
      console.log('get("Scone"):', conteo.get('Scone'));

      for (const boton of document.querySelectorAll('.vender')) {
        boton.addEventListener('click', () => vender(boton.textContent));
      }
    },
  },
  {
    id: 'formdata',
    modulo: '24',
    titulo: 'FormData: leer un formulario entero',
    resumen: '<code>new FormData(formulario)</code> reúne todos los campos <b>con <code>name</code></b>. <code>datos.get("campo")</code> devuelve siempre <b>texto</b>, y <code>Object.fromEntries(datos)</code> arma un objeto.',
    analogia: '📝 En vez de copiar casillero por casillero, entregás el formulario completo.',
    observar: ['El campo sin <code>name</code> no aparece.', 'Cambiá los datos y tocá <b>Leer</b>. <code>cantidad</code> es texto: hay que usar <code>Number</code>.'],
    html: `
<form id="pedido">
  <input name="producto" value="Café">
  <input name="cantidad" type="number" value="3">
  <select name="tamano">
    <option>chico</option>
    <option selected>grande</option>
  </select>
  <input value="sin name">
  <button type="button" id="leer">Leer</button>
</form>
<p id="resumen"></p>`,
    ejecutar(document, console) {
      function leer() {
        const datos = new FormData(document.getElementById('pedido'));

        for (const [campo, valor] of datos) {
          console.log(campo, '=', valor);
        }

        const pedido = Object.fromEntries(datos);
        console.log(pedido, typeof pedido.cantidad);
        document.getElementById('resumen').textContent =
          pedido.cantidad + ' × ' + pedido.producto + ' = $' + Number(pedido.cantidad) * 4.5;
      }

      document.getElementById('leer').addEventListener('click', leer);
      leer();
    },
  },

  // ───────────────────────── 5 · Integrador ─────────────────────────
  {
    id: 'integrador',
    modulo: '25',
    titulo: 'Todo junto: el inventario de Aroma',
    resumen: 'Un arreglo de <b>objetos</b> guarda el inventario, un <b>Map</b> cuenta las ventas, <code>find</code> busca el producto, la <b>desestructuración</b> saca el precio y <code>JSON.stringify</code> deja el resultado listo para guardar.',
    analogia: '🧩 Cada colección hace lo que mejor sabe.',
    observar: ['Vendé productos con los botones y mirá cómo cambian el stock y lo recaudado.', 'Cuando el stock llega a 0 no se puede vender más.'],
    html: `
<table>
  <tbody id="inventario"></tbody>
</table>
<p id="recaudado"></p>`,
    css: `
table {
  border-collapse: collapse;
}
td {
  padding: 4px 10px;
  border: 1px solid #cbd5e1;
}`,
    ejecutar(document, console) {
      const productos = [
        { nombre: 'Café', precio: 4.5, stock: 3 },
        { nombre: 'Té', precio: 3.2, stock: 1 },
        { nombre: 'Galleta', precio: 1.8, stock: 5 }
      ];
      const conteo = new Map();
      const cuerpo = document.getElementById('inventario');

      function pintar() {
        cuerpo.innerHTML = '';
        for (const { nombre, precio, stock } of productos) {
          const fila = document.createElement('tr');
          fila.innerHTML = '<td></td><td></td><td></td><td><button>Vender</button></td>';
          fila.children[0].textContent = nombre;
          fila.children[1].textContent = '$' + precio;
          fila.children[2].textContent = 'stock ' + stock;
          fila.querySelector('button').addEventListener('click', () => vender(nombre));
          cuerpo.append(fila);
        }

        let total = 0;
        for (const [nombre, cantidad] of conteo) {
          const { precio } = productos.find(p => p.nombre === nombre);
          total += precio * cantidad;
        }
        document.getElementById('recaudado').textContent = 'Recaudado: $' + total.toFixed(2);
      }

      function vender(nombre) {
        const producto = productos.find(p => p.nombre === nombre);
        if (producto.stock === 0) {
          console.warn('Sin stock de ' + nombre);
          return;
        }
        producto.stock--;
        conteo.set(nombre, (conteo.get(nombre) || 0) + 1);
        pintar();
        console.log(JSON.stringify(producto), conteo);
      }

      pintar();
      vender('Café');
    },
  },
];
