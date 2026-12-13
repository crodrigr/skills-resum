public class Concepto4 {
    public static void main(String[] args) {
        try {
            int[] notas = {5, 4};
            System.out.println(notas[2]);       // no existe
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Posicion invalida");
        } finally {
            System.out.println("Siempre pasa por aqui");
        }

        try {
            throw new IllegalArgumentException("edad negativa");
        } catch (IllegalArgumentException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}
