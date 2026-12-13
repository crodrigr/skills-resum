import java.util.ArrayList;

public class Concepto3 {
    public static void main(String[] args) {
        ArrayList<String> compras = new ArrayList<>();
        compras.add("pan");
        compras.add("leche");
        compras.add("cafe");
        System.out.println(compras.get(1));
        compras.remove("pan");
        System.out.println(compras + " size=" + compras.size());
    }
}
