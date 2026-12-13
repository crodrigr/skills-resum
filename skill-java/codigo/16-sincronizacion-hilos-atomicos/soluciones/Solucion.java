import java.util.concurrent.atomic.AtomicInteger;

public class Solucion {
    public static void main(String[] args) throws InterruptedException {
        AtomicInteger vendidas = new AtomicInteger();
        Thread[] cajas = new Thread[3];
        for (int i = 0; i < cajas.length; i++) {
            cajas[i] = new Thread(() -> {
                for (int j = 0; j < 1000; j++) vendidas.incrementAndGet();
            });
            cajas[i].start();
        }
        for (Thread caja : cajas) caja.join();
        System.out.println("Vendidas: " + vendidas.get());
    }
}
