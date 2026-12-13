public class Concepto2 {
    public static void main(String[] args) {
        Auto rojo = new Auto();
        Auto azul = new Auto();
        rojo.velocidad = 80;
        azul.velocidad = 50;
        System.out.println("Rojo: " + rojo.velocidad);
        System.out.println("Azul: " + azul.velocidad);
    }
}

class Auto {
    int velocidad;  // cada objeto tiene la suya
}
