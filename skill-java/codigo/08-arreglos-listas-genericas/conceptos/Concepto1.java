import java.util.Arrays;

public class Concepto1 {
    public static void main(String[] args) {
        String[] dias = new String[3];  // tamaño fijo
        dias[0] = "lun";
        dias[1] = "mar";
        dias[2] = "mie";
        System.out.println(dias[0]);
        System.out.println(dias[dias.length - 1]);
        System.out.println(Arrays.toString(dias));
    }
}
