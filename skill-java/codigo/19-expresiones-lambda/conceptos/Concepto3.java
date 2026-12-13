import java.util.*;
import java.util.function.Supplier;

public class Concepto3 {
    public static void main(String[] args) {
        Supplier<String> saludo = () -> "Buenos dias";
        Supplier<List<String>> listaNueva = ArrayList::new;
        System.out.println(saludo.get());
        System.out.println(listaNueva.get());
    }
}
