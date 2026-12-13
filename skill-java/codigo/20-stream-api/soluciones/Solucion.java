import java.util.List;

public class Solucion {
    public static void main(String[] args) {
        List<String> palabras = List.of("mesa", "sol", "ventana", "pan");
        System.out.println(palabras.stream()
                .filter(p -> p.length() > 3)
                .map(p -> p.toUpperCase())
                .toList());
        System.out.println("Alguna con p: " + palabras.stream().anyMatch(p -> p.startsWith("p")));
    }
}
