public class Concepto4 {
    public static void main(String[] args) {
        Calculadora c = new Calculadora();
        c.saludar();                                   // void
        int doble = c.doble(4);                        // devuelve un valor
        System.out.println(doble);
        System.out.println(Calculadora.triple(4));     // static: sin new
    }
}

class Calculadora {
    void saludar() { System.out.println("Listo para calcular"); }
    int doble(int n) { return n * 2; }
    static int triple(int n) { return n * 3; }
}
