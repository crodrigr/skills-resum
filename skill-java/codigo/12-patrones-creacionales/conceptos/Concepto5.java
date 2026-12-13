public class Concepto5 {
    public static void main(String[] args) {
        Ficha modelo = new Ficha("Consulta", 30);
        Ficha copia = modelo.clonar();
        copia.tipo = "Control";
        System.out.println(modelo.tipo + " " + modelo.minutos);
        System.out.println(copia.tipo + " " + copia.minutos);
    }
}

class Ficha {
    String tipo;
    int minutos;
    Ficha(String tipo, int minutos) { this.tipo = tipo; this.minutos = minutos; }
    Ficha clonar() { return new Ficha(tipo, minutos); }
}
