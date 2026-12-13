package com.medisalud.presentacion.controlador;

import com.medisalud.negocio.model.Medico;
import com.medisalud.negocio.service.ServicioMedicos;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController                 // springdoc lee tus controladores sin anotar nada mas
@RequestMapping("/medicos")     // paths: de aqui sale /medicos
public class ControladorMedicos {

    private final ServicioMedicos servicio;

    public ControladorMedicos(ServicioMedicos servicio) {
        this.servicio = servicio;
    }

    @GetMapping                 // paths: operacion GET
    public List<Medico> listar() {
        return servicio.listar();
    }

    @GetMapping("/total")
    public int total() {
        return servicio.listar().size();
    }
}
