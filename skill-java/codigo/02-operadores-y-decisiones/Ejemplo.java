public class Ejemplo {
    public static void main(String[] args) {
        int edad = 70;
        double temperatura = 38.4;

        if (temperatura >= 38 && edad >= 65) {
            System.out.println("Prioridad alta");
        } else if (temperatura >= 38) {
            System.out.println("Prioridad media");
        } else {
            System.out.println("Prioridad normal");
        }

        String grupo = edad >= 18 ? "adulto" : "menor";
        System.out.println("Grupo: " + grupo);

        int dia = 2;
        switch (dia) {
            case 1 -> System.out.println("Lunes");
            case 2 -> System.out.println("Martes");
            default -> System.out.println("Otro dia");
        }
        System.out.println("7 / 2 = " + (7 / 2) + " y sobra " + (7 % 2));
    }
}
