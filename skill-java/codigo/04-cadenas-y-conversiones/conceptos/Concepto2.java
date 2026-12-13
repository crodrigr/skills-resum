public class Concepto2 {
    public static void main(String[] args) {
        String a = "hola";
        String b = new String("hola");
        System.out.println(a == b);       // otro objeto
        System.out.println(a.equals(b));  // mismo texto
        System.out.println(a.equalsIgnoreCase("HOLA"));
    }
}
