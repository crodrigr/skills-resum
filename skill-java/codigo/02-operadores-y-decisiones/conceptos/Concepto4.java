public class Concepto4 {
    public static void main(String[] args) {
        String turno = "tarde";
        switch (turno) {
            case "manana" -> System.out.println("Entra a las 7");
            case "tarde"  -> System.out.println("Entra a las 13");
            default       -> System.out.println("Turno desconocido");
        }
    }
}
