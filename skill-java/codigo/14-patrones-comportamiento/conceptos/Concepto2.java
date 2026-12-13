import java.util.function.IntBinaryOperator;

public class Concepto2 {
    public static void main(String[] args) {
        // Strategy: cambio el algoritmo
        IntBinaryOperator operacion = (a, b) -> a + b;
        System.out.println(operacion.applyAsInt(6, 2));
        operacion = (a, b) -> a * b;
        System.out.println(operacion.applyAsInt(6, 2));

        // State: el objeto se comporta segun su estado
        Semaforo s = Semaforo.ROJO;
        s = s.siguiente();
        System.out.println(s);

        // Template Method: pasos fijos, un detalle cambia
        new Te().preparar();
    }
}

enum Semaforo {
    ROJO, VERDE;
    Semaforo siguiente() { return this == ROJO ? VERDE : ROJO; }
}

abstract class Bebida {
    void preparar() {
        System.out.println("Hervir agua");
        agregar();
        System.out.println("Servir");
    }
    abstract void agregar();
}

class Te extends Bebida {
    void agregar() { System.out.println("Poner el te"); }
}
