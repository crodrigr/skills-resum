public class Ejemplo {
    public static void main(String[] args) {
        Paciente ana = new Paciente("Ana", 34);
        Paciente luis = new Paciente("Luis", 15);

        ana.presentarse();
        luis.presentarse();
        System.out.println("Pacientes creados: " + Paciente.total);
    }
}

class Paciente {
    static int total = 0; // compartido por todos
    String nombre;        // propio de cada objeto
    int edad;

    Paciente(String nombre, int edad) {
        this.nombre = nombre;
        this.edad = edad;
        total++;
    }

    boolean esMayor() {
        return edad >= 18;
    }

    void presentarse() {
        System.out.println(nombre + " - mayor de edad: " + esMayor());
    }
}
