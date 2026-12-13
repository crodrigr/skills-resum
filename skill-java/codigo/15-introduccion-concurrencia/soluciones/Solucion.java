public class Solucion {
    public static void main(String[] args) throws InterruptedException {
        Thread contador = new Thread(() -> {
            for (int i = 1; i <= 3; i++) {
                System.out.println("Cuenta " + i);
            }
        });
        contador.start();
        contador.join();
        System.out.println("Fin");
    }
}
