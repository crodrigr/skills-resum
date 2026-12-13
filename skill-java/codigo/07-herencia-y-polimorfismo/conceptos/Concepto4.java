public class Concepto4 {
    public static void main(String[] args) {
        Vehiculo v = new Bicicleta();   // new Vehiculo() NO compila
        System.out.println("Ruedas: " + v.ruedas());
        v.moverse();
    }
}

abstract class Vehiculo {
    abstract int ruedas();  // sin cuerpo: lo completa la hija
    void moverse() { System.out.println("Avanzando"); }
}

class Bicicleta extends Vehiculo {
    int ruedas() { return 2; }
}
