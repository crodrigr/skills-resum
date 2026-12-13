import java.io.*;

public class Concepto2 {
    public static void main(String[] args) throws Exception {
        try (BufferedWriter w = new BufferedWriter(new FileWriter("demo.txt"))) {
            w.write("primera linea");
            w.newLine();
            w.write("segunda");
        }
        System.out.println("Guardado: " + new File("demo.txt").exists());
    }
}
