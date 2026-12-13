import java.util.*;

public class Concepto4 {
    public static void main(String[] args) {
        Curso java = new Curso(new Profesor("Marta"));  // 1
        java.alumnos.add(new Alumno("Ana"));             // muchos
        java.alumnos.add(new Alumno("Luis"));
        System.out.println("Profesor: " + java.profesor.nombre);
        System.out.println("Alumnos: " + java.alumnos.size());
    }
}

class Profesor {
    String nombre;
    Profesor(String nombre) { this.nombre = nombre; }
}
class Alumno {
    String nombre;
    Alumno(String nombre) { this.nombre = nombre; }
}
class Curso {
    Profesor profesor;                          // uno
    List<Alumno> alumnos = new ArrayList<>();   // muchos
    Curso(Profesor profesor) { this.profesor = profesor; }
}
