const producto = {
  nombre: 'Café',
  precio: 4.5,
  precioConIva: function () {
    return this.precio * 1.21;
  },
  descripcion() {
    return `${this.nombre}: $${this.precio}`;
  },
  sumar(a,b) {
    return a + b;
  }
};

console.log(producto.precioConIva());
console.log(producto.descripcion());
console.log(typeof producto.descripcion);
console.log(producto);
console.log(producto.sumar(10,5));