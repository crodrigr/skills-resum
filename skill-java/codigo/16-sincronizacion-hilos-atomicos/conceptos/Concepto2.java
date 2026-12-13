public class Concepto2 {
    public static void main(String[] args) throws Exception {
        Cuenta c = new Cuenta();
        Runnable depositos = () -> {
            for (int i = 0; i < 1000; i++) c.depositar(1);
        };
        Thread a = new Thread(depositos);
        Thread b = new Thread(depositos);
        a.start(); b.start();
        a.join();  b.join();
        System.out.println(c.saldo);
    }
}

class Cuenta {
    int saldo;
    synchronized void depositar(int monto) {  // un hilo a la vez
        saldo += monto;
    }
}
