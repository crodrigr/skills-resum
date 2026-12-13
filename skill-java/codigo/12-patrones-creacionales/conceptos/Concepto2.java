public class Concepto2 {
    public static void main(String[] args) {
        Transporte t = Transporte.para(2);
        System.out.println(t.nombre());
        System.out.println(Transporte.para(500).nombre());
    }
}

interface Transporte {
    String nombre();

    static Transporte para(int km) {      // decide la clase
        return km < 10 ? new Bici() : new Bus();
    }
}
class Bici implements Transporte { public String nombre() { return "Bici"; } }
class Bus implements Transporte { public String nombre() { return "Bus"; } }
