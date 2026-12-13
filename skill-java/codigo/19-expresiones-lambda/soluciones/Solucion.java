import java.util.function.Function;
import java.util.function.Predicate;

public class Solucion {
    public static void main(String[] args) {
        Predicate<Integer> esPar = n -> n % 2 == 0;
        Function<Integer, Integer> cuadrado = n -> n * n;
        for (int i = 1; i <= 6; i++) {
            if (esPar.test(i)) {
                System.out.println(cuadrado.apply(i));
            }
        }
    }
}
