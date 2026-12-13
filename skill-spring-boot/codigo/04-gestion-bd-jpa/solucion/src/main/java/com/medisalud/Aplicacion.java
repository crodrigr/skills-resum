package com.medisalud;

import com.medisalud.negocio.model.Especialidad;
import com.medisalud.negocio.model.HistoriaClinica;
import com.medisalud.negocio.model.Medico;
import com.medisalud.negocio.model.Paciente;
import com.medisalud.persistence.repository.RepositorioCitas;
import com.medisalud.persistence.repository.RepositorioEspecialidades;
import com.medisalud.persistence.repository.RepositorioHistorias;
import com.medisalud.persistence.repository.RepositorioMedicos;
import com.medisalud.persistence.repository.RepositorioPacientes;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.transaction.annotation.Transactional;

@SpringBootApplication
public class Aplicacion implements CommandLineRunner {

    private final RepositorioPacientes pacientes;
    private final RepositorioHistorias historias;
    private final RepositorioCitas citas;
    private final RepositorioMedicos medicos;
    private final RepositorioEspecialidades especialidades;

    public Aplicacion(RepositorioPacientes pacientes, RepositorioHistorias historias, RepositorioCitas citas,
                      RepositorioMedicos medicos, RepositorioEspecialidades especialidades) {
        this.pacientes = pacientes;
        this.historias = historias;
        this.citas = citas;
        this.medicos = medicos;
        this.especialidades = especialidades;
    }

    public static void main(String[] args) {
        SpringApplication.run(Aplicacion.class, args);
    }

    @Override
    @Transactional          // toda la carga en una transaccion (y permite leer colecciones LAZY)
    public void run(String... args) {
        System.out.println("7) Aplicacion arrancada: cargando datos de ejemplo");

        System.out.println("1) Base conectada. Pacientes al empezar: " + pacientes.count());

        Paciente ana = new Paciente("Ana Ruiz");
        ana.setHistoriaClinica(historias.save(new HistoriaClinica("O+")));
        pacientes.save(ana);
        System.out.println("2) " + ana.getNombre() + " tiene historia, grupo "
                + ana.getHistoriaClinica().getGrupoSanguineo());

        ana.agregarCita("Control");
        ana.agregarCita("Vacuna");
        pacientes.flush();                       // cascade guarda las dos citas
        System.out.println("5) Citas guardadas con cascade: " + citas.count());
        ana.getCitas().remove(0);
        System.out.println("5) Citas tras quitar una (orphanRemoval): " + citas.count());

        Paciente leida = pacientes.findById(ana.getId()).orElseThrow();
        for (var cita : leida.getCitas()) {
            System.out.println("3) Cita de " + leida.getNombre() + ": " + cita.getMotivo());
        }

        Especialidad pediatria = especialidades.save(new Especialidad("Pediatria"));
        Especialidad urgencias = especialidades.save(new Especialidad("Urgencias"));
        Medico vega = new Medico("Dr. Vega");
        vega.getEspecialidades().add(pediatria);
        vega.getEspecialidades().add(urgencias);
        medicos.save(vega);
        System.out.println("4) " + vega.getNombre() + " tiene " + vega.getEspecialidades().size() + " especialidades");

        Paciente luis = pacientes.save(new Paciente("Luis Mora"));             // Create
        System.out.println("6) Creado: " + luis.getNombre());
        Paciente buscado = pacientes.findById(luis.getId()).orElseThrow();     // Read
        buscado.setNombre("Luis Mora Gil");
        pacientes.save(buscado);                                               // Update
        System.out.println("6) Actualizado: " + buscado.getNombre());
        pacientes.deleteById(buscado.getId());                                 // Delete
        System.out.println("6) Existe despues de borrar: " + pacientes.existsById(buscado.getId()));

        ana.agregarCita("Examen");
        pacientes.flush();
        System.out.println("Resultado: " + citas.count() + " citas");
    }
}
