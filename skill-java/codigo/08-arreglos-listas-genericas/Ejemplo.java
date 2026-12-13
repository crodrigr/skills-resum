import java.util.ArrayList;

public class Ejemplo {
    public static void main(String[] args) {
        int[] edades = {34, 15, 70};
        System.out.println("Primera: " + edades[0] + ", total: " + edades.length);

        int[][] turnos = { {8, 9}, {14, 15} };
        System.out.println("Fila 1, columna 0: " + turnos[1][0]);

        ArrayList<String> sala = new ArrayList<>();
        sala.add("Ana");
        sala.add("Luis");
        sala.add("Marta");
        sala.remove("Luis");
        System.out.println(sala + " -> " + sala.size() + " en espera");

        Caja<Integer> caja = new Caja<>(7);
        System.out.println("En la caja: " + caja.ver());
    }
}

class Caja<T> {
    private T dato;
    Caja(T dato) { this.dato = dato; }
    T ver() { return dato; }
}
