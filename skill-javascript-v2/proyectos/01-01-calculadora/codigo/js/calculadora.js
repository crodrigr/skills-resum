const pantalla = document.getElementById('pantalla');
const historial = document.getElementById('historial');
let hayResultado = false;

// Cada botón llama a escribir con su símbolo
function escribir(tecla) {
  if (hayResultado) {
    // Tras un resultado, un número empieza otra cuenta; un operador la continúa
    const empiezaDeNuevo = pantalla.textContent === 'Error' || '0123456789,π(√('.includes(tecla);
    if (empiezaDeNuevo) {
      pantalla.textContent = '';
    } else if (tecla === '²') {
      pantalla.textContent = `(${pantalla.textContent})`;
    }
    hayResultado = false;
  }
  pantalla.textContent += tecla;
}

// Quita lo último escrito; 'mod' y '√(' se borran enteros
function borrar() {
  if (hayResultado) {
    pantalla.textContent = '';
    hayResultado = false;
    return;
  }
  pantalla.textContent = pantalla.textContent.replace(/(mod|√\(|.)$/, '');
}

// Cambia los símbolos de la pantalla por los de JavaScript. El orden importa.
function traducir(texto) {
  return texto
    .replace(/([0-9)π²])(?=[π√(])/g, '$1*')     // 2π es 2*π
    .replace(/([π)²])(?=[0-9])/g, '$1*')        // π2 es π*2
    .replaceAll(',', '.')
    .replace(/(^|[^0-9.])0+(?=[0-9])/g, '$1')   // 010 es 10
    .replace(/([0-9.]+|π)²/g, '($1**2)')        // al cuadrado
    .replaceAll('²', '**2')
    .replace(/([0-9.]+)%/g, '($1/100)')         // porcentaje
    .replaceAll('%', '/100')
    .replaceAll('mod', '%')                     // resto
    .replaceAll('×', ' * ')
    .replaceAll('÷', ' / ')
    .replaceAll('−', '-')
    .replace(/(?<!e)([+-])/g, ' $1 ')           // permite 5−−3
    .replaceAll('π', 'Math.PI')
    .replaceAll('√', 'Math.sqrt');
}

function calcular() {
  const cuenta = pantalla.textContent;
  if (cuenta === '') return;

  let texto = 'Error';
  try {
    const valor = eval(traducir(cuenta));
    // Dividir entre cero da Infinity o NaN: también es un error
    if (Number.isFinite(valor)) {
      // 12 cifras: así 0,1+0,2 muestra 0,3
      texto = String(Number(valor.toPrecision(12))).replace('.', ',');
    }
  } catch (error) {
    console.log(error.message); // la cuenta está mal escrita
  }

  pantalla.textContent = texto;
  historial.textContent += `${cuenta} = ${texto}\n`;
  historial.scrollTop = historial.scrollHeight;
  hayResultado = true;
}
