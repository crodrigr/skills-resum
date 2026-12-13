public class Concepto3 {
    public static void main(String[] args) {
        Talla t = Talla.M;
        switch (t) {
            case S -> System.out.println("Pequeña");
            case M -> System.out.println("Mediana");
            case L -> System.out.println("Grande");
        }
        for (Talla x : Talla.values()) System.out.print(x + " ");
        System.out.println();
    }
}

enum Talla { S, M, L }
