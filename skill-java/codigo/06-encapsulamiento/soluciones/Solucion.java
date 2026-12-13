public class Solucion {
    public static void main(String[] args) {
        Termometro t = new Termometro();
        t.setTemperatura(36.5);
        System.out.println("Temperatura: " + t.getTemperatura());
        t.setTemperatura(80);
        System.out.println("Temperatura: " + t.getTemperatura());
    }
}

class Termometro {
    private double temperatura;

    public double getTemperatura() {
        return temperatura;
    }

    public void setTemperatura(double t) {
        if (t < 30 || t > 45) {
            System.out.println("Valor invalido");
            return;
        }
        temperatura = t;
    }
}
