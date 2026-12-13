public class Concepto5 {
    public static void main(String[] args) {
        Par<String> nombres = new Par<>("Ana", "Luis");
        Par<Integer> numeros = new Par<>(3, 7);
        System.out.println(nombres.primero());
        System.out.println(numeros.primero() + numeros.segundo());
        // new Par<Integer>("x", 2)  // NO compila
    }
}

class Par<T> {       // T se decide al usarla
    private final T a, b;
    Par(T a, T b) { this.a = a; this.b = b; }
    T primero() { return a; }
    T segundo() { return b; }
}
