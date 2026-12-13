public class Concepto4 {
    public static void main(String[] args) {
        for (int i = 1; i <= 10; i++) {
            if (i == 2) continue;  // salta el 2
            if (i == 5) break;     // termina en el 5
            System.out.println(i);
        }
    }
}
