public class Solucion {
    public static void main(String[] args) {
        System.out.println(Figuras.crear("circulo").nombre());
        System.out.println(Figuras.crear("cuadrado").nombre());
    }
}

interface Figura { String nombre(); }

class Figuras {
    static Figura crear(String tipo) {
        if (tipo.equals("circulo")) return () -> "Circulo";
        return () -> "Cuadrado";
    }
}
