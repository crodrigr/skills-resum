public class Concepto3 {
    public static void main(String[] args) {
        Producto p = new Producto("Cuaderno", 3500);
        System.out.println(p.nombre + " cuesta " + p.precio);
    }
}

class Producto {
    String nombre;
    int precio;

    Producto(String nombre, int precio) {
        this.nombre = nombre;  // this: el de este objeto
        this.precio = precio;
    }
}
