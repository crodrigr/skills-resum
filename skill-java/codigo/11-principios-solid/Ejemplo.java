public class Ejemplo {
    public static void main(String[] args) {
        new Recepcion(new Correo()).confirmar("Ana");
        new Recepcion(new Sms()).confirmar("Luis"); // nuevo canal, sin tocar Recepcion
    }
}

interface Aviso {                // abstraccion (DIP)
    void enviar(String a);
}

class Correo implements Aviso {
    public void enviar(String a) { System.out.println("Correo para " + a); }
}

class Sms implements Aviso {     // extension (OCP)
    public void enviar(String a) { System.out.println("SMS para " + a); }
}

class Recepcion {                // solo confirma (SRP)
    private final Aviso aviso;
    Recepcion(Aviso aviso) { this.aviso = aviso; }

    void confirmar(String paciente) {
        aviso.enviar(paciente);
    }
}
