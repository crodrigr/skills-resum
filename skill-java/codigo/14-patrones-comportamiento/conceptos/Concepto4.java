import java.util.*;

public class Concepto4 {
    public static void main(String[] args) {
        // Iterator: recorrer sin saber como esta guardado
        Iterator<String> it = List.of("a", "b").iterator();
        while (it.hasNext()) System.out.println(it.next());

        // Memento: guardar para deshacer
        Deque<String> historial = new ArrayDeque<>();
        String texto = "Hola";
        historial.push(texto);
        texto = "Hola mundo";
        System.out.println(texto);
        texto = historial.pop();   // deshacer
        System.out.println(texto);
    }
}
