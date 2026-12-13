public class Concepto1 {
    public static void main(String[] args) {
        // (parametros) -> cuerpo
        Operacion doble = x -> x * 2;
        Operacion largo = x -> {
            int y = x + 1;          // con llaves hay return
            return y * 10;
        };
        System.out.println(doble.de(5));
        System.out.println(largo.de(5));
    }
}

interface Operacion { int de(int x); }
