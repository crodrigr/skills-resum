public class Concepto3 {
    public static void main(String[] args) {
        int entero = 7;
        double decimal = entero;       // implicita
        int recortado = (int) 9.8;     // explicita
        int numero = Integer.parseInt("15");
        String texto = String.valueOf(numero);
        System.out.println(decimal);
        System.out.println(recortado);
        System.out.println(numero + 1);
        System.out.println(texto + 1);
    }
}
