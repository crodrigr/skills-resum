public class Concepto3 {
    public static void main(String[] args) throws Exception {
        Thread lento = new Thread(() -> {
            try {
                Thread.sleep(200);                 // pausa
                System.out.println("Ya termine");
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        });
        lento.start();
        System.out.println("Esperando...");
        lento.join();                              // main espera
        System.out.println("Sigo");
    }
}
