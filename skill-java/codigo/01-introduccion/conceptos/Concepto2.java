public class Concepto2 {
    public static void main(String[] args) {
        // El JDK trae javac y java; la JVM informa su version
        int version = Runtime.version().feature();
        System.out.println("Ejecutando con Java " + version);
    }
}
