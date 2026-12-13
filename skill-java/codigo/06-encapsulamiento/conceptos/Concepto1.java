public class Concepto1 {
    public static void main(String[] args) {
        Caja c = new Caja();
        c.abrir();
        // c.clave = 0;  // NO compila: clave es private
    }
}

class Caja {
    private int clave = 1234;  // solo Caja la ve

    void abrir() {
        System.out.println("Clave de " + String.valueOf(clave).length() + " cifras");
    }
}
