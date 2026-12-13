import java.util.*;

public class Concepto5 {
    public static void main(String[] args) {
        // Bridge: forma y color cambian por separado
        new Circulo(() -> "rojo").dibujar();
        new Circulo(() -> "azul").dibujar();

        // Flyweight: se reutiliza el mismo objeto
        System.out.println(Iconos.get("pdf") == Iconos.get("pdf"));
    }
}

interface Color { String nombre(); }

class Circulo {
    private final Color color;
    Circulo(Color color) { this.color = color; }
    void dibujar() { System.out.println("Circulo " + color.nombre()); }
}

class Iconos {
    private static final Map<String, Object> CACHE = new HashMap<>();
    static Object get(String tipo) {
        return CACHE.computeIfAbsent(tipo, t -> new Object());
    }
}
