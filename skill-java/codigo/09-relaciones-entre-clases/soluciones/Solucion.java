import java.util.ArrayList;
import java.util.List;

public class Solucion {
    public static void main(String[] args) {
        Cancion sol = new Cancion("Sol");
        Cancion mar = new Cancion("Mar");
        Playlist lista = new Playlist();
        lista.agregar(sol);
        lista.agregar(mar);
        System.out.println("Canciones: " + lista.canciones.size());
        for (Cancion c : lista.canciones) {
            System.out.println("- " + c.titulo);
        }
    }
}

class Cancion {
    String titulo;
    Cancion(String titulo) { this.titulo = titulo; }
}

class Playlist {
    List<Cancion> canciones = new ArrayList<>();
    void agregar(Cancion c) { canciones.add(c); }
}
