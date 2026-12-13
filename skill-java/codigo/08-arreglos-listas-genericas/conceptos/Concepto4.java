import java.util.LinkedList;

public class Concepto4 {
    public static void main(String[] args) {
        LinkedList<String> fila = new LinkedList<>();
        fila.add("Ana");
        fila.add("Luis");
        fila.addFirst("Urgencia");   // entra por delante
        System.out.println(fila);
        System.out.println("Atiende: " + fila.removeFirst());
        System.out.println(fila);
    }
}
