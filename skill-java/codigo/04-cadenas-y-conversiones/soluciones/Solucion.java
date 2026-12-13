public class Solucion {
    public static void main(String[] args) {
        String correo = "luis@medisalud.com";
        int arroba = correo.indexOf("@");
        System.out.println("Usuario: " + correo.substring(0, arroba));
        System.out.println("Dominio: " + correo.substring(arroba + 1));
        System.out.println("Largo: " + correo.length());
        System.out.println("Suma: " + (Integer.parseInt("10") + Integer.parseInt("20")));
    }
}
