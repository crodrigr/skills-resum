public class Concepto3 {
    public static void main(String[] args) {
        Gerente g = new Gerente();
        g.mostrar();
    }
}

class Trabajador {
    protected int sueldo = 1000;  // paquete y subclases
}

class Gerente extends Trabajador {
    void mostrar() {
        System.out.println("Sueldo con bono: " + (sueldo + 500));
    }
}
