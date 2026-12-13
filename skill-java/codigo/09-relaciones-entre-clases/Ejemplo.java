import java.util.ArrayList;
import java.util.List;

public class Ejemplo {
    public static void main(String[] args) {
        Medico ana = new Medico("Ana");   // existe por si sola
        Equipo urgencias = new Equipo();
        urgencias.agregar(ana);           // agregacion
        System.out.println("En urgencias: " + urgencias.miembros.size());

        urgencias = null;                 // el equipo se disuelve
        System.out.println(ana.nombre + " sigue en la clinica");

        Paciente p = new Paciente("Luis");
        p.historia.anotar("Control");     // composicion
        System.out.println(p.nombre + ": " + p.historia.notas);
    }
}

class Medico {
    String nombre;
    Medico(String nombre) { this.nombre = nombre; }
}

class Equipo {
    List<Medico> miembros = new ArrayList<>();
    void agregar(Medico m) { miembros.add(m); }
}

class Historia {
    List<String> notas = new ArrayList<>();
    void anotar(String n) { notas.add(n); }
}

class Paciente {
    String nombre;
    final Historia historia = new Historia(); // la crea el paciente
    Paciente(String nombre) { this.nombre = nombre; }
}
