public class Concepto1 {
    public static void main(String[] args) {
        Factura f = new Factura(100);
        new Impresora().imprimir(f);
    }
}

class Factura {                 // solo guarda y calcula
    int valor;
    Factura(int valor) { this.valor = valor; }
    int total() { return valor + 19; }
}

class Impresora {               // solo imprime
    void imprimir(Factura f) { System.out.println("Total: " + f.total()); }
}
