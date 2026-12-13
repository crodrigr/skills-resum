public class Concepto4 {
    public static void main(String[] args) {
        Pizza p = new Pizza()
                .con("queso")
                .con("champiñones");
        System.out.println(p.ingredientes);
    }
}

class Pizza {
    String ingredientes = "masa";

    Pizza con(String extra) {
        ingredientes += " + " + extra;
        return this;               // permite encadenar
    }
}
