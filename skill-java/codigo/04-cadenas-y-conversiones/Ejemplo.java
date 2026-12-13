public class Ejemplo {
    public static void main(String[] args) {
        String nombre = "Ana Torres";
        System.out.println("Largo: " + nombre.length());
        System.out.println("Inicial: " + nombre.charAt(0));
        System.out.println("Apellido: " + nombre.substring(4));
        System.out.println("Igual: " + nombre.equalsIgnoreCase("ANA TORRES"));

        nombre.toUpperCase(); // no cambia el original
        System.out.println(nombre);

        int edad = Integer.parseInt("34");
        double peso = 62.9;
        System.out.println("El proximo año: " + (edad + 1));
        System.out.println("Peso sin decimales: " + (int) peso);

        StringBuilder codigo = new StringBuilder("PAC");
        codigo.append("-").append(edad);
        System.out.println(codigo);
    }
}
