public class Concepto2 {
    public static void main(String[] args) {
        Texto t = new Comillas(new Base());
        System.out.println(new Base().ver());
        System.out.println(t.ver());
    }
}

interface Texto { String ver(); }
class Base implements Texto { public String ver() { return "hola"; } }

class Comillas implements Texto {
    private final Texto dentro;
    Comillas(Texto dentro) { this.dentro = dentro; }
    public String ver() { return "\"" + dentro.ver() + "\""; }
}
