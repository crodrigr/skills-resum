public class Concepto2 {
    public static void main(String[] args) {
        int edad = 20;
        boolean tieneCarne = false;
        System.out.println(edad > 18);
        System.out.println(edad != 20);
        System.out.println(edad > 18 && tieneCarne);  // las dos
        System.out.println(edad > 18 || tieneCarne);  // al menos una
        System.out.println(!tieneCarne);              // al reves
    }
}
