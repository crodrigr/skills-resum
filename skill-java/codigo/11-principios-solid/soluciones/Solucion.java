public class Solucion {
    public static void main(String[] args) {
        System.out.println("Total: " + new Caja(new SinDescuento()).cobrar(100));
        System.out.println("Total: " + new Caja(new Estudiante()).cobrar(100));
    }
}

interface Descuento {
    int aplicar(int precio);
}

class SinDescuento implements Descuento {
    public int aplicar(int precio) { return precio; }
}

class Estudiante implements Descuento {
    public int aplicar(int precio) { return precio - 20; }
}

class Caja {
    private final Descuento descuento;
    Caja(Descuento descuento) { this.descuento = descuento; }
    int cobrar(int precio) { return descuento.aplicar(precio); }
}
