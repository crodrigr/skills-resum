import java.util.List;
import java.util.function.Consumer;

public class Concepto2 {
    public static void main(String[] args) {
        Consumer<String> imprimir = t -> System.out.println("-> " + t);
        imprimir.accept("hola");
        List.of("a", "b").forEach(imprimir);
    }
}
