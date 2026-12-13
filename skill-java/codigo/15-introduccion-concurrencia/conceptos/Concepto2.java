public class Concepto2 {
    public static void main(String[] args) throws Exception {
        Runnable quien = () ->
                System.out.println("Corro en: " + Thread.currentThread().getName());

        Thread t = new Thread(quien, "ayudante");
        t.run();     // llamada normal, sigue en main
        t.start();   // ahora si, hilo nuevo
        t.join();
    }
}
