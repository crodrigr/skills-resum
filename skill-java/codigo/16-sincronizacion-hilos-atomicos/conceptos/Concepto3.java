import java.util.concurrent.atomic.AtomicInteger;

public class Concepto3 {
    public static void main(String[] args) {
        AtomicInteger visitas = new AtomicInteger();
        System.out.println(visitas.incrementAndGet());
        System.out.println(visitas.addAndGet(10));
        System.out.println(visitas.get());
    }
}
