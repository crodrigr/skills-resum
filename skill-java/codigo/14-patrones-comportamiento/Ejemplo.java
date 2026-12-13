import java.util.ArrayList;
import java.util.List;

public class Ejemplo {
    public static void main(String[] args) {
        // Observer
        Turnero turnero = new Turnero();
        turnero.suscribir(t -> System.out.println("Pantalla: turno " + t));
        turnero.suscribir(t -> System.out.println("Celular: turno " + t));
        turnero.llamar(7);

        // Strategy
        Cobro normal = precio -> precio;
        Cobro afiliado = precio -> precio / 2;
        for (Cobro estrategia : new Cobro[] { normal, afiliado }) {
            System.out.println("Pagas " + estrategia.total(80));
        }
    }
}

interface Oyente { void avisar(int turno); }

interface Cobro { int total(int precio); }

class Turnero {
    private final List<Oyente> oyentes = new ArrayList<>();

    void suscribir(Oyente o) { oyentes.add(o); }

    void llamar(int turno) {
        for (Oyente o : oyentes) o.avisar(turno);
    }
}
