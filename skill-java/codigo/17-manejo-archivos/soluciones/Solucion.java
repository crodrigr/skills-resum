import java.io.*;

public class Solucion {
    public static void main(String[] args) throws IOException {
        File archivo = new File("notas.txt");
        try (PrintWriter w = new PrintWriter(archivo)) {
            w.println(8);
            w.println(9);
            w.println(10);
        }
        int suma = 0;
        int cuantas = 0;
        try (BufferedReader r = new BufferedReader(new FileReader(archivo))) {
            String linea;
            while ((linea = r.readLine()) != null) {
                suma += Integer.parseInt(linea);
                cuantas++;
            }
        }
        System.out.println("Promedio: " + (double) suma / cuantas);
        archivo.delete();
    }
}
