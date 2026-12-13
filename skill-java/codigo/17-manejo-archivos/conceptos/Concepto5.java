import java.io.*;

public class Concepto5 {
    public static void main(String[] args) {
        try (FileReader r = new FileReader("no-existe.txt")) {
            System.out.println(r.read());
        } catch (IOException e) {
            System.out.println("No se pudo leer el archivo");
        }
    }
}
