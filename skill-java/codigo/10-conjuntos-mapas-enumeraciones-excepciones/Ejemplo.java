import java.util.Set;
import java.util.TreeSet;
import java.util.Map;
import java.util.TreeMap;

public class Ejemplo {
    enum Estado { PENDIENTE, ATENDIDO }

    public static void main(String[] args) {
        Set<String> areas = new TreeSet<>();
        areas.add("Pediatria");
        areas.add("Cardiologia");
        areas.add("Pediatria"); // repetido: se ignora
        System.out.println("Areas: " + areas);

        Map<String, Estado> turnos = new TreeMap<>();
        turnos.put("Luis", Estado.PENDIENTE);
        turnos.put("Ana", Estado.ATENDIDO);
        System.out.println("Turnos: " + turnos);

        try {
            reservar(0);
        } catch (SinCupoException e) {
            System.out.println("Error: " + e.getMessage());
        } finally {
            System.out.println("Fin de la reserva");
        }
    }

    static void reservar(int cupos) throws SinCupoException {
        if (cupos == 0) throw new SinCupoException("no hay cupos");
    }
}

class SinCupoException extends Exception {
    SinCupoException(String mensaje) { super(mensaje); }
}
