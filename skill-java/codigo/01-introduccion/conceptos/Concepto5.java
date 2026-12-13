public class Concepto5 {
    public static void main(String[] args) {
        int edad = 20;            // variable
        edad = 21;                // puede cambiar
        final double IVA = 0.19;  // constante
        // IVA = 0.20;            // esto NO compila
        System.out.println("Edad: " + edad);
        System.out.println("IVA: " + IVA);
    }
}
