// Construye la página a partir de EJEMPLOS (ver ejemplos.js).
// El código que se muestra en cada ejemplo es el de la función `ejecutar`: lo que lees es lo que corre.
// Cada laboratorio es una mini-página (iframe) y el código se ejecuta como un <script> real al final de su body:
// `document`, `window` y las funciones globales (para onclick="..." en el HTML) son los de esa mini-página.
// Solo `console` se reemplaza, para escribir también en el panel de la página.

function escapar(texto) {
  return texto.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Colorea comentarios, cadenas y palabras clave (un solo recorrido, así una "//" dentro de una cadena no cuenta como comentario)
function colorear(codigo) {
  const patron = /(\/\/[^\n]*)|('(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(const|let|if|else|for|of|try|catch|typeof|true|false|null|function|return|delete|new|Infinity)\b/g;
  return escapar(codigo).replace(patron, (todo, comentario, cadena, clave) => {
    if (comentario) return '<span class="c">' + comentario + '</span>';
    if (cadena) return '<span class="s">' + cadena + '</span>';
    return '<span class="k">' + clave + '</span>';
  });
}

// Colorea etiquetas, atributos y valores del HTML que se muestra
function colorearHtml(codigo) {
  const patron = /(&lt;\/?[\w-]+)|("[^"]*")|(\s[\w-]+)(?==)|(\/?&gt;)/g;
  return escapar(codigo).replace(patron, (todo, etiqueta, valor, atributo, cierre) => {
    if (etiqueta) return '<span class="k">' + etiqueta + '</span>';
    if (valor) return '<span class="s">' + valor + '</span>';
    if (atributo) return '<span class="a">' + atributo + '</span>';
    return '<span class="k">' + cierre + '</span>';
  });
}

// Colorea el CSS que se muestra: selectores, propiedades y valores
function colorearCss(codigo) {
  return escapar(codigo).split('\n').map((linea) => {
    let m = linea.match(/^(\s*)([^{}]+?)(\s*\{)$/);
    if (m) return m[1] + '<span class="k">' + m[2] + '</span>' + m[3];
    m = linea.match(/^(\s*)([\w-]+)(:\s*)(.*?)(;)$/);
    if (m) return m[1] + '<span class="a">' + m[2] + '</span>' + m[3] + '<span class="s">' + m[4] + '</span>' + m[5];
    return linea;
  }).join('\n');
}

// Toma el cuerpo de la función (sin la primera ni la última línea) y le quita la sangría común
function cuerpoDe(funcion) {
  const lineas = funcion.toString().split('\n').slice(1, -1);
  let sangria = 99;
  for (const linea of lineas) {
    if (linea.trim() !== '') {
      sangria = Math.min(sangria, linea.length - linea.trimStart().length);
    }
  }
  return lineas.map((linea) => linea.slice(sangria)).join('\n');
}

const contenedor = document.getElementById('ejemplos');
const tarjetas = [];

EJEMPLOS.forEach((ejemplo, indice) => {
  const numero = indice + 1;
  const tarjeta = document.createElement('details');
  tarjeta.className = 'ejemplo';
  tarjeta.id = 'ej-' + ejemplo.id;
  tarjeta.open = true;
  tarjeta.innerHTML = `
    <summary><span class="numero">${numero}</span>${ejemplo.titulo}<small>Ejemplos ${ejemplo.modulo} del módulo</small></summary>
    <div class="cuerpo">
      <p>${ejemplo.resumen}</p>
      <div class="analogia">${ejemplo.analogia}</div>
      <p class="observar"><b>👀 Qué observar:</b></p>
      <ul>${ejemplo.observar.map((texto) => '<li>' + texto + '</li>').join('')}</ul>
      <div class="par">
        <div class="col codigo">
          <h4>📄 1. El HTML de la página <button type="button" class="btn-codigo">🙈 Ocultar código</button></h4>
          <pre><code>${colorearHtml(ejemplo.html.trim())}</code></pre>
          ${ejemplo.css ? '<h4 class="css">🎨 2. El CSS de la página</h4><pre><code>' + colorearCss(ejemplo.css.trim()) + '</code></pre>' : ''}
          <h4 class="js">💻 ${ejemplo.css ? 3 : 2}. El JavaScript que lo modifica</h4>
          <pre><code>${colorear(cuerpoDe(ejemplo.ejecutar))}</code></pre>
        </div>
        <div class="col vivo">
          <h4>🧪 ${ejemplo.css ? 4 : 3}. El resultado en vivo (una mini-página)</h4>
          <iframe class="lab" title="Laboratorio del ejemplo ${numero}"></iframe>
          <div class="controles">
            <button type="button" class="btn-ejecutar">▶ Ejecutar</button>
            <button type="button" class="btn-reiniciar">↺ Reiniciar</button>
          </div>
          <h4>🖥️ ${ejemplo.css ? 5 : 4}. La consola (lo que escribe console.log)</h4>
          <div class="consola"></div>
        </div>
      </div>
    </div>`;
  contenedor.append(tarjeta);

  let marco = tarjeta.querySelector('.lab');
  const consola = tarjeta.querySelector('.consola');

  // Escribe en el panel negro y también en la consola real del navegador (F12)
  function escribir(partes, tipo, metodo) {
    const texto = partes.join(' ');
    const linea = document.createElement('div');
    linea.className = 'linea ' + tipo;
    linea.textContent = texto;
    consola.append(linea);
    console[metodo](texto);
  }

  // El `console` que recibe el código del ejemplo: console.log, console.warn y console.error
  const consolaEjemplo = {
    log: (...partes) => escribir(partes, '', 'log'),
    warn: (...partes) => escribir(partes, 'aviso', 'warn'),
    error: (...partes) => escribir(partes, 'error', 'error'),
  };

  // Ajusta el alto del marco al contenido de la mini-página
  function ajustar() {
    const doc = marco.contentDocument;
    marco.style.height = Math.max(100, doc.documentElement.scrollHeight + 4) + 'px';
  }

  // Crea una mini-página NUEVA (un iframe nuevo) y escribe en ella el HTML del ejemplo.
  // Así `const`, `let` y las funciones globales del ejemplo anterior desaparecen del todo.
  function reiniciar() {
    const nuevo = document.createElement('iframe');
    nuevo.className = 'lab';
    nuevo.title = marco.title;
    marco.replaceWith(nuevo);
    marco = nuevo;

    const doc = marco.contentDocument;
    doc.open();
    doc.write('<!doctype html><html lang="es"><head><meta charset="utf-8"><link rel="stylesheet" href="css/laboratorio.css">'
      + (ejemplo.css ? '<style>' + ejemplo.css + '</style>' : '')
      + '</head><body>'
      + ejemplo.html.replace(/\n\s*/g, '') // se muestra con sangría, pero se inserta sin saltos de línea
      + '</body></html>');
    doc.close();
    doc.addEventListener('click', () => setTimeout(ajustar, 0));
    consola.innerHTML = '';
    ajustar();
    marco.onload = ajustar; // vuelve a ajustar cuando termina de cargar el CSS
  }

  function ejecutar() {
    reiniciar(); // siempre se parte del laboratorio limpio
    const ventana = marco.contentWindow;
    ventana.console = consolaEjemplo;                  // el `console` de la mini-página escribe en el panel
    ventana.addEventListener('error', (e) => consolaEjemplo.error('Error: ' + e.message));
    const doc = marco.contentDocument;
    const script = doc.createElement('script');        // el código corre como un <script> real al final del body
    script.textContent = cuerpoDe(ejemplo.ejecutar);
    doc.body.append(script);
    ajustar();
  }

  reiniciar();
  tarjeta.querySelector('.btn-ejecutar').addEventListener('click', ejecutar);
  tarjeta.querySelector('.btn-reiniciar').addEventListener('click', reiniciar);
  tarjeta.querySelector('.btn-codigo').addEventListener('click', (e) => {
    const oculto = tarjeta.querySelector('.par').classList.toggle('sin-codigo');
    e.target.textContent = oculto ? '👁️ Mostrar código' : '🙈 Ocultar código';
  });

  tarjetas.push({ tarjeta, ejecutar, reiniciar });
});

// ─── Barra de herramientas ───

document.getElementById('btn-abrir').addEventListener('click', () => {
  for (const { tarjeta } of tarjetas) tarjeta.open = true;
});
document.getElementById('btn-cerrar').addEventListener('click', () => {
  for (const { tarjeta } of tarjetas) tarjeta.open = false;
});
document.getElementById('btn-todos').addEventListener('click', () => {
  for (const { ejecutar } of tarjetas) ejecutar();
});
document.getElementById('btn-reiniciar-todos').addEventListener('click', () => {
  for (const { reiniciar } of tarjetas) reiniciar();
});

// Índice de navegación
const indice = document.getElementById('indice');
EJEMPLOS.forEach((ejemplo, i) => {
  const enlace = document.createElement('a');
  enlace.href = '#ej-' + ejemplo.id;
  enlace.textContent = (i + 1) + '. ' + ejemplo.titulo.split(':')[0];
  indice.append(enlace);
});
