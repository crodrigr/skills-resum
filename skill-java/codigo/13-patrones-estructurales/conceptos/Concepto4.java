import java.util.*;

public class Concepto4 {
    public static void main(String[] args) {
        Carpeta c = new Carpeta();                 // Composite
        c.hijos.add(new Archivo(3));
        c.hijos.add(new Archivo(5));
        System.out.println("Peso: " + c.peso());

        Nodo protegido = new Proxy(c);             // Proxy
        System.out.println("Peso: " + protegido.peso());
    }
}

interface Nodo { int peso(); }

class Archivo implements Nodo {
    private final int kb;
    Archivo(int kb) { this.kb = kb; }
    public int peso() { return kb; }
}

class Carpeta implements Nodo {
    List<Nodo> hijos = new ArrayList<>();
    public int peso() { return hijos.stream().mapToInt(Nodo::peso).sum(); }
}

class Proxy implements Nodo {
    private final Nodo real;
    Proxy(Nodo real) { this.real = real; }
    public int peso() {
        System.out.println("Proxy: registrando acceso");
        return real.peso();
    }
}
