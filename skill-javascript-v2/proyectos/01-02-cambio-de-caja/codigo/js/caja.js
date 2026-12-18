// Los 10 productos: cada uno es un objeto dentro de una lista (arreglo)
const productos = [
  { icono: '☕', nombre: 'Café tinto', precio: 3 },
  { icono: '🥛', nombre: 'Café con leche', precio: 5 },
  { icono: '🍵', nombre: 'Aromática', precio: 4 },
  { icono: '🍫', nombre: 'Chocolate', precio: 6 },
  { icono: '🧃', nombre: 'Jugo natural', precio: 7 },
  { icono: '🥐', nombre: 'Croissant', precio: 5 },
  { icono: '🥟', nombre: 'Empanada', precio: 4 },
  { icono: '🍰', nombre: 'Porción de torta', precio: 9 },
  { icono: '🍪', nombre: 'Galleta', precio: 2 },
  { icono: '🥪', nombre: 'Sándwich', precio: 12 },
];

// Denominaciones disponibles, de mayor a menor
const billetes = [100, 50, 20, 10, 5, 1];

// Cuántas unidades lleva el cliente de cada producto (mismo orden)
const cantidades = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

// Crea un botón por cada producto
function pintarProductos() {
  let html = '';
  for (let i = 0; i < productos.length; i += 1) {
    const p = productos[i];
    html += `<button class="producto" onclick="agregar(${i})">
      <span class="icono">${p.icono}</span>
      <span>${p.nombre}</span>
      <strong>$${p.precio}</strong>
    </button>`;
  }
  document.getElementById('productos').innerHTML = html;
}

function calcularTotal() {
  let total = 0;
  for (let i = 0; i < productos.length; i += 1) {
    total += productos[i].precio * cantidades[i];
  }
  return total;
}

function pintarCuenta() {
  let html = '';
  for (let i = 0; i < productos.length; i += 1) {
    if (cantidades[i] > 0) {
      html += `<li>
        <button onclick="quitar(${i})">−</button>
        <span>${cantidades[i]}</span>
        <button onclick="agregar(${i})">+</button>
        <span class="nombre">${productos[i].nombre}</span>
        <span class="subtotal">$${productos[i].precio * cantidades[i]}</span>
      </li>`;
    }
  }
  document.getElementById('cuenta').innerHTML = html || '<li class="vacia">La cuenta está vacía.</li>';
  document.getElementById('total').textContent = `$${calcularTotal()}`;
}

function pintarVuelto() {
  const total = calcularTotal();
  const texto = document.getElementById('pago').value;
  const pago = Number(texto);
  let mensaje = '';
  let lista = '';

  if (total === 0) {
    mensaje = 'Agregá productos.';
  } else if (texto === '') {
    mensaje = 'Ingresá con cuánto paga.';
  } else if (pago < 0 || pago % 1 !== 0) {
    mensaje = 'Solo números enteros.';
  } else if (pago < total) {
    mensaje = `Faltan $${total - pago}`;
  } else {
    let resto = pago - total;
    mensaje = `Vuelto: $${resto}`;

    // De mayor a menor: cuántos caben de cada billete
    for (const billete of billetes) {
      const cuantos = (resto - resto % billete) / billete;
      const tipo = (billete === 1 && 'moneda') || 'billete';
      if (cuantos > 0) {
        lista += `<li class="b${billete}">${cuantos} × ${tipo} de $${billete}</li>`;
      }
      resto %= billete;
    }
  }

  document.getElementById('vuelto').textContent = mensaje;
  document.getElementById('billetes').innerHTML = lista;
}

function actualizar() {
  pintarCuenta();
  pintarVuelto();
}

function agregar(i) {
  cantidades[i] += 1;
  actualizar();
}

function quitar(i) {
  cantidades[i] -= 1;
  actualizar();
}

function nuevaVenta() {
  for (let i = 0; i < cantidades.length; i += 1) {
    cantidades[i] = 0;
  }
  document.getElementById('pago').value = '';
  actualizar();
}

function pagarCon(valor) {
  document.getElementById('pago').value = valor;
  pintarVuelto();
}

function pagarExacto() {
  pagarCon(calcularTotal());
}

pintarProductos();
actualizar();
