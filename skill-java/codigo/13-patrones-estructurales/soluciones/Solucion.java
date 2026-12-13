public class Solucion {
    public static void main(String[] args) {
        Mensaje m = new Mayusculas(new Signos(new Simple()));
        System.out.println(m.texto());
    }
}

interface Mensaje { String texto(); }

class Simple implements Mensaje {
    public String texto() { return "Hola"; }
}

class Signos implements Mensaje {
    private final Mensaje base;
    Signos(Mensaje base) { this.base = base; }
    public String texto() { return "¡" + base.texto() + "!"; }
}

class Mayusculas implements Mensaje {
    private final Mensaje base;
    Mayusculas(Mensaje base) { this.base = base; }
    public String texto() { return base.texto().toUpperCase(); }
}
