public class Concepto4 {
    public static void main(String[] args) throws Exception {
        Thread vigilante = new Thread(() -> {
            while (!Thread.currentThread().isInterrupted()) {
                // trabaja hasta que le pidan parar
            }
            System.out.println("Me pidieron parar, salgo");
        });
        vigilante.start();
        Thread.sleep(100);
        vigilante.interrupt();
        vigilante.join();
    }
}
