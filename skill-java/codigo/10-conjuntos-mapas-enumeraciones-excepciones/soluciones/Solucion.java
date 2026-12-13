import java.util.Map;
import java.util.TreeMap;

public class Solucion {
    public static void main(String[] args) {
        Map<String, Integer> inventario = new TreeMap<>();
        inventario.put("manzana", 3);
        inventario.put("pera", 0);
        for (String fruta : inventario.keySet()) {
            try {
                if (inventario.get(fruta) == 0) {
                    throw new IllegalStateException("sin stock de " + fruta);
                }
                System.out.println(fruta + ": " + inventario.get(fruta));
            } catch (IllegalStateException e) {
                System.out.println("Error: " + e.getMessage());
            }
        }
    }
}
