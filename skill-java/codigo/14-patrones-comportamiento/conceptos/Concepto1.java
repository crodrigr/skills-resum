import java.util.*;
import java.util.function.Consumer;

public class Concepto1 {
    public static void main(String[] args) {
        // Observer: aviso a los suscritos
        List<Consumer<String>> suscritos = new ArrayList<>();
        suscritos.add(m -> System.out.println("Ana recibe " + m));
        suscritos.add(m -> System.out.println("Luis recibe " + m));
        for (Consumer<String> s : suscritos) s.accept("video nuevo");

        // Mediator: todos hablan a traves de la sala
        new Sala().enviar("Ana", "hola");
    }
}

class Sala {
    void enviar(String de, String texto) {
        System.out.println("Sala: " + de + " dice " + texto);
    }
}
