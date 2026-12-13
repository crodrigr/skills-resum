import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.File;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;

public class Ejemplo {
    public static void main(String[] args) throws IOException {
        File archivo = new File("pacientes.txt");

        try (BufferedWriter w = new BufferedWriter(new FileWriter(archivo))) {
            w.write("Ana");
            w.newLine();
            w.write("Luis");
        }

        try (BufferedReader r = new BufferedReader(new FileReader(archivo))) {
            String linea;
            while ((linea = r.readLine()) != null) {
                System.out.println("Leido: " + linea);
            }
        }

        System.out.println("Existe: " + archivo.exists());
        System.out.println("Borrado: " + archivo.delete());
    }
}
