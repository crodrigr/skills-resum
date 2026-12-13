public class Concepto2 {
    public static void main(String[] args) {
        Animal[] animales = { new Perro(), new Gato() };
        for (Animal a : animales) {
            a.sonar();  // mismo llamado, respuesta distinta
        }
    }
}

class Animal {
    void sonar() { System.out.println("..."); }
}
class Perro extends Animal {
    void sonar() { System.out.println("Guau"); }
}
class Gato extends Animal {
    void sonar() { System.out.println("Miau"); }
}
