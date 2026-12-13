public class Concepto2 {
    public static void main(String[] args) {
        int bateria = 60;
        while (bateria > 0) {
            System.out.println("Bateria " + bateria + "%");
            bateria -= 20;
        }
        System.out.println("Apagado");
    }
}
