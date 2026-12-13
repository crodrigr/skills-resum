// Los ejemplos del resumen del módulo 07. Cada uno tiene:
//   html     → el HTML de la mini-página (laboratorio) sobre la que trabaja el código
//   css      → (opcional) el CSS de esa mini-página
//   ejecutar → el código que se MUESTRA y se EJECUTA (es la misma función)
//   document → la mini-página del laboratorio (cada ejemplo tiene la suya, dentro de un <iframe>),
//              así que el código se escribe igual que en tu propia página
//   console  → la consola del ejemplo (se ve en el panel negro y también en la consola del navegador)
//   espacios → (opcional) true: el HTML se inserta tal cual, con sus saltos de línea y sangría

const EJEMPLOS = [
  // ───────────────────────── 1 · Administración de nodos ─────────────────────────
  {
    id: 'crear',
    modulo: '01–02',
    titulo: 'Crear un elemento y agregarlo a la página',
    resumen: '<code>document.createElement("li")</code> crea un elemento <b>en memoria</b>: todavía no se ve. Hay que <b>agregarlo</b> con <code>append</code> para que aparezca. <code>document.createTextNode("…")</code> crea un <b>nodo de texto</b> suelto.',
    analogia: '🧱 Como fabricar un ladrillo en el taller: existe, pero no es parte de la pared hasta que lo colocás.',
    observar: ['Después de <code>createElement</code> el <code>&lt;li&gt;</code> <b>no está</b> en el menú.', 'Solo después de <code>append</code> aparece en el laboratorio.'],
    html: `
<ul id="menu">
  <li>Café</li>
</ul>`,
    ejecutar(document, console) {
      const menu = document.getElementById('menu');

      // 1. Crear el elemento (todavía NO está en la página)
      const nuevo = document.createElement('li');
      nuevo.textContent = 'Té';
      console.log('Creado: <' + nuevo.nodeName.toLowerCase() + '> · ¿está en el menú? ' + menu.contains(nuevo));

      // 2. Agregarlo al final del menú
      menu.append(nuevo);
      console.log('Tras append → ¿está en el menú? ' + menu.contains(nuevo) + ' · hijos del menú: ' + menu.children.length);

      // 3. Un nodo de texto suelto, dentro de otro elemento
      const texto = document.createTextNode('Galleta');
      const item = document.createElement('li');
      item.append(texto);
      menu.append(item);
      console.log('Nodo de texto: ' + texto.nodeName + ' (nodeType ' + texto.nodeType + ') → "' + texto.nodeValue + '"');
    },
  },
  {
    id: 'insertar-mover',
    modulo: '03–04',
    titulo: 'Insertar en un lugar exacto y mover nodos',
    resumen: '<code>prepend</code> y <code>append</code> insertan <b>dentro</b> (al principio y al final); <code>before</code> y <code>after</code> insertan <b>junto</b> a un elemento (afuera). Si el nodo <b>ya existe</b> en la página, no se copia: <b>se mueve</b>.',
    analogia: '🧳 Como el equipaje: si ponés una maleta que ya tenés en otro carrito, no aparece una segunda; la pasás de un carrito al otro.',
    observar: ['Las letras muestran el orden final en cada lista.', 'La <b>C</b> estaba en la primera lista y <b>pasó</b> a la segunda (no se duplicó).'],
    html: `
<ul id="lista">
  <li id="b">B</li>
  <li id="c">C</li>
</ul>
<ul id="otra">
  <li>X</li>
</ul>`,
    ejecutar(document, console) {
      const lista = document.getElementById('lista');
      const otra = document.getElementById('otra');
      const b = document.getElementById('b');

      function crear(texto) {
        const li = document.createElement('li');
        li.textContent = texto;
        return li;
      }
      function ver(ul) {
        let letras = '';
        for (const li of ul.children) {
          letras += li.textContent + ' ';
        }
        return letras.trim();
      }

      lista.prepend(crear('A'));   // al principio, dentro de la lista
      lista.append(crear('D'));    // al final, dentro de la lista
      b.after(crear('B2'));        // justo después de B (hermano)
      b.before(crear('B1'));       // justo antes de B (hermano)
      console.log('Lista: ' + ver(lista));

      // Mover: un nodo que ya existe se TRASLADA, no se copia
      otra.append(document.getElementById('c'));
      console.log('Tras mover la C → lista: ' + ver(lista) + ' · otra: ' + ver(otra));
    },
  },
  {
    id: 'clonar',
    modulo: '05',
    titulo: 'Clonar nodos con cloneNode',
    resumen: '<code>cloneNode(false)</code> copia <b>solo el elemento</b> (sin hijos); <code>cloneNode(true)</code> hace una copia <b>profunda</b> con todo lo de adentro. El clon <b>no está en la página</b> hasta que lo insertás, y conserva el <code>id</code>: hay que cambiarlo para no repetirlo.',
    analogia: '📠 Como fotocopiar una hoja: la copia es independiente del original y hay que pegarla en algún lado.',
    observar: ['El clon superficial queda <b>vacío</b>; el profundo trae el título y el precio.', 'El id repetido es un error clásico: se quita antes de insertar.'],
    html: `
<div id="tarjeta" class="tarjeta">
  <h4>Café</h4>
  <p>$4.5</p>
</div>
<div id="destino"></div>`,
    css: `
.tarjeta {
  margin-bottom: 8px;
  padding: 8px 12px;
  border: 2px solid #94a3b8;
  border-radius: 8px;
}`,
    ejecutar(document, console) {
      const original = document.getElementById('tarjeta');

      const superficial = original.cloneNode(false);
      const profunda = original.cloneNode(true);
      console.log('cloneNode(false) → hijos: ' + superficial.children.length + ' · texto: "' + superficial.textContent + '"');
      console.log('cloneNode(true)  → hijos: ' + profunda.children.length + ' · texto: "' + profunda.textContent + '"');

      console.warn('El clon conserva el id "' + profunda.id + '": hay que quitarlo');
      profunda.removeAttribute('id');
      profunda.querySelector('h4').textContent = 'Café (copia)';
      document.getElementById('destino').append(profunda);
      console.log('Tarjetas en la página: ' + document.querySelectorAll('.tarjeta').length);
    },
  },
  {
    id: 'reemplazar-eliminar',
    modulo: '06–07',
    titulo: 'Reemplazar y eliminar nodos',
    resumen: '<code>viejo.replaceWith(nuevo)</code> cambia un nodo por otro; <code>nodo.remove()</code> lo elimina; <code>contenedor.replaceChildren(…)</code> reemplaza <b>todos</b> sus hijos (sin argumentos, lo <b>vacía</b>).',
    analogia: '🧹 Como cambiar un cuadro por otro, descolgar uno, o vaciar la pared completa.',
    observar: ['Cada paso modifica la lista y la consola cuenta cuántos hijos quedan.', 'El nodo eliminado deja de estar en la página (pero la variable aún lo recuerda).'],
    html: `
<ul id="lista">
  <li id="uno">Café</li>
  <li id="dos">Té</li>
  <li id="tres">Galleta</li>
</ul>
<ul id="temporal">
  <li>Uno</li>
  <li>Dos</li>
</ul>`,
    ejecutar(document, console) {
      const lista = document.getElementById('lista');

      // 1. Reemplazar un nodo por otro
      const medialuna = document.createElement('li');
      medialuna.textContent = 'Medialuna';
      document.getElementById('dos').replaceWith(medialuna);
      console.log('replaceWith → hijos: ' + lista.children.length + ' · segundo: ' + lista.children[1].textContent);

      // 2. Eliminar un nodo
      const galleta = document.getElementById('tres');
      galleta.remove();
      console.log('remove → hijos: ' + lista.children.length + ' · ¿Galleta sigue en la lista? ' + lista.contains(galleta));

      // 3. Reemplazar TODOS los hijos
      const unico = document.createElement('li');
      unico.textContent = 'Solo yo';
      lista.replaceChildren(unico);
      console.log('replaceChildren(unico) → hijos: ' + lista.children.length);

      // 4. Vaciar otra lista: replaceChildren() sin argumentos
      const temporal = document.getElementById('temporal');
      temporal.replaceChildren();
      console.warn('replaceChildren() en #temporal → hijos: ' + temporal.children.length + ' (lista vacía)');
    },
  },
  {
    id: 'nodos-vs-inner-html',
    modulo: '08',
    titulo: 'Crear nodos o escribir con innerHTML',
    resumen: '<code>innerHTML +=</code> <b>reconstruye todos</b> los hijos del contenedor: los elementos viejos se destruyen y <b>pierden sus oyentes de eventos</b>. <code>createElement</code> + <code>append</code> solo agrega y <b>no toca</b> los que ya estaban.',
    analogia: '🏗️ innerHTML += es demoler y reconstruir toda la casa para agregar una ventana; append es abrir solo el hueco de la ventana.',
    observar: ['El contador sube cuando se hace clic en el primer elemento… hasta que se usa <code>innerHTML +=</code>.', 'Después de <code>innerHTML +=</code>, ese primer elemento <b>ya no cuenta</b>: perdió su oyente.'],
    html: `
<ul id="lista">
  <li>Café (con oyente)</li>
  <li>Té (con oyente)</li>
</ul>
<p>Clics contados: <b id="clics">0</b></p>`,
    ejecutar(document, console) {
      const lista = document.getElementById('lista');
      const clics = document.getElementById('clics');
      let total = 0;

      function contar() {
        total++;
        clics.textContent = total;
      }
      for (const item of lista.children) {
        item.addEventListener('click', contar);
      }

      const primero = lista.children[0];
      primero.click();
      console.log('Clic en el primero → total: ' + total);

      // ✅ append: agrega un elemento y NO toca los demás
      const nuevo = document.createElement('li');
      nuevo.textContent = 'Medialuna (agregada con append)';
      lista.append(nuevo);
      primero.click();
      console.log('Tras append, clic en el primero → total: ' + total + ' (sigue contando)');

      // ❌ innerHTML +=: reconstruye todo, los oyentes se pierden
      lista.innerHTML += '<li>Galleta (agregada con innerHTML)</li>';
      lista.children[0].click();
      console.warn('Tras innerHTML +=, clic en el primero → total: ' + total + ' (ya no cuenta)');
      console.warn('¿Es el mismo elemento de antes? ' + (lista.children[0] === primero));
    },
  },

  // ───────────────────────── 2 · Propiedades ─────────────────────────
  {
    id: 'propiedades',
    modulo: '09',
    titulo: 'Propiedades: id, className, title, hidden y disabled',
    resumen: 'Muchos atributos también existen como <b>propiedades</b> del elemento: <code>id</code>, <code>className</code>, <code>title</code>, <code>hidden</code>, <code>disabled</code>. Se leen y se asignan con un simple <code>=</code>. Los booleanos usan <code>true</code>/<code>false</code>. Ojo: <code>className</code> <b>reemplaza todas</b> las clases.',
    analogia: '🎛️ Son los botones y perillas del elemento: en vez de escribir una etiqueta, girás la perilla.',
    observar: ['El botón cambia de color y se deshabilita.', 'La nota desaparece con <code>hidden = true</code>.', '<code>className = ...</code> borró la clase anterior; <code>classList.add</code> la habría conservado.'],
    html: `
<button id="boton" class="btn">Comprar</button>
<p id="nota">Esta nota se va a ocultar</p>`,
    css: `
.btn {
  padding: 6px 12px;
}

.urgente {
  background: #fecaca;
  color: #7f1d1d;
}`,
    ejecutar(document, console) {
      const boton = document.getElementById('boton');
      console.log('Antes → id: ' + boton.id + ' · clases: "' + boton.className + '"');

      boton.id = 'boton-comprar';
      boton.className = 'urgente';          // reemplaza TODAS las clases (se perdió "btn")
      boton.title = 'Agrega al carrito';
      boton.disabled = true;
      console.log('Después → id: ' + boton.id + ' · clases: "' + boton.className + '" · title: "' + boton.title + '"');
      console.log('disabled: ' + boton.disabled + ' · ¿tiene el atributo? ' + boton.hasAttribute('disabled'));

      const nota = document.getElementById('nota');
      nota.hidden = true;
      console.warn('hidden: ' + nota.hidden + ' → la nota ya no se ve');
    },
  },
  {
    id: 'href-dataset',
    modulo: '10',
    titulo: 'href, src y dataset',
    resumen: '<code>href</code> y <code>src</code> como <b>propiedad</b> devuelven la dirección <b>completa</b>; <code>getAttribute</code> devuelve lo que se <b>escribió</b>. <code>dataset</code> da acceso a los atributos <code>data-…</code> (con <b>camelCase</b>: <code>data-id-producto</code> → <code>dataset.idProducto</code>) y siempre devuelve <b>texto</b>.',
    analogia: '📦 dataset es la «etiqueta de envío» que le pegás a un elemento para guardar datos propios sin mostrarlos.',
    observar: ['Dos formas de leer el mismo <code>href</code>, con resultados distintos.', '<code>dataset.precio</code> es el texto <code>"4.5"</code>: hay que convertirlo con <code>Number</code>.'],
    html: `
<a id="enlace" href="pagina.html" data-id-producto="42" data-precio="4.5">Ver producto</a>`,
    ejecutar(document, console) {
      const enlace = document.getElementById('enlace');

      console.log('getAttribute("href") → ' + enlace.getAttribute('href'));
      console.log('propiedad href → ' + enlace.href);

      console.log('dataset.idProducto → ' + enlace.dataset.idProducto + ' (de data-id-producto)');
      console.log('typeof dataset.precio → ' + typeof enlace.dataset.precio + ' · Number: ' + (Number(enlace.dataset.precio) + 1));

      enlace.dataset.categoria = 'bebida';    // crea data-categoria
      delete enlace.dataset.precio;           // quita data-precio
      console.log('Atributos ahora: ' + enlace.getAttributeNames().join(', '));
    },
  },
  {
    id: 'estilos',
    modulo: '11–12',
    titulo: 'style y estilo calculado',
    resumen: '<code>elemento.style.propiedad</code> escribe estilos <b>en línea</b> (con <b>camelCase</b>: <code>backgroundColor</code>). Pero <code>style</code> solo <b>lee lo que se escribió en línea</b>; para saber el valor <b>real</b> que tiene el elemento (venga de donde venga) se usa <code>getComputedStyle(elemento)</code>.',
    analogia: '📝 style es lo que escribiste en una nota adhesiva; getComputedStyle es lo que dice el reglamento completo después de aplicar todas las reglas.',
    observar: ['<code>style.color</code> empieza <b>vacío</b>, aunque la caja ya es azul por el CSS.', '<code>getComputedStyle</code> sí ve el azul y devuelve el color como <code>rgb(...)</code>.'],
    html: `
<p id="caja" class="caja">Soy una caja</p>`,
    css: `
.caja {
  padding: 10px;
  border: 2px solid #94a3b8;
  color: rgb(30, 64, 175);
  font-size: 18px;
}`,
    ejecutar(document, console) {
      const caja = document.getElementById('caja');

      console.warn('style.color (antes) → "' + caja.style.color + '" (vacío: el color viene del CSS)');
      console.log('getComputedStyle(caja).color → ' + getComputedStyle(caja).color);

      caja.style.backgroundColor = '#fef3c7';   // camelCase, no background-color
      caja.style.fontSize = '24px';
      console.log('atributo style → ' + caja.getAttribute('style'));
      console.log('style.fontSize → ' + caja.style.fontSize);
      console.log('getComputedStyle(caja).fontSize → ' + getComputedStyle(caja).fontSize);
    },
  },

  // ───────────────────────── 3 · Inserción adyacente y navegación ─────────────────────────
  {
    id: 'adyacente',
    modulo: '14–18',
    titulo: 'Inserción adyacente: las cuatro posiciones',
    resumen: '<code>insertAdjacentElement</code>, <code>insertAdjacentText</code> e <code>insertAdjacentHTML</code> insertan <b>en una posición exacta</b> respecto a un elemento: <code>beforebegin</code> (antes, afuera), <code>afterbegin</code> (adentro, al principio), <code>beforeend</code> (adentro, al final) y <code>afterend</code> (después, afuera). Con datos de personas usá <b>insertAdjacentText</b>, no <code>insertAdjacentHTML</code>.',
    analogia: '📍 Como los asientos de un cine alrededor de una persona: delante de ella, sobre sus rodillas, a su espalda… cada posición tiene nombre.',
    observar: ['Los números muestran <b>dónde</b> cayó cada inserción.', 'El texto con <code>&lt;b&gt;</code> se ve <b>literal</b> con <code>insertAdjacentText</code> (seguro).'],
    html: `
<div id="caja">
  <p id="destino" class="destino">DESTINO</p>
</div>`,
    css: `
#caja {
  padding: 6px;
  border: 2px solid #94a3b8;
}

.destino {
  padding: 6px;
  border: 2px dashed #f59e0b;
  background: #fffbeb;
}`,
    ejecutar(document, console) {
      const destino = document.getElementById('destino');

      destino.insertAdjacentHTML('beforebegin', '<p>1. beforebegin: antes del elemento (afuera)</p>');
      destino.insertAdjacentHTML('afterbegin', '<b>2. afterbegin </b>');
      destino.insertAdjacentText('beforeend', ' · 3. beforeend (texto)');

      const despues = document.createElement('p');
      despues.textContent = '4. afterend: después del elemento (afuera)';
      destino.insertAdjacentElement('afterend', despues);

      console.log('Hijos de #caja: ' + document.getElementById('caja').children.length);

      // Un dato de una persona: como TEXTO, nunca como HTML
      const dato = '<b>Hola</b> <i>mundo</i>';
      destino.insertAdjacentText('afterend', 'Seguro → ' + dato);
      console.warn('insertAdjacentText muestra las etiquetas como texto; insertAdjacentHTML las interpretaría');
    },
  },
  {
    id: 'navegacion',
    modulo: '19–21',
    titulo: 'Navegar: padre, hijos y hermanos',
    resumen: 'Desde un elemento se llega a sus parientes: <code>parentElement</code>, <code>children</code>, <code>firstElementChild</code>, <code>lastElementChild</code>, <code>nextElementSibling</code> y <code>previousElementSibling</code>. Cuidado con <code>childNodes</code>, <code>firstChild</code> y <code>parentNode</code>: incluyen <b>nodos de texto</b> (los saltos de línea entre etiquetas) y a veces el propio <code>document</code>.',
    analogia: '🌳 Un árbol genealógico: del abuelo bajás a los hijos, y entre hermanos te movés de lado.',
    observar: ['<code>children</code> cuenta <b>3</b> elementos; <code>childNodes</code> cuenta <b>7</b> porque suma los saltos de línea como <code>#text</code>.', '<code>firstChild</code> devuelve un <code>#text</code>, no el primer <code>&lt;li&gt;</code>.'],
    espacios: true,
    html: `
<ul id="menu">
  <li id="uno">Café</li>
  <li id="dos">Té</li>
  <li id="tres">Galleta</li>
</ul>`,
    ejecutar(document, console) {
      const menu = document.getElementById('menu');
      const dos = document.getElementById('dos');

      console.log('children.length: ' + menu.children.length + ' · childNodes.length: ' + menu.childNodes.length);
      let tipos = '';
      for (const nodo of menu.childNodes) {
        tipos += nodo.nodeName + ' ';
      }
      console.warn('childNodes → ' + tipos.trim());

      console.log('firstElementChild: ' + menu.firstElementChild.textContent + ' · lastElementChild: ' + menu.lastElementChild.textContent);
      console.warn('firstChild: ' + menu.firstChild.nodeName + ' (un salto de línea, no el <li>)');

      console.log('Hermano anterior de "Té": ' + dos.previousElementSibling.textContent + ' · siguiente: ' + dos.nextElementSibling.textContent);
      console.log('Padre de "Té": <' + dos.parentElement.nodeName.toLowerCase() + ' id="' + dos.parentElement.id + '">');

      const raiz = document.documentElement;
      console.log('parentNode de <html>: ' + raiz.parentNode.nodeName + ' · parentElement: ' + raiz.parentElement);
    },
  },
  {
    id: 'closest',
    modulo: '22, 24',
    titulo: 'closest: encontrar al ancestro más cercano',
    resumen: '<code>elemento.closest("selector")</code> <b>sube</b> por los ancestros (empezando por el propio elemento) y devuelve el <b>primero</b> que coincide, o <code>null</code>. Es ideal para saber <b>a qué tarjeta pertenece</b> el botón donde se hizo clic.',
    analogia: '🧭 Como preguntar «¿de qué familia sos?» y subir por el árbol hasta encontrar el apellido.',
    observar: ['Después de <b>▶ Ejecutar</b>, hacé clic en «Quitar» de cualquier tarjeta del laboratorio.', 'Un <b>solo</b> oyente sirve para todas las tarjetas; <code>closest</code> dice cuál fue.'],
    html: `
<div class="tarjeta" data-nombre="Café">
  <span>Café</span>
  <button class="quitar">Quitar</button>
</div>
<div class="tarjeta" data-nombre="Té">
  <span>Té</span>
  <button class="quitar">Quitar</button>
</div>
<div class="tarjeta" data-nombre="Galleta">
  <span>Galleta</span>
  <button class="quitar">Quitar</button>
</div>`,
    css: `
.tarjeta {
  display: flex;
  justify-content: space-between;
  margin-bottom: 6px;
  padding: 6px 10px;
  border: 2px solid #94a3b8;
  border-radius: 8px;
}`,
    ejecutar(document, console) {
      document.addEventListener('click', (evento) => {
        const boton = evento.target.closest('.quitar');
        if (boton === null) {
          return; // el clic fue en otro lado
        }
        const tarjeta = boton.closest('.tarjeta');
        console.log('Quitando: ' + tarjeta.dataset.nombre);
        tarjeta.remove();
      });

      const sinResultado = document.querySelector('span').closest('.nada');
      console.warn('closest(".nada") → ' + sinResultado + ' (si no hay ancestro, devuelve null)');
      console.log('Listo: hacé clic en «Quitar» de cualquier tarjeta');
    },
  },
  {
    id: 'recorrer-sin-romper',
    modulo: '23',
    titulo: 'Recorrer y eliminar sin romper la lista',
    resumen: '<code>children</code> es una colección <b>viva</b>: si eliminás elementos mientras la recorrés con un <code>for</code> normal, la lista se <b>encoge</b> y el índice <b>se salta</b> elementos. La solución es recorrer una <b>copia</b> (<code>[...lista.children]</code>) o una colección <b>estática</b> (<code>querySelectorAll</code>).',
    analogia: '🚶 Como repartir volantes recorriendo una fila mientras la gente se va: si cada vez que alguien se va los demás avanzan un lugar, te saltás a uno.',
    observar: ['La lista de la izquierda queda con elementos «olvidados».', 'La de la derecha se vacía por completo.'],
    html: `
<div class="dos">
  <ul id="lista-a">
    <li>A1</li><li>A2</li><li>A3</li><li>A4</li><li>A5</li>
  </ul>
  <ul id="lista-b">
    <li>B1</li><li>B2</li><li>B3</li><li>B4</li><li>B5</li>
  </ul>
</div>`,
    css: `
.dos {
  display: flex;
  gap: 40px;
}`,
    ejecutar(document, console) {
      // ❌ Colección viva: al quitar uno, los demás "se corren" y el índice se salta alguno
      const lista = document.getElementById('lista-a');
      const vivos = lista.children;
      for (let i = 0; i < vivos.length; i++) {
        vivos[i].remove();
      }
      console.warn('Con la colección viva quedaron ' + lista.children.length + ' de 5');

      // ✅ Una copia fija: la lista se recorre completa
      const otra = document.getElementById('lista-b');
      for (const item of [...otra.children]) {
        item.remove();
      }
      console.log('Con una copia quedaron ' + otra.children.length + ' de 5');
    },
  },

  // ───────────────────────── 4 · Animación ─────────────────────────
  {
    id: 'transicion',
    modulo: '25–27',
    titulo: 'Transición con una clase (y cuándo NO se anima)',
    resumen: 'La forma más simple de animar: en CSS escribís <code>transition</code> y desde JavaScript solo <b>cambiás una clase</b>; el navegador anima la diferencia. Pero para animar el <b>navegador debe haber visto el estado inicial</b>: un elemento recién creado que nace ya con la clase final <b>no se anima</b>. Leer <code>getComputedStyle(...)</code> antes del cambio lo soluciona.',
    analogia: '🎬 Para una animación hacen falta un «antes» y un «después». Si el «antes» nunca se filmó, solo ves el «después».',
    observar: ['La caja azul <b>se desliza</b> hacia la derecha y cambia de color.', 'De los dos elementos nuevos, solo el segundo <b>aparece con un fundido</b>; el primero aparece de golpe.', 'La consola avisa cuando termina cada transición (<code>transitionend</code>).'],
    html: `
<div id="caja" class="caja">Caja</div>
<div id="panel"></div>`,
    css: `
.caja {
  width: 70px;
  height: 40px;
  margin-bottom: 10px;
  background: #93c5fd;
  transition: transform 0.7s, background-color 0.7s;
}

.movida {
  transform: translateX(150px);
  background: #fca5a5;
}

.aparece {
  opacity: 0;
  transition: opacity 0.8s;
}

.aparece.visible {
  opacity: 1;
}`,
    ejecutar(document, console) {
      // 1. Cambiar una clase: el CSS anima el cambio
      const caja = document.getElementById('caja');
      caja.addEventListener('transitionend', (evento) => {
        console.log('transitionend: terminó "' + evento.propertyName + '"');
      });
      caja.classList.add('movida');
      console.log('classList.add("movida") → el CSS la anima');

      const panel = document.getElementById('panel');

      // 2. ❌ Nace ya con la clase final: no hay "antes", no se anima
      const malo = document.createElement('p');
      malo.textContent = 'Nació visible (sin animación)';
      malo.className = 'aparece visible';
      panel.append(malo);

      // 3. ✅ Se inserta con el estado inicial, se "fuerza" a verlo y después se cambia la clase
      const bueno = document.createElement('p');
      bueno.textContent = 'Apareció con fundido';
      bueno.className = 'aparece';
      bueno.addEventListener('transitionend', () => console.log('El elemento con fundido terminó de aparecer'));
      panel.append(bueno);
      getComputedStyle(bueno).opacity;          // el navegador registra el estado inicial
      bueno.classList.add('visible');
      console.warn('Sin getComputedStyle antes del cambio, este elemento tampoco se animaría');
    },
  },
  {
    id: 'animate',
    modulo: '28–29',
    titulo: 'element.animate() y el control de la animación',
    resumen: '<code>elemento.animate(cuadros, opciones)</code> anima <b>desde JavaScript</b>, sin escribir CSS: <code>cuadros</code> es la lista de estados y <code>opciones</code> trae <code>duration</code>, <code>iterations</code>, <code>direction</code>… Devuelve un objeto <b>Animation</b> con <code>pause()</code>, <code>play()</code>, <code>reverse()</code> y una promesa <code>finished</code> que avisa cuando termina.',
    analogia: '🎮 Es un control remoto: la animación sigue sola, pero vos tenés pausa, play y reversa.',
    observar: ['La bolita va y viene sola.', 'Probá los botones del laboratorio: pausar, seguir, invertir.', '«Salto» es una animación corta que avisa al terminar con <code>finished</code>.'],
    html: `
<div class="pista"><div id="bola" class="bola"></div></div>
<button id="pausa">⏸ Pausar</button>
<button id="seguir">▶ Seguir</button>
<button id="invertir">↔ Invertir</button>
<button id="salto">⤴ Salto</button>`,
    css: `
.pista {
  width: 100%;
  margin-bottom: 10px;
  border-bottom: 2px solid #cbd5e1;
}

.bola {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #7c3aed;
}`,
    ejecutar(document, console) {
      const bola = document.getElementById('bola');

      const animacion = bola.animate(
        [{ transform: 'translateX(0)' }, { transform: 'translateX(180px)' }],
        { duration: 1500, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' }
      );
      console.log('Estado: ' + animacion.playState);

      document.getElementById('pausa').addEventListener('click', () => {
        animacion.pause();
        console.log('pause() → ' + animacion.playState);
      });
      document.getElementById('seguir').addEventListener('click', () => {
        animacion.play();
        console.log('play() → ' + animacion.playState);
      });
      document.getElementById('invertir').addEventListener('click', () => {
        animacion.reverse();
        console.log('reverse() → ahora va en sentido contrario');
      });
      document.getElementById('salto').addEventListener('click', () => {
        const salto = bola.animate(
          [{ transform: 'translateY(0)' }, { transform: 'translateY(-30px)' }, { transform: 'translateY(0)' }],
          { duration: 400 }
        );
        salto.finished.then(() => console.log('finished: el salto terminó'));
      });
    },
  },
  {
    id: 'raf',
    modulo: '30',
    titulo: 'requestAnimationFrame: animar cuadro a cuadro',
    resumen: '<code>requestAnimationFrame(funcion)</code> pide al navegador ejecutar la función <b>justo antes de dibujar el siguiente cuadro</b> (unas 60 veces por segundo). La función recibe el <b>tiempo</b> y, para continuar, <b>vuelve a pedir</b> el siguiente cuadro. Sirve cuando necesitás control total, cuadro por cuadro.',
    analogia: '🎞️ Como dibujar un flipbook: cada hoja la dibujás justo cuando toca pasarla, y al terminar pedís la siguiente.',
    observar: ['La barra se llena en 1,5 segundos y el porcentaje sube con ella.', 'La segunda línea de la consola sale <b>antes</b> del primer cuadro: el cuadro llega después.'],
    html: `
<div class="barra"><div id="relleno" class="relleno"></div></div>
<p>Progreso: <b id="porcentaje">0</b>%</p>`,
    css: `
.barra {
  height: 18px;
  border-radius: 9px;
  background: #e2e8f0;
  overflow: hidden;
}

.relleno {
  width: 0;
  height: 100%;
  background: #16a34a;
}`,
    ejecutar(document, console) {
      const relleno = document.getElementById('relleno');
      const porcentaje = document.getElementById('porcentaje');
      const duracion = 1500;
      let inicio = null;
      let cuadros = 0;

      function cuadro(ahora) {
        if (inicio === null) {
          inicio = ahora;
        }
        cuadros++;
        const avance = Math.min((ahora - inicio) / duracion, 1);
        relleno.style.width = (avance * 100) + '%';
        porcentaje.textContent = Math.round(avance * 100);

        if (avance < 1) {
          requestAnimationFrame(cuadro);   // pedir el siguiente cuadro
        } else {
          console.log('Terminó: se dibujaron ' + (cuadros > 10 ? 'más de 10' : cuadros) + ' cuadros');
        }
      }

      console.log('1. Pido el primer cuadro…');
      requestAnimationFrame(cuadro);
      console.warn('2. Esta línea sale ANTES del primer cuadro (es asíncrono)');
    },
  },
  {
    id: 'keyframes',
    modulo: '31–32',
    titulo: '@keyframes de CSS y prefers-reduced-motion',
    resumen: 'Con <code>@keyframes</code> la animación se <b>define en CSS</b> y desde JavaScript solo se <b>activa con una clase</b>; el evento <code>animationend</code> avisa al terminar. Algunas personas piden <b>menos movimiento</b> en su sistema: <code>matchMedia("(prefers-reduced-motion: reduce)")</code> lo detecta y el CSS puede desactivar la animación.',
    analogia: '♿ Es como una rampa junto a las escaleras: respetar la preferencia de menos movimiento hace tu página usable para más personas.',
    observar: ['El corazón <b>late tres veces</b> (si tu sistema no pide menos movimiento).', 'La consola informa si la preferencia está activa y cuándo termina la animación.'],
    html: `
<div id="corazon" class="corazon">♥</div>`,
    css: `
.corazon {
  display: inline-block;
  color: #dc2626;
  font-size: 40px;
}

@keyframes latido {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.4);
  }
  100% {
    transform: scale(1);
  }
}

.latir {
  animation: latido 0.8s ease-in-out 3;
}

@media (prefers-reduced-motion: reduce) {
  .latir {
    animation: none;
  }
}`,
    ejecutar(document, console) {
      const corazon = document.getElementById('corazon');
      const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
      console.log('¿La persona pidió menos movimiento? ' + reducido);

      corazon.addEventListener('animationend', () => {
        console.log('animationend: terminó el latido');
      });
      corazon.classList.add('latir');

      if (reducido) {
        console.warn('Con movimiento reducido el CSS desactiva la animación: no habrá animationend');
      } else {
        console.log('Animación iniciada: 3 latidos');
      }
    },
  },

  // ───────────────────────── 5 · Integrador ─────────────────────────
  {
    id: 'integrador',
    modulo: '33',
    titulo: 'Todo junto: tarjetas que aparecen y se cierran',
    resumen: 'Se combinan las piezas del módulo: <b>crear</b> nodos (<code>createElement</code>, <code>prepend</code>), <b>navegar</b> con <code>closest</code>, <b>animar</b> la entrada y la salida con <code>animate()</code> y <b>eliminar</b> el nodo con <code>remove()</code> solo cuando la animación terminó (<code>finished</code>). Además respeta <code>prefers-reduced-motion</code>.',
    analogia: '🧩 Cada técnica es una pieza; este ejemplo las encastra para armar algo que se siente «vivo».',
    observar: ['Después de <b>▶ Ejecutar</b> usá <b>+ Agregar tarjeta</b>: aparecen con un deslizamiento.', 'Al cerrar una, <b>primero se desvanece</b> y recién después se elimina.'],
    html: `
<button id="agregar">+ Agregar tarjeta</button>
<div id="tablero"></div>`,
    css: `
#tablero {
  margin-top: 10px;
}

.tarjeta {
  display: flex;
  justify-content: space-between;
  margin-bottom: 6px;
  padding: 6px 10px;
  border: 2px solid #94a3b8;
  border-radius: 8px;
  background: #fff;
}`,
    ejecutar(document, console) {
      const tablero = document.getElementById('tablero');
      const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const duracion = reducido ? 0 : 300;
      let numero = 0;

      function crearTarjeta() {
        numero++;
        const tarjeta = document.createElement('div');
        tarjeta.className = 'tarjeta';
        tarjeta.innerHTML = '<span></span><button class="cerrar">✕</button>';
        tarjeta.querySelector('span').textContent = 'Tarjeta ' + numero;
        tablero.prepend(tarjeta);

        tarjeta.animate(
          [{ opacity: 0, transform: 'translateY(-12px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: duracion }
        );
        console.log('Creada: Tarjeta ' + numero);
      }

      document.getElementById('agregar').addEventListener('click', crearTarjeta);

      tablero.addEventListener('click', (evento) => {
        const boton = evento.target.closest('.cerrar');
        if (boton === null) {
          return;
        }
        const tarjeta = boton.closest('.tarjeta');
        const salida = tarjeta.animate(
          [{ opacity: 1, transform: 'translateX(0)' }, { opacity: 0, transform: 'translateX(40px)' }],
          { duration: duracion }
        );
        salida.finished.then(() => {
          tarjeta.remove();
          console.log('Eliminada una tarjeta · quedan ' + tablero.children.length);
        });
      });

      crearTarjeta();
      crearTarjeta();
      console.warn('Listo: agregá y cerrá tarjetas en el laboratorio');
    },
  },
];
