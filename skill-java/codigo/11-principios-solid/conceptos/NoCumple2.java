public class NoCumple2 {
    public static void main(String[] args) {
        Dibujante d = new Dibujante();
        d.dibujar("cuadrado");
        d.dibujar("triangulo");
        d.dibujar("circulo");   // nadie lo agrego
    }
}

class Dibujante {
    void dibujar(String tipo) {
        if (tipo.equals("cuadrado")) System.out.println("[]");
        else if (tipo.equals("triangulo")) System.out.println("/\\");
        else System.out.println("No se dibujar " + tipo);
    }
}
