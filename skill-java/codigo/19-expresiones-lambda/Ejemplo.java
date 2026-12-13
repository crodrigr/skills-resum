import java.util.List;
import java.util.function.Consumer;
import java.util.function.Function;
import java.util.function.Predicate;
import java.util.function.Supplier;

public class Ejemplo {
    interface Operacion { int calcular(int a, int b); }

    public static void main(String[] args) {
        Consumer<String> saludar = n -> System.out.println("Hola " + n);
        Supplier<String> clinica = () -> "MediSalud";
        Function<String, Integer> largo = s -> s.length();
        Predicate<Integer> esMayor = edad -> edad >= 18;
        Operacion sumar = (a, b) -> a + b;

        saludar.accept("Ana");
        System.out.println(clinica.get());
        System.out.println("Letras: " + largo.apply("Marta"));
        System.out.println("Mayor: " + esMayor.test(15));
        System.out.println("Suma: " + sumar.calcular(2, 3));

        List.of("Luis", "Eva").forEach(saludar);
    }
}
