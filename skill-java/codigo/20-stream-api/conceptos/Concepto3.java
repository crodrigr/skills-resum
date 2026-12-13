import java.util.List;

public class Concepto3 {
    public static void main(String[] args) {
        List<Integer> notas = List.of(2, 5, 4);
        System.out.println(notas.stream().sorted().toList());
        notas.stream().forEach(n -> System.out.println("Nota " + n));
        System.out.println(notas.stream().anyMatch(n -> n < 3));
    }
}
