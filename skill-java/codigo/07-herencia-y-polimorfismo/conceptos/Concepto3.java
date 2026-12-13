public class Concepto3 {
    public static void main(String[] args) {
        Impresora i = new ImpresoraColor();
        i.imprimir("hola");      // sobre-escritura
        i.imprimir("hola", 2);   // sobrecarga
    }
}

class Impresora {
    void imprimir(String t) { System.out.println("Gris: " + t); }
    void imprimir(String t, int copias) {       // sobrecarga
        System.out.println(copias + " copias de " + t);
    }
}

class ImpresoraColor extends Impresora {
    @Override
    void imprimir(String t) { System.out.println("Color: " + t); }
}
