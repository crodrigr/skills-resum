public class NoCumple1 {
    public static void main(String[] args) {
        Factura f = new Factura(100);
        f.imprimir();
        f.guardar();
    }
}

class Factura {   // calcula, imprime Y guarda
    int valor;
    Factura(int valor) { this.valor = valor; }

    int total() { return valor + 19; }
    void imprimir() { System.out.println("Total: " + total()); }
    void guardar() { System.out.println("Guardando en la base de datos"); }
}
