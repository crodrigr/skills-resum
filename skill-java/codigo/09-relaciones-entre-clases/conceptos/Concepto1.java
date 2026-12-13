public class Concepto1 {
    public static void main(String[] args) {
        Dueno ana = new Dueno("Ana");
        Mascota toby = new Mascota("Toby", ana);
        ana.mascota = toby;  // bidireccional: se conocen ambos
        System.out.println(toby.nombre + " es de " + toby.dueno.nombre);
        System.out.println(ana.nombre + " cuida a " + ana.mascota.nombre);
    }
}

class Dueno {
    String nombre;
    Mascota mascota;
    Dueno(String nombre) { this.nombre = nombre; }
}

class Mascota {
    String nombre;
    Dueno dueno;
    Mascota(String nombre, Dueno dueno) { this.nombre = nombre; this.dueno = dueno; }
}
