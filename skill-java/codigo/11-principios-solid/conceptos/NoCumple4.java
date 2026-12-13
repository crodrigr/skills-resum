public class NoCumple4 {
    public static void main(String[] args) {
        Maquina m = new ImpresoraSimple();
        m.imprimir();
        try {
            m.escanear();
        } catch (UnsupportedOperationException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}

interface Maquina {       // demasiado grande
    void imprimir();
    void escanear();
}

class ImpresoraSimple implements Maquina {
    public void imprimir() { System.out.println("Imprimiendo"); }
    public void escanear() {  // obligada a implementarlo
        throw new UnsupportedOperationException("no tengo escaner");
    }
}
