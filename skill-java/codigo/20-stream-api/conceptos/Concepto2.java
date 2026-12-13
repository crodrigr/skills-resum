import java.util.List;

public class Concepto2 {
    public static void main(String[] args) {
        List<String> frutas = List.of("uva", "banano", "kiwi");
        System.out.println(frutas.stream().filter(f -> f.length() > 3).toList());
        System.out.println(frutas.stream().map(f -> f.toUpperCase()).toList());

        List<List<String>> cajas = List.of(List.of("a", "b"), List.of("c"));
        System.out.println(cajas.stream().flatMap(c -> c.stream()).toList());
    }
}
