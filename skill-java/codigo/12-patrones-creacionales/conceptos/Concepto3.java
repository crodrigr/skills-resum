public class Concepto3 {
    static void armar(Fabrica f) {
        System.out.println(f.fondo() + " + " + f.letra());
    }

    public static void main(String[] args) {
        armar(new FabricaClara());
        armar(new FabricaOscura());  // toda la familia cambia junta
    }
}

interface Fabrica { String fondo(); String letra(); }
class FabricaClara implements Fabrica {
    public String fondo() { return "fondo blanco"; }
    public String letra() { return "letra negra"; }
}
class FabricaOscura implements Fabrica {
    public String fondo() { return "fondo negro"; }
    public String letra() { return "letra blanca"; }
}
