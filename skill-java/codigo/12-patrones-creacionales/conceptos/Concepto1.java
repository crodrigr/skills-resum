public class Concepto1 {
    public static void main(String[] args) {
        Contador.get().sumar();
        Contador.get().sumar();   // es el mismo objeto
        System.out.println(Contador.get().valor);
    }
}

class Contador {
    private static final Contador UNICO = new Contador();
    int valor;
    private Contador() { }
    static Contador get() { return UNICO; }
    void sumar() { valor++; }
}
