public class Solucion {
    public static void main(String[] args) {
        Libro a = new Libro("El Quijote", 863);
        Libro b = new Libro("Momo", 240);
        a.describir();
        b.describir();
    }
}

class Libro {
    String titulo;
    int paginas;

    Libro(String titulo, int paginas) {
        this.titulo = titulo;
        this.paginas = paginas;
    }

    void describir() {
        System.out.println(titulo + " (" + paginas + " pags)");
    }
}
