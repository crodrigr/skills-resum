public class Concepto5 {
    public static void main(String[] args) {
        Pato p = new Pato();
        p.volar();
        p.nadar();
    }
}

interface Volador { void volar(); }
interface Nadador { void nadar(); }

class Pato implements Volador, Nadador {
    public void volar() { System.out.println("El pato vuela"); }
    public void nadar() { System.out.println("El pato nada"); }
}
