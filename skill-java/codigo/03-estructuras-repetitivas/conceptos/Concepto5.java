public class Concepto5 {
    public static void main(String[] args) {
        int[] ventas = {20, 50, 30};
        int cuantas = 0;  // contador: +1
        int total = 0;    // acumulador: +valor
        for (int v : ventas) {
            cuantas++;
            total += v;
        }
        System.out.println(cuantas + " ventas, total " + total);
    }
}
