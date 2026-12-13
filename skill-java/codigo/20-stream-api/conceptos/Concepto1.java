import java.util.*;
import java.util.stream.Stream;

public class Concepto1 {
    public static void main(String[] args) {
        System.out.println(List.of(1, 2).stream().toList());
        System.out.println(Stream.of("x", "y").toList());
        int[] numeros = {3, 4, 5};
        System.out.println(Arrays.stream(numeros).sum());
    }
}
