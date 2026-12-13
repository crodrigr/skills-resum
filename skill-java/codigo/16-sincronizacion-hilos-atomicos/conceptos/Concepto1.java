public class Concepto1 {
    public static void main(String[] args) {
        // Dos cajeros leen el mismo saldo antes de guardar
        int saldo = 100;
        int leidoPorA = saldo;
        int leidoPorB = saldo;
        saldo = leidoPorA + 50;
        saldo = leidoPorB + 30;   // pisa el deposito de A
        System.out.println("Saldo: " + saldo + " (debia ser 180)");
    }
}
