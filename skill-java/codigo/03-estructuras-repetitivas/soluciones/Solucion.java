public class Solucion {
    public static void main(String[] args) {
        int suma = 0;
        for (int i = 1; i <= 5; i++) {
            System.out.println("4 x " + i + " = " + (4 * i));
            suma += 4 * i;
        }
        System.out.println("Suma: " + suma);
    }
}
