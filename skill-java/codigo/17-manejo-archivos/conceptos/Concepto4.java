import java.io.*;

public class Concepto4 {
    public static void main(String[] args) throws Exception {
        try (ObjectOutputStream o =
                new ObjectOutputStream(new FileOutputStream("punto.dat"))) {
            o.writeObject(new Punto(3, 4));
        }
        try (ObjectInputStream i =
                new ObjectInputStream(new FileInputStream("punto.dat"))) {
            Punto p = (Punto) i.readObject();
            System.out.println(p);
        }
    }
}

record Punto(int x, int y) implements Serializable { }
