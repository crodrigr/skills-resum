import java.util.*;

public class Concepto1 {
    public static void main(String[] args) {
        Set<Integer> a = new TreeSet<>(List.of(1, 2, 3));
        Set<Integer> b = new TreeSet<>(List.of(2, 3, 4));

        Set<Integer> union = new TreeSet<>(a);
        union.addAll(b);
        Set<Integer> comun = new TreeSet<>(a);
        comun.retainAll(b);
        System.out.println("Union: " + union);
        System.out.println("Interseccion: " + comun);
    }
}
