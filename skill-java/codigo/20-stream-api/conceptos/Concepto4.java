import java.util.List;
import java.util.stream.Stream;

public class Concepto4 {
    public static void main(String[] args) {
        List<Integer> datos = List.of(1, 2, 3);
        Stream<Integer> s = datos.stream().map(n -> {
            System.out.println("procesando " + n);
            return n * 10;
        });
        System.out.println("Todavia no pasa nada");
        System.out.println(s.toList());          // ahora si
        System.out.println("Original: " + datos);
        // s.toList() otra vez daria error
    }
}
