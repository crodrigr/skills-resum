public class Ejemplo {
    public static void main(String[] args) {
        int total = 0; // acumulador
        for (int i = 1; i <= 5; i++) {
            total += i;
        }
        System.out.println("Suma 1..5 = " + total);

        int turno = 1;
        while (turno <= 3) {
            System.out.println("Atendiendo turno " + turno);
            turno++;
        }

        int intentos = 0;
        do {
            intentos++;
        } while (intentos < 0);
        System.out.println("do-while corrio " + intentos + " vez");

        for (int n = 1; n <= 6; n++) {
            if (n % 2 != 0) continue;
            System.out.print(n + " ");
        }
        System.out.println();
    }
}
