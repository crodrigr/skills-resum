import java.util.ArrayList;

public class Solucion {
    public static void main(String[] args) {
        int[] datos = {12, 7, 25, 3};
        int mayor = datos[0];
        ArrayList<Integer> grandes = new ArrayList<>();
        for (int d : datos) {
            if (d > mayor) mayor = d;
            if (d > 10) grandes.add(d);
        }
        System.out.println("Mayor: " + mayor);
        System.out.println("Mayores que 10: " + grandes);
    }
}
