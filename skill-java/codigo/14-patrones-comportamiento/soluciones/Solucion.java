import java.util.ArrayList;
import java.util.List;

public class Solucion {
    public static void main(String[] args) {
        List<Comando> cola = new ArrayList<>();
        cola.add(() -> System.out.println("Encender luz"));
        cola.add(() -> System.out.println("Abrir puerta"));
        for (Comando c : cola) {
            c.ejecutar();
        }
    }
}

interface Comando { void ejecutar(); }
