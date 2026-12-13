public class Concepto2 {
    public static void main(String[] args) {
        int[][] m = {
            {1, 2, 3},
            {4, 5, 6}
        };
        System.out.println(m[1][2]);  // fila 1, columna 2
        for (int[] fila : m) {
            for (int n : fila) System.out.print(n + " ");
            System.out.println();
        }
    }
}
