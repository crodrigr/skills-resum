import java.util.*;

public class Concepto2 {
    public static void main(String[] args) {
        Map<String, Integer> edades = new TreeMap<>();  // ordena claves
        edades.put("Luis", 15);
        edades.put("Ana", 34);
        edades.put("Luis", 16);   // misma clave: reemplaza
        System.out.println(edades);
        System.out.println(edades.get("Ana"));
        System.out.println(edades.containsKey("Eva"));
    }
}
