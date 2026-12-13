public class NoCumple3 {
    public static void main(String[] args) {
        Ave[] aves = { new Aguila(), new Pinguino() };
        for (Ave ave : aves) {
            try {
                ave.volar();
            } catch (UnsupportedOperationException e) {
                System.out.println("Error: " + e.getMessage());
            }
        }
    }
}

class Ave {
    void volar() { System.out.println("Volando"); }
}
class Aguila extends Ave { }
class Pinguino extends Ave {
    @Override
    void volar() {   // rompe lo que promete el padre
        throw new UnsupportedOperationException("el pinguino no vuela");
    }
}
