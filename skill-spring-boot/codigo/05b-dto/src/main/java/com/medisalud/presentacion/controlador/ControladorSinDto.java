package com.medisalud.presentacion.controlador;

import com.medisalud.negocio.model.Medico;
import com.medisalud.negocio.service.ServicioMedicos;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

/** Solo para comparar: asi NO se hace. */
@RestController
public class ControladorSinDto {

    private final ServicioMedicos servicio;

    public ControladorSinDto(ServicioMedicos servicio) {
        this.servicio = servicio;
    }

    // devuelve la entidad: se escapan salario y documento, y la API queda atada a la tabla
    @GetMapping("/sin-dto/medicos/{id}")
    public Medico buscar(@PathVariable Long id) {
        return servicio.buscar(id).orElseThrow();
    }
}
