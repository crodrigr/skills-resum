public class Ejemplo {
    public static void main(String[] args) {
        Cuenta cuenta = new Cuenta();
        cuenta.setSaldo(500);
        System.out.println("Saldo: " + cuenta.getSaldo());

        cuenta.setSaldo(-200); // el set lo rechaza
        System.out.println("Saldo: " + cuenta.getSaldo());
    }
}

class Cuenta {
    private double saldo;

    public double getSaldo() {
        return saldo;
    }

    public void setSaldo(double saldo) {
        if (saldo < 0) {
            System.out.println("Rechazado: saldo negativo");
            return;
        }
        this.saldo = saldo;
    }
}
