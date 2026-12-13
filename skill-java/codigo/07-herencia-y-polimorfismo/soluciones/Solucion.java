public class Solucion {
    public static void main(String[] args) {
        Figura[] figuras = { new Cuadrado(3), new Rectangulo(4, 5) };
        for (Figura f : figuras) {
            System.out.println("Area: " + f.area());
        }
    }
}

interface Figura {
    double area();
}

class Cuadrado implements Figura {
    double lado;
    Cuadrado(double lado) { this.lado = lado; }
    public double area() { return lado * lado; }
}

class Rectangulo implements Figura {
    double base, altura;
    Rectangulo(double base, double altura) { this.base = base; this.altura = altura; }
    public double area() { return base * altura; }
}
