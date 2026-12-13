import java.util.function.Function;

public class Concepto4 {
    public static void main(String[] args) {
        Function<Integer, Integer> doble = n -> n * 2;
        Function<Integer, String> etiqueta = n -> "Total: " + n;
        System.out.println(doble.apply(8));
        System.out.println(doble.andThen(etiqueta).apply(8));
    }
}
