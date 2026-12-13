public class Concepto4 {
    public static void main(String[] args) {
        Imprimible simple = new ImpresoraSimple();
        simple.imprimir();
        Escaneable completa = new Multifuncion();
        completa.escanear();
    }
}

interface Imprimible { void imprimir(); }
interface Escaneable { void escanear(); }

class ImpresoraSimple implements Imprimible {
    public void imprimir() { System.out.println("Imprimiendo"); }
}

class Multifuncion implements Imprimible, Escaneable {
    public void imprimir() { System.out.println("Imprimiendo"); }
    public void escanear() { System.out.println("Escaneando"); }
}
