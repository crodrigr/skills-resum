public class Ejemplo {
    public static void main(String[] args) {
        // Decorator: cada capa suma su precio
        Bebida pedido = new Leche(new Cafe());
        System.out.println("Cafe con leche: " + pedido.precio());

        // Adapter: el sensor viejo habla Fahrenheit
        Termometro t = new Adaptador(new SensorViejo());
        System.out.println("Celsius: " + t.celsius());
    }
}

interface Bebida { int precio(); }

class Cafe implements Bebida {
    public int precio() { return 3; }
}

class Leche implements Bebida {
    private final Bebida base;
    Leche(Bebida base) { this.base = base; }
    public int precio() { return base.precio() + 1; }
}

class SensorViejo {
    double fahrenheit() { return 98.6; }
}

interface Termometro { double celsius(); }

class Adaptador implements Termometro {
    private final SensorViejo sensor;
    Adaptador(SensorViejo sensor) { this.sensor = sensor; }
    public double celsius() {
        return Math.round((sensor.fahrenheit() - 32) * 5 / 9 * 10) / 10.0;
    }
}
