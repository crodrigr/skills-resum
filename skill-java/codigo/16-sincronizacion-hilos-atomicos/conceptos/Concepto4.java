public class Concepto4 {
    public static void main(String[] args) throws Exception {
        Object llave1 = new Object();
        Object llave2 = new Object();
        // Los dos piden primero llave1 y luego llave2: no se traban
        Runnable tarea = () -> {
            synchronized (llave1) {
                synchronized (llave2) {
                    System.out.println("Tengo las dos llaves");
                }
            }
        };
        Thread a = new Thread(tarea);
        Thread b = new Thread(tarea);
        a.start(); b.start();
        a.join();  b.join();
    }
}
