public class Concepto1 {
    public static void main(String[] args) {
        Gato g = new Gato("Misu");
        g.comer();      // heredado de Animal
        g.maullar();    // propio de Gato
    }
}

class Animal {
    String nombre;
    Animal(String nombre) { this.nombre = nombre; }
    void comer() { System.out.println(nombre + " come"); }
}

class Gato extends Animal {
    Gato(String nombre) { super(nombre); }
    void maullar() { System.out.println(nombre + " dice miau"); }
}
