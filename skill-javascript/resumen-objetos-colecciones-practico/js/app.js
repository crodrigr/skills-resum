// Construye la página a partir de EJEMPLOS (ver ejemplos.js).
// El código que se muestra en cada ejemplo es el de la función `ejecutar`: lo que lees es lo que corre.
// Cada laboratorio es una mini-página (iframe): el código recibe su documento con el nombre `document`
// y una consola propia con el nombre `console` (así el código se lee como en un proyecto real).

function escapar(texto) {
  return texto.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Muestra cada valor en una sola línea, como se escribe en el material del módulo
function mostrar(valor, anidado) {
  if (typeof valor === 'string') return anidado ? "'" + valor + "'" : valor;
  if (typeof valor === 'function') return 'ƒ';
  if (valor === null || typeof valor !== 'object') return String(valor);
  const lista = (elementos) => Array.from(elementos, (v) => mostrar(v, true)).join(', ');
  if (Array.isArray(valor)) return (!anidado && valor.length > 1 ? '(' + valor.length + ') ' : '') + '[' + lista(valor) + ']';
  if (valor instanceof Set) return 'Set(' + valor.size + ') {' + lista(valor) + '}';
  if (valor instanceof Map) {
    return 'Map(' + valor.size + ') {' + Array.from(valor, ([k, v]) => mostrar(k, true) + ' => ' + mostrar(v, true)).join(', ') + '}';
  }
  return '{' + Object.entries(valor).map(([clave, v]) => clave + ': ' + mostrar(v, true)).join(', ') + '}';
}

// Colorea comentarios, cadenas y palabras clave (un solo recorrido, así una "//" dentro de una cadena no cuenta como comentario)
function colorear(codigo) {
  const patron = /(\/\/[^\n]*)|('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|`(?:[^`\\]|\\.)*`)|\b(const|let|if|else|for|of|try|catch|typeof|true|false|null|function|return|delete|new|this|in|Infinity)\b/g;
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

  const marco = tarjeta.querySelector('.lab');
  const consola = tarjeta.querySelector('.consola');

  // Escribe en el panel negro y también en la consola real del navegador (F12)
  function escribir(partes, tipo, metodo) {
    const texto = partes.map((parte) => mostrar(parte)).join(' ');
    const linea = document.createElement('div');
    linea.className = 'linea ' + tipo;
    linea.textContent = texto;
    consola.append(linea);
    console[metodo](...partes); // en F12 los objetos se pueden desplegar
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

  // Escribe el HTML del ejemplo en una mini-página nueva: ahí `document` es SOLO ese ejemplo
  function reiniciar() {
    const doc = marco.contentDocument;
    doc.open();
    doc.write('<!doctype html><html lang="es"><head><meta charset="utf-8"><link rel="stylesheet" href="css/laboratorio.css">'
      + (ejemplo.css ? '<style>' + ejemplo.css + '</style>' : '')
      + '</head><body>'
      + (ejemplo.espacios ? ejemplo.html : ejemplo.html.replace(/\n\s*/g, '')) // se muestra con sangría, pero se inserta sin saltos de línea (salvo `espacios: true`)
      + '</body></html>');
    doc.close();
    doc.addEventListener('click', () => setTimeout(ajustar, 0));
    consola.innerHTML = '';
    ajustar();
    marco.onload = ajustar; // vuelve a ajustar cuando termina de cargar el CSS
  }

  function ejecutar() {
    reiniciar(); // siempre se parte del laboratorio limpio
    try {
      ejemplo.ejecutar(marco.contentDocument, consolaEjemplo); // recibe la mini-página como "document" y la consola como "console"
    } catch (error) {
      consolaEjemplo.error(error.name + ': ' + error.message);
    }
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
