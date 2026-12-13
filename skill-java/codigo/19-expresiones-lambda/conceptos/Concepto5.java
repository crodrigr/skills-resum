import java.util.function.Predicate;

public class Concepto5 {
    public static void main(String[] args) {
        Predicate<String> vacio = t -> t.isEmpty();
        System.out.println(vacio.test(""));
        System.out.println(vacio.test("hola"));
        System.out.println(vacio.negate().test("hola"));
    }
}
