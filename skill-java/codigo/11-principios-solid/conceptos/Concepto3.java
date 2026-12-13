public class Concepto3 {
    public static void main(String[] args) {
        Ave[] aves = { new Aguila(), new Pinguino() };
        for (Ave ave : aves) ave.comer();   // todas sirven como Ave

        AveVoladora voladora = new Aguila();
        voladora.volar();
        new Pinguino().nadar();
    }
}

class Ave {
    void comer() { System.out.println("Comiendo"); }
}
class AveVoladora extends Ave {
    void volar() { System.out.println("Volando"); }
}
class Aguila extends AveVoladora { }
class Pinguino extends Ave {
    void nadar() { System.out.println("Nadando"); }
}
