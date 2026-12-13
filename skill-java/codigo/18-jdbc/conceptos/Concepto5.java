public class Concepto5 {
    public static void main(String[] args) {
        // Sin base de datos: solo el reparto de tareas
        new Controlador(new Modelo(), new Vista()).mostrar();
    }
}

class Modelo {                      // los datos
    String paciente() { return "Ana"; }
}

class Vista {                       // lo que se ve
    void pintar(String nombre) { System.out.println("Paciente: " + nombre); }
}

class Controlador {                 // coordina
    private final Modelo modelo;
    private final Vista vista;
    Controlador(Modelo modelo, Vista vista) { this.modelo = modelo; this.vista = vista; }
    void mostrar() { vista.pintar(modelo.paciente()); }
}
