package com.medisalud;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ControladorRecordatorios {

    private final ServicioRecordatorios servicio;
    private final ServicioSaludos saludos;

    public ControladorRecordatorios(ServicioRecordatorios servicio, ServicioSaludos saludos) {
        this.servicio = servicio;
        this.saludos = saludos;
    }

    @GetMapping("/recordatorios/{nombre}")
    public String recordar(@PathVariable String nombre) {
        return servicio.recordar(nombre);
    }

    @GetMapping("/saludos/{nombre}")
    public String saludar(@PathVariable String nombre) {
        return saludos.saludar(nombre);
    }
}
