public class Concepto5 {
    static void retirar(int saldo, int monto) throws SaldoException {
        if (monto > saldo) {
            throw new SaldoException("Saldo insuficiente: faltan " + (monto - saldo));
        }
    }

    public static void main(String[] args) {
        try {
            retirar(100, 250);
        } catch (SaldoException e) {
            System.out.println(e.getMessage());
        }
    }
}

class SaldoException extends Exception {
    SaldoException(String mensaje) { super(mensaje); }
}
