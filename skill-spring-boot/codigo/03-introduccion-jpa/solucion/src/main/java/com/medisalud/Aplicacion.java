package com.medisalud;

import com.medisalud.negocio.model.Cita;
import com.medisalud.negocio.model.Paciente;
import com.medisalud.negocio.service.ServicioRegistro;
import com.medisalud.persistence.repository.RepositorioCitas;
import com.medisalud.persistence.repository.RepositorioPacientes;
import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class Aplicacion implements CommandLineRunner {

    private final ServicioRegistro registro;
    private final RepositorioPacientes pacientes;
    private final RepositorioCitas citas;

    public Aplicacion(ServicioRegistro registro, RepositorioPacientes pacientes, RepositorioCitas citas) {
        this.registro = registro;
        this.pacientes = pacientes;
        this.citas = citas;
    }

    public static void main(String[] args) {
        SpringApplication.run(Aplicacion.class, args);
    }

    // Solo para imprimir: de una lista de pacientes, sus nombres
    private static List<String> nombres(List<Paciente> lista) {
        return lista.stream().map(Paciente::getNombre).toList();
    }

    @Override
    public void run(String... args) {     // se ejecuta al arrancar
        Paciente ana = registro.registrar("P-001", "Ana Ruiz");
        System.out.println("4) Guardado con EntityManager, id " + ana.getId());

        pacientes.save(new Paciente("P-002", "Luis Mora"));
        System.out.println("5) Pacientes en la base: " + pacientes.count());
        System.out.println("5) Todos: " + pacientes.findAll().stream().map(Paciente::getNombre).toList());

        String nombre = pacientes.findByCodigo("P-002")
                .map(Paciente::getNombre)
                .orElse("no existe");
        System.out.println("6) findByCodigo: " + nombre);
        System.out.println("6) findByNombre: " + nombres(pacientes.findByNombre("Ana Ruiz")));
        System.out.println("6) findByNombreContaining(ui): " + nombres(pacientes.findByNombreContaining("ui")));
        System.out.println("6) findByNombreStartingWith(Lu): " + nombres(pacientes.findByNombreStartingWith("Lu")));
        System.out.println("6) findByCodigoAndNombre: "
                + pacientes.findByCodigoAndNombre("P-001", "Luis Mora").isPresent());
        System.out.println("6) findAllByOrderByNombreDesc: " + nombres(pacientes.findAllByOrderByNombreDesc()));
        System.out.println("6) existsByCodigo(P-009): " + pacientes.existsByCodigo("P-009"));
        System.out.println("6) countByNombreStartingWith(A): " + pacientes.countByNombreStartingWith("A"));

        Cita cita = citas.save(new Cita("Control", ana));
        System.out.println("7) " + cita.getMotivo() + " de " + cita.getPaciente().getNombre());

        // Un objeto Java <-> una fila: no escribimos SQL
        Paciente leido = pacientes.findById(1L).orElseThrow();
        System.out.println("1) Fila 1 leida como objeto: " + leido.getCodigo() + " " + leido.getNombre());

        pacientes.save(new Paciente("P-003", "Eva Sol"));
        System.out.println("Resultado: " + pacientes.count() + " pacientes");
    }
}
