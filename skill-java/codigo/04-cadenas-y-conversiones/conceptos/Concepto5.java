public class Concepto5 {
    public static void main(String[] args) {
        String s = "Java";
        s.concat(" 21");              // crea otro String y se pierde
        System.out.println(s);

        StringBuilder sb = new StringBuilder("Java");
        sb.append(" 21");             // modifica el mismo
        System.out.println(sb);
    }
}
