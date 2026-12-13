public class Concepto1 {
    public static void main(String[] args) {
        Cargador c = new Adaptador(new EnchufeViejo());
        System.out.println(c.cargar());
    }
}

interface Cargador { String cargar(); }         // lo que espero

class EnchufeViejo {                            // lo que tengo
    String darCorriente() { return "Corriente entregada"; }
}

class Adaptador implements Cargador {
    private final EnchufeViejo viejo;
    Adaptador(EnchufeViejo viejo) { this.viejo = viejo; }
    public String cargar() { return viejo.darCorriente(); }
}
