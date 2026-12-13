public class Solucion {
    public static void main(String[] args) {
        int nota = 85;
        if (nota >= 90) {
            System.out.println("Excelente");
        } else if (nota >= 60) {
            System.out.println("Aprobado");
        } else {
            System.out.println("Reprobado");
        }
        System.out.println(nota % 2 == 0 ? "Par" : "Impar");
    }
}
