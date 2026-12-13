package com.medisalud.presentacion.controlador;

import com.medisalud.negocio.model.DatosContacto;
import com.medisalud.negocio.service.ServicioRecordatorios;
import com.medisalud.persistence.repository.RepositorioPacientes;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ControladorRecordatorios {

    // transitiva: al usar el servicio, el controlador depende tambien del notificador
    private final ServicioRecordatorios servicio;
    private final RepositorioPacientes repositorio;

    public ControladorRecordatorios(ServicioRecordatorios servicio, RepositorioPacientes repositorio) {
        this.servicio = servicio;
        this.repositorio = repositorio;
    }

    @GetMapping("/recordatorios/{nombre}")
    public String recordar(@PathVariable String nombre) {
        return servicio.recordar(nombre);
    }

    @GetMapping("/contacto/{nombre}")
    public DatosContacto contacto(@PathVariable String nombre) {
        DatosContacto datos = new DatosContacto();   // un objeto de datos si se crea con new
        datos.setNombre(nombre);
        datos.setTelefono(repositorio.telefonoDe(nombre));
        return datos;                                // Spring lee los getters y arma el JSON
    }
}
