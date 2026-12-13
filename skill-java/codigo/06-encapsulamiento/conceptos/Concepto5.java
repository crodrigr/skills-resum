public class Concepto5 {
    public static void main(String[] args) {
        Alumno a = new Alumno();
        a.setNota(4);
        System.out.println("Nota: " + a.getNota());
        a.setNota(9);  // fuera de rango: se ignora
        System.out.println("Nota: " + a.getNota());
    }
}

class Alumno {
    private int nota;

    public int getNota() { return nota; }

    public void setNota(int nota) {
        if (nota >= 0 && nota <= 5) {
            this.nota = nota;
        }
    }
}
