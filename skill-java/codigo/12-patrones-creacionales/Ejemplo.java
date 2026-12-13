public class Ejemplo {
    public static void main(String[] args) {
        // Singleton
        System.out.println("Misma config: " + (Config.get() == Config.get()));

        // Factory
        System.out.println(Fabrica.crear("medico").saludar());

        // Builder
        Cita cita = new Cita().paciente("Ana").hora(10);
        System.out.println(cita);
    }
}

class Config {
    private static final Config UNICA = new Config();
    private Config() { }
    static Config get() { return UNICA; }
}

interface Persona { String saludar(); }

class Fabrica {
    static Persona crear(String tipo) {
        if (tipo.equals("medico")) return () -> "Soy medico";
        return () -> "Soy paciente";
    }
}

class Cita {
    private String paciente;
    private int hora;

    Cita paciente(String p) { paciente = p; return this; }
    Cita hora(int h) { hora = h; return this; }

    public String toString() { return "Cita de " + paciente + " a las " + hora; }
}
