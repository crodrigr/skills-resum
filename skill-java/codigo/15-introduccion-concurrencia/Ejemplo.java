public class Ejemplo {
    public static void main(String[] args) throws InterruptedException {
        Thread laboratorio = new Thread(() -> preparar("laboratorio", 100));
        Thread rayos = new Thread(() -> preparar("rayos X", 300));

        laboratorio.start();
        rayos.start();
        System.out.println("main sigue trabajando");

        laboratorio.join();
        rayos.join();
        System.out.println("Todos los informes listos");
    }

    static void preparar(String informe, int milisegundos) {
        try {
            Thread.sleep(milisegundos);
            System.out.println("Listo: " + informe);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }
}
