import java.io.*;

public class Concepto3 {
    public static void main(String[] args) throws Exception {
        try (PrintWriter w = new PrintWriter("demo.txt")) {
            w.println("uno");
            w.println("dos");
        }
        try (BufferedReader r = new BufferedReader(new FileReader("demo.txt"))) {
            String linea;
            while ((linea = r.readLine()) != null) {
                System.out.println(linea);
            }
        }
    }
}
