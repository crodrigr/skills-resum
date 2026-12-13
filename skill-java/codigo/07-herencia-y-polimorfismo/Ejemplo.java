public class Ejemplo {
    public static void main(String[] args) {
        Empleado[] equipo = { new Medico("Ana"), new Auxiliar("Luis") };
        for (Empleado e : equipo) {
            System.out.println(e.nombre + " cobra " + e.pago());
        }
    }
}

abstract class Empleado {
    String nombre;

    Empleado(String nombre) {
        this.nombre = nombre;
    }

    abstract int pago(); // cada hijo decide
}

class Medico extends Empleado {
    Medico(String nombre) { super(nombre); }

    @Override
    int pago() { return 5000; }
}

class Auxiliar extends Empleado {
    Auxiliar(String nombre) { super(nombre); }

    @Override
    int pago() { return 2500; }
}
