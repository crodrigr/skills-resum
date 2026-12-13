import java.util.concurrent.atomic.AtomicInteger;

public class Ejemplo {
    static int seguro = 0;
    static final AtomicInteger atomico = new AtomicInteger();

    static synchronized void sumar() {
        seguro++;
    }

    public static void main(String[] args) throws InterruptedException {
        Runnable tarea = () -> {
            for (int i = 0; i < 10_000; i++) {
                sumar();
                atomico.incrementAndGet();
            }
        };

        Thread a = new Thread(tarea);
        Thread b = new Thread(tarea);
        a.start();
        b.start();
        a.join();
        b.join();

        System.out.println("synchronized: " + seguro);
        System.out.println("atomico: " + atomico.get());
    }
}
