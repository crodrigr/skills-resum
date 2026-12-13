public class Concepto1 {
    public static void main(String[] args) throws Exception {
        Runnable tarea = () -> System.out.println("Trabajando en otro hilo");
        Thread hilo = new Thread(tarea);
        hilo.start();
        hilo.join();
    }
}
