package com.medisalud;

import com.medisalud.negocio.model.Medico;
import com.medisalud.negocio.service.ServicioMedicos;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class Aplicacion implements CommandLineRunner {

    private final ServicioMedicos servicio;

    public Aplicacion(ServicioMedicos servicio) {
        this.servicio = servicio;
    }

    public static void main(String[] args) {
        SpringApplication.run(Aplicacion.class, args);
        System.out.println("Aplicacion lista en http://localhost:8080");
    }

    @Override
    public void run(String... args) {      // datos de ejemplo
        servicio.guardar(new Medico("Dra. Rojas", "Cardiologia", 9000, "CC-111"));
        servicio.guardar(new Medico("Dr. Vega", "Pediatria", 8500, "CC-222"));
    }
}
