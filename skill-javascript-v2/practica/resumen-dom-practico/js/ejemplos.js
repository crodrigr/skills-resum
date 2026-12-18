// Los ejemplos del resumen. Cada uno tiene:
//   html     → el HTML de la mini-página (laboratorio) sobre la que trabaja el código
//   ejecutar → el código que se MUESTRA y se EJECUTA (es la misma función)
//   document → la mini-página del laboratorio (cada ejemplo tiene la suya, dentro de un <iframe>),
//              así que el código se escribe igual que en tu propia página
//   console  → la consola del ejemplo (se ve en el panel negro y también en la consola del navegador)

const EJEMPLOS = [
  {
    id: 'arbol',
    modulo: '01',
    titulo: 'El DOM es un árbol',
    resumen: 'El navegador convierte el HTML en un <b>árbol de nodos</b>: cada etiqueta es un nodo con <b>padre</b>, <b>hijos</b> y <b>hermanos</b>. JavaScript lo recorre y lo modifica a través del objeto <code>document</code>.',
    analogia: '🌳 Como un árbol genealógico: cada elemento tiene un padre, puede tener hijos y hermanos. Desde cualquiera podés llegar a los demás.',
    observar: ['Cada línea dice a quién llegó el código.', 'El árbol de este laboratorio: <code>div → (h4, ul → (li, li, li))</code>.'],
    html: `
<div id="arbol-demo">
  <h4>Café Aroma</h4>
  <ul>
    <li>Café</li>
    <li>Té</li>
    <li>Galleta</li>
  </ul>
</div>`,
    ejecutar(document, console) {
      const raiz = document.getElementById('arbol-demo');
      console.log('raíz: <' + raiz.nodeName.toLowerCase() + '>');

      const lista = raiz.querySelector('ul');
      console.log('hijo de la raíz: <' + lista.nodeName.toLowerCase() + '> con ' + lista.children.length + ' elementos');
      console.log('primer hijo de la lista: ' + lista.firstElementChild.textContent);
      console.log('padre de la lista: <' + lista.parentElement.nodeName.toLowerCase() + ' id="' + lista.parentElement.id + '">');
      console.log('hermano siguiente del título: <' + raiz.querySelector('h4').nextElementSibling.nodeName.toLowerCase() + '>');
    },
  },
  {
    id: 'script-al-final',
    modulo: '02',
    titulo: 'El script va al final del body',
    resumen: 'El navegador lee el HTML <b>de arriba hacia abajo</b>. Si el <code>&lt;script&gt;</code> corre antes de que exista un elemento, <code>getElementById</code> devuelve <code>null</code> y el código falla. Por eso el script va <b>al final del <code>&lt;body&gt;</code></b>.',
    analogia: '🍳 Como cocinar: no podés freír el huevo antes de comprarlo. Primero el HTML (los ingredientes), después el script (la receta).',
    observar: ['Buscar algo que todavía no existe da <code>null</code> (no es un error por sí solo).', 'El error aparece <b>al usar</b> ese <code>null</code>: <code>Cannot set properties of null</code>.'],
    html: `
<p id="mensaje">Estoy en la página desde el principio.</p>`,
    ejecutar(document, console) {
      // Caso 1: el elemento NO existe todavía (como si el script corriera muy temprano)
      const antes = document.getElementById('todavia-no-existe');
      console.warn('Buscar algo que no existe → ' + antes);
      try {
        antes.textContent = 'Hola';
      } catch (error) {
        console.error('Error: ' + error.message);
      }

      // Caso 2: el elemento sí existe (script al final del body)
      const despues = document.getElementById('mensaje');
      despues.textContent = '¡Ahora sí lo encontré y lo cambié!';
      console.log('Encontrado: <' + despues.nodeName.toLowerCase() + '>');
    },
  },
  {
    id: 'por-id',
    modulo: '03',
    titulo: 'getElementById: un elemento por su id',
    resumen: '<code>document.getElementById("id")</code> devuelve <b>un solo elemento</b> o <code>null</code> si no existe. Es la búsqueda más directa y rápida. El id <b>no lleva #</b>.',
    analogia: '🪪 Como buscar a una persona por su número de cédula: es único, así que encuentras a una sola.',
    observar: ['Con <code>textContent</code> se lee y se cambia el texto.', 'Un id inexistente da <code>null</code>: siempre conviene comprobarlo antes de usarlo.'],
    html: `
<h4 id="titulo">Menú de hoy</h4>
<p id="precio">Café: $4.5</p>`,
    ejecutar(document, console) {
      const titulo = document.getElementById('titulo');
      console.log('Texto actual: ' + titulo.textContent);

      titulo.textContent = 'Menú del viernes';
      console.log('Texto nuevo: ' + titulo.textContent);

      const precio = document.getElementById('precio');
      precio.textContent = 'Café: $5';

      const fantasma = document.getElementById('no-existe');
      if (fantasma === null) {
        console.warn('getElementById("no-existe") → null: no hay nada que modificar');
      }
    },
  },
  {
    id: 'clase-etiqueta',
    modulo: '04–05',
    titulo: 'getElementsByClassName y getElementsByTagName',
    resumen: 'Buscan <b>varios</b> elementos por su <b>clase</b> o por su <b>etiqueta</b>. Devuelven una <b>colección</b> (<code>HTMLCollection</code>) que se lee con <code>[0]</code>, <code>[1]</code>… y tiene <code>length</code>. Si no hay coincidencias, la colección está <b>vacía</b> (no es <code>null</code>).',
    analogia: '📚 Como pedir en la biblioteca «todos los libros de cocina»: te traen una pila (que puede estar vacía).',
    observar: ['La clase se escribe <b>sin punto</b>: <code>"plato"</code>, no <code>".plato"</code>.', 'El primer elemento es <code>[0]</code>.'],
    html: `
<ul>
  <li class="plato">Café</li>
  <li class="plato">Té</li>
  <li class="bebida">Jugo</li>
</ul>
<p class="plato">Un párrafo con la misma clase</p>`,
    ejecutar(document, console) {
      const platos = document.getElementsByClassName('plato');
      console.log('Elementos con clase "plato": ' + platos.length + ' (' + platos.constructor.name + ')');
      console.log('El primero (platos[0]): ' + platos[0].textContent);

      const items = document.getElementsByTagName('li');
      console.log('Etiquetas <li>: ' + items.length);

      const vacios = document.getElementsByClassName('no-existe');
      console.warn('Clase inexistente → length ' + vacios.length + ' (colección vacía, no null)');

      platos[0].textContent = 'Café con leche';
    },
  },
  {
    id: 'query-selector',
    modulo: '06–07',
    titulo: 'querySelector y querySelectorAll: con selectores CSS',
    resumen: 'Usan los <b>mismos selectores que escribís en CSS</b> (<code>#id</code>, <code>.clase</code>, <code>etiqueta</code>, <code>ul &gt; li</code>…). <code>querySelector</code> devuelve el <b>primero</b> que coincide (o <code>null</code>); <code>querySelectorAll</code> devuelve <b>todos</b> (<code>NodeList</code>, vacía si no hay).',
    analogia: '🔍 Como el buscador de una tienda: escribís el criterio («zapatos rojos») y te muestra el primero o todos.',
    observar: ['Un solo método sirve para ids, clases y combinaciones.', 'Sin coincidencias: <code>querySelector</code> da <code>null</code> y <code>querySelectorAll</code> una lista vacía.'],
    html: `
<ul class="menu">
  <li class="plato destacado">Café</li>
  <li class="plato">Té</li>
  <li class="plato">Galleta</li>
</ul>`,
    css: `
.destacado {
  background: #fef3c7;
  outline: 2px solid #f59e0b;
}`,
    ejecutar(document, console) {
      const primero = document.querySelector('.plato');
      console.log('querySelector(".plato") → ' + primero.textContent + ' (solo el primero)');

      const destacado = document.querySelector('.plato.destacado');
      console.log('querySelector(".plato.destacado") → ' + destacado.textContent);

      const ultimo = document.querySelector('ul > li:last-child');
      console.log('querySelector("ul > li:last-child") → ' + ultimo.textContent);

      const todos = document.querySelectorAll('.plato');
      console.log('querySelectorAll(".plato") → ' + todos.length + ' elementos (' + todos.constructor.name + '):');
      for (const plato of todos) {
        console.log('   · ' + plato.textContent);
      }

      const ninguno = document.querySelector('.nada');
      console.warn('querySelector(".nada") → ' + ninguno);
      console.warn('querySelectorAll(".nada").length → ' + document.querySelectorAll('.nada').length + ' (lista vacía)');
    },
  },
  {
    id: 'viva-estatica',
    modulo: '08',
    titulo: 'Colección viva y colección estática',
    resumen: '<code>getElementsBy…</code> devuelve una colección <b>viva</b>: se actualiza sola si la página cambia. <code>querySelectorAll</code> devuelve una colección <b>estática</b>: es una <b>foto</b> del momento en que la pediste.',
    analogia: '📺 Una colección viva es una transmisión en directo; una estática es una fotografía.',
    observar: ['Las dos empiezan con 2 elementos.', 'Después de agregar un <code>&lt;li&gt;</code>, la viva dice 3 y la estática sigue en 2.'],
    html: `
<ul>
  <li>Uno</li>
  <li>Dos</li>
</ul>`,
    ejecutar(document, console) {
      const viva = document.getElementsByTagName('li');
      const estatica = document.querySelectorAll('li');
      console.log('Antes → viva: ' + viva.length + ' · estática: ' + estatica.length);

      document.querySelector('ul').innerHTML += '<li>Tres (agregado)</li>';

      console.log('Después → viva: ' + viva.length + ' · estática: ' + estatica.length);
      console.warn('La viva "vio" el cambio; la estática sigue con su foto vieja.');
    },
  },
  {
    id: 'recorrer',
    modulo: '09–10',
    titulo: 'Recorrer colecciones',
    resumen: 'Una colección se recorre con <code>for…of</code> (sirve para las dos) o con un <code>for</code> clásico y el índice. <code>forEach</code> existe en <code>NodeList</code> pero <b>no</b> en <code>HTMLCollection</code>. (Cuál método de búsqueda elegir está en la chuleta del final.)',
    analogia: '📋 Como pasar lista en clase: nombrás a cada estudiante, uno por uno, de principio a fin.',
    observar: ['Cada <code>&lt;li&gt;</code> recibe un número delante.', 'Fijate qué colección tiene <code>forEach</code> y cuál no.'],
    html: `
<ul>
  <li>Café</li>
  <li>Té</li>
  <li>Galleta</li>
</ul>`,
    ejecutar(document, console) {
      const items = document.querySelectorAll('li');

      let numero = 1;
      for (const item of items) {
        item.textContent = numero + '. ' + item.textContent;
        numero++;
      }
      console.log('for…of recorrió ' + items.length + ' elementos');

      const viva = document.getElementsByTagName('li');
      for (let i = 0; i < viva.length; i++) {
        console.log('viva[' + i + '] → ' + viva[i].textContent);
      }

      console.warn('NodeList.forEach: ' + typeof items.forEach + ' · HTMLCollection.forEach: ' + typeof viva.forEach);
    },
  },
  {
    id: 'modificar-uno',
    modulo: '06',
    titulo: 'Modificar un elemento seleccionado',
    resumen: 'Buscar es solo la mitad: lo útil es <b>modificar</b> lo que se encontró. Con <code>querySelector</code> obtenés <b>un</b> elemento y sobre él cambiás el texto (<code>textContent</code>), las clases (<code>classList</code>) y los atributos (<code>setAttribute</code>). El selector puede ser un id, una clase, un <b>atributo</b> (<code>[data-categoria="postre"]</code>) o una <b>posición</b> (<code>:last-child</code>).',
    analogia: '🎯 Como señalar con un láser a una sola persona en una sala y decirle algo: primero apuntás (selector), después actuás (modificar).',
    observar: ['Cada bloque usa un <b>tipo de selector</b> distinto y modifica algo distinto.', 'Si el selector no encuentra nada, devuelve <code>null</code> y no hay nada que modificar.'],
    html: `
<ul>
  <li class="plato" data-categoria="bebida">Café</li>
  <li class="plato" data-categoria="postre">Flan</li>
  <li class="plato" data-categoria="bebida">Té</li>
</ul>
<p id="mensaje">Elegí un plato</p>`,
    css: `
.destacado {
  background: #fef3c7;
  outline: 2px solid #f59e0b;
}

.agotado {
  opacity: 0.5;
  text-decoration: line-through;
}`,
    ejecutar(document, console) {
      // 1. Por id → cambiar el texto
      const mensaje = document.querySelector('#mensaje');
      mensaje.textContent = 'Menú actualizado';
      console.log('#mensaje → ' + mensaje.textContent);

      // 2. Por clase (el primero que coincide) → agregar una clase
      const primero = document.querySelector('.plato');
      primero.classList.add('destacado');
      console.log('.plato → ' + primero.textContent + ' · clases: ' + primero.className);

      // 3. Por atributo → cambiar el texto
      const postre = document.querySelector('[data-categoria="postre"]');
      postre.textContent = 'Flan de caramelo';
      console.log('[data-categoria="postre"] → ' + postre.textContent);

      // 4. Por posición → clase y atributo
      const ultimo = document.querySelector('li:last-child');
      ultimo.classList.add('agotado');
      ultimo.setAttribute('title', 'Agotado por hoy');
      console.log('li:last-child → ' + ultimo.textContent + ' · title: ' + ultimo.getAttribute('title'));

      // 5. Si no existe, devuelve null: hay que comprobarlo
      const inexistente = document.querySelector('.postre-nuevo');
      if (inexistente === null) {
        console.warn('.postre-nuevo → null: no se modifica nada');
      }
    },
  },
  {
    id: 'modificar-varios',
    modulo: '07',
    titulo: 'Modificar varios elementos seleccionados',
    resumen: '<code>querySelectorAll</code> devuelve <b>todos</b> los que coinciden. Para modificarlos se <b>recorre</b> la lista con <code>for…of</code> y se aplica el mismo cambio a cada uno. Se puede <b>filtrar</b> con el selector (<code>[data-categoria="bebida"]</code>) o con un <code>if</code> que lea un atributo, y juntar varios selectores con una <b>coma</b>.',
    analogia: '📣 Como un profesor que dice «los de la fila 2, levanten la mano»: elige un grupo y todos hacen lo mismo.',
    observar: ['Los números, los colores y los tachados se aplican a <b>varios</b> elementos a la vez.', 'La consola cuenta cuántos elementos tocó cada selector.'],
    html: `
<ul>
  <li class="plato" data-categoria="bebida" data-stock="5">Café</li>
  <li class="plato" data-categoria="postre" data-stock="0">Flan</li>
  <li class="plato" data-categoria="bebida" data-stock="2">Té</li>
  <li class="plato" data-categoria="postre" data-stock="8">Torta</li>
</ul>`,
    css: `
.bebida {
  color: #0f766e;
  font-weight: bold;
}

.agotado {
  opacity: 0.5;
  text-decoration: line-through;
}

.destacado {
  background: #fef3c7;
  outline: 2px solid #f59e0b;
}`,
    ejecutar(document, console) {
      // 1. Todos los .plato → numerarlos
      const platos = document.querySelectorAll('.plato');
      console.log('Platos encontrados: ' + platos.length);
      let numero = 1;
      for (const plato of platos) {
        plato.textContent = numero + '. ' + plato.textContent;
        numero++;
      }

      // 2. Solo las bebidas (selector de atributo) → agregar una clase
      const bebidas = document.querySelectorAll('[data-categoria="bebida"]');
      for (const bebida of bebidas) {
        bebida.classList.add('bebida');
      }
      console.log('Bebidas marcadas: ' + bebidas.length);

      // 3. Según una condición: se lee un atributo de cada uno
      for (const plato of platos) {
        if (Number(plato.getAttribute('data-stock')) === 0) {
          plato.classList.add('agotado');
          console.warn(plato.textContent + ' está agotado');
        }
      }

      // 4. Dos selectores a la vez (separados por coma)
      const extremos = document.querySelectorAll('li:first-child, li:last-child');
      for (const extremo of extremos) {
        extremo.classList.add('destacado');
      }
      console.log('Primero y último destacados: ' + extremos.length);

      // 5. A todos: escribir un atributo con el stock
      for (const plato of platos) {
        plato.setAttribute('title', 'Stock: ' + plato.getAttribute('data-stock'));
      }
      console.log('title del segundo plato: ' + platos[1].getAttribute('title'));
    },
  },
  {
    id: 'atributos',
    modulo: '11–14',
    titulo: 'Atributos: leer, cambiar, quitar y alternar',
    resumen: 'Los atributos son lo que escribís dentro de la etiqueta (<code>href</code>, <code>src</code>, <code>disabled</code>…). Se manejan con <code>getAttribute</code>, <code>setAttribute</code>, <code>hasAttribute</code>, <code>removeAttribute</code>, <code>toggleAttribute</code> y <code>getAttributeNames</code>. Los <b>booleanos</b> (como <code>disabled</code>) valen por <b>estar o no estar</b>, no por su valor.',
    analogia: '🏷️ Son las etiquetas que le pegás a un objeto: «frágil», «de oferta»… Las podés leer, cambiar o despegar.',
    observar: ['El botón pasa a deshabilitarse con <code>toggleAttribute</code>.', '<code>disabled="false"</code> <b>también</b> deshabilita: importa que el atributo esté.'],
    html: `
<a id="enlace" href="pagina-uno.html" target="_blank">Ir a otra página</a>
<button id="boton" type="button">Comprar</button>`,
    ejecutar(document, console) {
      const enlace = document.getElementById('enlace');
      console.log('getAttribute("href"): ' + enlace.getAttribute('href'));
      console.log('getAttributeNames(): ' + enlace.getAttributeNames().join(', '));

      enlace.setAttribute('href', 'pagina-dos.html');
      console.log('Tras setAttribute → ' + enlace.getAttribute('href'));

      console.log('hasAttribute("target"): ' + enlace.hasAttribute('target'));
      enlace.removeAttribute('target');
      console.log('Tras removeAttribute → hasAttribute("target"): ' + enlace.hasAttribute('target'));

      const boton = document.getElementById('boton');
      boton.toggleAttribute('disabled');
      console.log('toggleAttribute("disabled") → botón deshabilitado: ' + boton.disabled);

      boton.setAttribute('disabled', 'false');
      console.warn('setAttribute("disabled", "false") → sigue deshabilitado: ' + boton.disabled);

      boton.removeAttribute('disabled');
      console.log('removeAttribute("disabled") → deshabilitado: ' + boton.disabled);
    },
  },
  {
    id: 'class-list',
    modulo: '15–21',
    titulo: 'classList: cambiar el aspecto con clases CSS',
    resumen: 'La forma <b>correcta</b> de cambiar estilos desde JavaScript: definí las clases en CSS y desde JS solo las <b>agregás</b> o <b>quitás</b> con <code>classList</code>: <code>add</code>, <code>remove</code>, <code>toggle</code>, <code>contains</code> y <code>replace</code>.',
    analogia: '👕 Como cambiarle la ropa a un muñeco: el vestuario (CSS) ya existe; vos solo elegís cuál ponerle.',
    observar: ['La tarjeta cambia de aspecto con cada paso.', '<code>toggle</code> pone la clase si no está y la saca si está; con una condición (<code>toggle("x", true)</code>) la fuerza.'],
    html: `
<p id="tarjeta" class="tarjeta">Producto de prueba</p>`,
    css: `
.tarjeta {
  padding: 10px;
  border-radius: 8px;
  background: #e5e7eb;
}

.destacado {
  background: #fef3c7;
  outline: 2px solid #f59e0b;
}

.agotado {
  opacity: 0.5;
  text-decoration: line-through;
}

.oferta {
  color: #b91c1c;
  font-weight: bold;
}`,
    ejecutar(document, console) {
      const tarjeta = document.getElementById('tarjeta');
      console.log('Clases iniciales: "' + tarjeta.className + '"');

      tarjeta.classList.add('destacado');
      console.log('add("destacado") → "' + tarjeta.className + '"');

      console.log('contains("destacado"): ' + tarjeta.classList.contains('destacado'));

      tarjeta.classList.toggle('oferta');
      console.log('toggle("oferta") → "' + tarjeta.className + '"');

      tarjeta.classList.replace('destacado', 'agotado');
      console.log('replace("destacado", "agotado") → "' + tarjeta.className + '"');

      tarjeta.classList.toggle('oferta', false);
      console.warn('toggle("oferta", false) → "' + tarjeta.className + '" (forzó quitarla)');

      tarjeta.classList.add('destacado');
      console.log('item(0): "' + tarjeta.classList.item(0) + '" · length: ' + tarjeta.classList.length);

      tarjeta.classList.remove('agotado');
      console.log('remove("agotado") → "' + tarjeta.className + '"');
    },
  },
  {
    id: 'texto',
    modulo: '22–23',
    titulo: 'Texto: textContent, innerText y outerText',
    resumen: '<code>textContent</code> lee y escribe <b>todo el texto</b> del elemento, incluso el oculto, y siempre lo trata como <b>texto</b> (no como HTML). <code>innerText</code> lee solo lo que se <b>ve</b>. <code>outerText</code> al escribir <b>reemplaza el elemento entero</b>. <code>nodeName</code> dice la etiqueta.',
    analogia: '📄 textContent es «todo lo que está escrito en el papel»; innerText es «lo que se alcanza a leer a simple vista».',
    observar: ['La palabra «oculto» aparece en <code>textContent</code> pero no en <code>innerText</code>.', 'Al asignar <code>"&lt;b&gt;x&lt;/b&gt;"</code> a <code>textContent</code> se ve literalmente, sin negrita.'],
    html: `
<div id="caja">Hola <b>mundo</b> <span style="display:none">oculto</span></div>
<p id="nota">Esta nota será reemplazada</p>`,
    ejecutar(document, console) {
      const caja = document.getElementById('caja');
      console.log('nodeName: ' + caja.nodeName);
      console.log('textContent: ' + JSON.stringify(caja.textContent));
      console.warn('innerText:   ' + JSON.stringify(caja.innerText));

      caja.textContent = 'Texto <b>literal</b>, sin negrita';
      console.log('Tras asignar textContent, el HTML interno es: ' + caja.innerHTML);

      const nota = document.getElementById('nota');
      nota.outerText = 'Ya no soy un <p>: me reemplazó un texto';
      console.warn('¿Existe todavía #nota? ' + document.getElementById('nota'));
    },
  },
  {
    id: 'html',
    modulo: '24–25',
    titulo: 'innerHTML y outerHTML: leer y escribir HTML',
    resumen: '<code>innerHTML</code> lee o reemplaza el <b>HTML de adentro</b> del elemento. <code>outerHTML</code> incluye <b>también la propia etiqueta</b>. Con ellos podés construir pedazos de página a partir de un texto.',
    analogia: '📦 innerHTML es el contenido de la caja; outerHTML es la caja con todo lo que lleva.',
    observar: ['La diferencia entre las dos lecturas es la etiqueta <code>&lt;ul&gt;</code> externa.', 'Asignar <code>innerHTML</code> <b>reemplaza</b> lo que había.'],
    html: `
<ul id="lista">
  <li>Café</li>
  <li>Té</li>
</ul>`,
    ejecutar(document, console) {
      const lista = document.getElementById('lista');
      console.log('innerHTML:  ' + lista.innerHTML);
      console.warn('outerHTML:  ' + lista.outerHTML);

      const productos = ['Galleta', 'Medialuna', 'Jugo'];
      let html = '';
      for (const producto of productos) {
        html += '<li>' + producto + '</li>';
      }
      lista.innerHTML = html;
      console.log('Tras asignar innerHTML → ' + lista.innerHTML);
    },
  },
  {
    id: 'seguridad',
    modulo: '26–27',
    titulo: 'El riesgo de innerHTML y cómo evitarlo',
    resumen: 'Si metés con <code>innerHTML</code> un texto que escribió <b>otra persona</b>, el navegador lo interpreta como HTML y puede <b>ejecutar su código</b> (ataque XSS). La regla: <b>datos de personas → <code>textContent</code></b>. Si de verdad necesitás HTML, <code>setHTML()</code> lo limpia (aún no está en todos los navegadores).',
    analogia: '🧪 innerHTML es como beber lo que te dé cualquiera sin mirar; textContent es mirarlo detrás de un vidrio: lo ves, pero no te afecta.',
    observar: ['La primera caja ejecuta el código escondido en el «comentario».', 'La segunda lo muestra como texto inofensivo; la tercera lo limpia (si el navegador tiene <code>setHTML</code>).'],
    html: `
<p id="aviso">Sin incidentes</p>
<div class="par-lab">
  <div>
    <small>innerHTML</small>
    <div id="caja-a" class="caja-lab"></div>
  </div>
  <div>
    <small>textContent</small>
    <div id="caja-b" class="caja-lab"></div>
  </div>
  <div>
    <small>setHTML</small>
    <div id="caja-c" class="caja-lab"></div>
  </div>
</div>`,
    css: `
.par-lab {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.caja-lab {
  min-height: 34px;
  padding: 6px;
  border: 1px solid #ddd;
  background: #fff;
  font-size: 13px;
  overflow-wrap: anywhere;
}

#aviso {
  font-weight: bold;
}`,
    ejecutar(document, console) {
      // Un "comentario" malicioso que escribió otra persona
      const comentario = `<b>Hola</b> <img src="data:," onerror="document.getElementById('aviso').textContent = '⚠️ ¡Se ejecutó código del usuario!'">`;

      document.getElementById('caja-a').innerHTML = comentario; // ❌ peligroso
      document.getElementById('caja-b').textContent = comentario; // ✅ seguro

      const cajaC = document.getElementById('caja-c');
      if (typeof cajaC.setHTML === 'function') {
        cajaC.setHTML(comentario); // ✅ conserva <b>, quita lo peligroso
        console.log('setHTML disponible: conservó la negrita y quitó el onerror');
      } else {
        cajaC.textContent = comentario; // plan B
        console.warn('Este navegador no tiene setHTML: se usó textContent como plan B');
      }
      console.error('innerHTML con datos ajenos = código ajeno ejecutándose');
    },
  },
  {
    id: 'integrador',
    modulo: '28',
    titulo: 'Todo junto: un menú con vida',
    resumen: 'Se combinan las piezas del módulo: <b>buscar</b> (<code>querySelectorAll</code>), <b>atributos</b> (<code>data-precio</code>), <b>clases</b> (<code>classList.toggle</code>) y <b>texto</b> (<code>textContent</code>). Los clics usan <code>addEventListener</code>, que se estudia a fondo en el módulo 08.',
    analogia: '🧩 Cada método es una pieza de LEGO; este ejemplo es la primera construcción armada con varias.',
    observar: ['Después de tocar <b>▶ Ejecutar</b>, hacé clic en los productos del laboratorio.', 'El contador y el total se recalculan en cada clic.'],
    html: `
<ul id="menu">
  <li data-precio="4.5">Café</li>
  <li data-precio="3.2">Té</li>
  <li data-precio="1.8">Galleta</li>
  <li data-precio="2.2">Medialuna</li>
</ul>
<p>Destacados: <b id="contador">0</b> · Total: $<b id="total">0</b></p>`,
    css: `
li {
  cursor: pointer;
}

.destacado {
  background: #fef3c7;
  outline: 2px solid #f59e0b;
}`,
    ejecutar(document, console) {
      const productos = document.querySelectorAll('li');
      const contador = document.getElementById('contador');
      const total = document.getElementById('total');

      for (const producto of productos) {
        producto.setAttribute('title', 'Precio: $' + producto.getAttribute('data-precio'));

        producto.addEventListener('click', () => {
          producto.classList.toggle('destacado');

          const marcados = document.querySelectorAll('.destacado');
          let suma = 0;
          for (const marcado of marcados) {
            suma += Number(marcado.getAttribute('data-precio'));
          }
          contador.textContent = marcados.length;
          total.textContent = suma.toFixed(2);
          console.log(producto.textContent + ' → ' + (producto.classList.contains('destacado') ? 'destacado' : 'normal') + ' · total $' + suma.toFixed(2));
        });
      }
      console.log('Listo: ' + productos.length + ' productos preparados. ¡Hacé clic en ellos!');
    },
  },
];
