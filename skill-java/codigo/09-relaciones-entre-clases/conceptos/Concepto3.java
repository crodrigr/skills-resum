public class Concepto3 {
    public static void main(String[] args) {
        Casa casa = new Casa();   // crea sus habitaciones
        System.out.println(casa.habitacion.nombre);
        // al perder la casa, se pierde la habitacion
    }
}

class Habitacion {
    String nombre;
    Habitacion(String nombre) { this.nombre = nombre; }
}

class Casa {
    final Habitacion habitacion = new Habitacion("Sala");  // la crea
}
