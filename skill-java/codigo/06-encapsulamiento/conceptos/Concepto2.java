public class Concepto2 {
    public static void main(String[] args) {
        Aula a = new Aula();
        a.sillas = 30;  // misma carpeta o paquete: permitido
        System.out.println("Sillas: " + a.sillas);
    }
}

class Aula {
    int sillas;  // sin modificador: visible en el paquete
}
