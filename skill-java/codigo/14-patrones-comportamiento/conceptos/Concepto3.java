public class Concepto3 {
    public static void main(String[] args) {
        // Command: la accion es un objeto
        Runnable guardar = () -> System.out.println("Guardando");
        guardar.run();

        // Chain of Responsibility: pasa hasta que alguien pueda
        Aprobador jefe = new Aprobador("Jefe", 100,
                new Aprobador("Gerente", 1000, null));
        jefe.pedir(50);
        jefe.pedir(600);
    }
}

class Aprobador {
    private final String cargo;
    private final int limite;
    private final Aprobador siguiente;

    Aprobador(String cargo, int limite, Aprobador siguiente) {
        this.cargo = cargo; this.limite = limite; this.siguiente = siguiente;
    }

    void pedir(int monto) {
        if (monto <= limite) System.out.println(cargo + " aprueba " + monto);
        else if (siguiente != null) siguiente.pedir(monto);
        else System.out.println("Nadie aprueba " + monto);
    }
}
