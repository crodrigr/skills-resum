package com.medisalud;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ControladorRecordatorios {

    // dependencia transitiva: por usar el servicio, tambien depende del repositorio
    private final ServicioRecordatorios servicio;

    public ControladorRecordatorios(ServicioRecordatorios servicio) {
        this.servicio = servicio;
    }

    @GetMapping("/recordatorios/{nombre}")
    public String recordar(@PathVariable String nombre) {
        return servicio.recordar(nombre);
    }
}
