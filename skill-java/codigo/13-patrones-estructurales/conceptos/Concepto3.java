public class Concepto3 {
    public static void main(String[] args) {
        new Cine().verPelicula();  // un solo llamado
    }
}

class Luces { void apagar() { System.out.println("Luces apagadas"); } }
class Proyector { void encender() { System.out.println("Proyector encendido"); } }

class Cine {                                   // la fachada
    void verPelicula() {
        new Luces().apagar();
        new Proyector().encender();
    }
}
