public class Concepto5 {
    public static void main(String[] args) {
        new Alarma(new Sirena()).activar();
        new Alarma(new Luz()).activar();
    }
}

interface Senal { void emitir(); }
class Sirena implements Senal {
    public void emitir() { System.out.println("Uiii uiii"); }
}
class Luz implements Senal {
    public void emitir() { System.out.println("Luz roja"); }
}

class Alarma {
    private final Senal senal;           // depende de la interfaz
    Alarma(Senal senal) { this.senal = senal; }
    void activar() { senal.emitir(); }
}
