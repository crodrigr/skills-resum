public class Ejemplo {
    public static void main(String[] args) {
        final String CLINICA = "MediSalud";
        int edad = 34;
        double peso = 62.5;
        boolean afiliado = true;

        System.out.println("Clinica: " + CLINICA);
        System.out.println("Edad: " + edad);
        System.out.println("Peso: " + peso + " kg");
        System.out.println("Afiliado: " + afiliado);

        edad = 35; // una variable puede cambiar
        System.out.println("Cumplio años: " + edad);
    }
}
