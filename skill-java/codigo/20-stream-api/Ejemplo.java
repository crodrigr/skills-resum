import java.util.List;

public class Ejemplo {
    record Paciente(String nombre, int edad) { }

    public static void main(String[] args) {
        List<Paciente> pacientes = List.of(
                new Paciente("Ana", 34),
                new Paciente("Luis", 15),
                new Paciente("Marta", 70));

        List<String> adultos = pacientes.stream()
                .filter(p -> p.edad() >= 18)
                .map(p -> p.nombre().toUpperCase())
                .toList();
        System.out.println(adultos);

        boolean hayMenores = pacientes.stream().anyMatch(p -> p.edad() < 18);
        System.out.println("Hay menores: " + hayMenores);

        List<List<Integer>> turnos = List.of(List.of(8, 9), List.of(14));
        System.out.println(turnos.stream().flatMap(t -> t.stream()).toList());

        System.out.println("Original: " + pacientes.size());
    }
}
