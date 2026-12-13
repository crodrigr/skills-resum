public class Concepto2 {
    public static void main(String[] args) {
        Jugador leo = new Jugador("Leo");  // se crea fuera
        Equipo equipo = new Equipo(leo);
        equipo = null;                     // desaparece el equipo
        System.out.println(leo.nombre + " sigue jugando");
    }
}

class Jugador {
    String nombre;
    Jugador(String nombre) { this.nombre = nombre; }
}

class Equipo {
    Jugador capitan;
    Equipo(Jugador capitan) { this.capitan = capitan; }  // la recibe
}
