public class Concepto2 {
    public static void main(String[] args) {
        Figura[] figuras = { new Cuadrado(), new Triangulo() };
        for (Figura f : figuras) f.dibujar();
        // una figura nueva = una clase nueva; este for no cambia
    }
}

interface Figura { void dibujar(); }
class Cuadrado implements Figura {
    public void dibujar() { System.out.println("[]"); }
}
class Triangulo implements Figura {
    public void dibujar() { System.out.println("/\\"); }
}
