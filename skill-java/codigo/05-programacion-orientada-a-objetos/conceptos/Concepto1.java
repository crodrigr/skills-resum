public class Concepto1 {
    public static void main(String[] args) {
        Perro p = new Perro();
        p.nombre = "Toby";
        p.ladrar();
    }
}

class Perro {          // el molde
    String nombre;     // atributo
    void ladrar() {    // metodo
        System.out.println(nombre + " dice guau");
    }
}
