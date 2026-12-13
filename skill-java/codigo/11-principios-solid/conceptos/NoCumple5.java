public class NoCumple5 {
    public static void main(String[] args) {
        new Alarma().activar();
        // para usar una luz hay que modificar Alarma
    }
}

class Sirena {
    void emitir() { System.out.println("Uiii uiii"); }
}

class Alarma {
    private final Sirena sirena = new Sirena();  // atada a Sirena
    void activar() { sirena.emitir(); }
}
