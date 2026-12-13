package com.medisalud.presentacion.controlador;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ControladorMedicos {

    @GetMapping("/medicos")        // con Spring Security, ya pide autenticacion
    public List<String> medicos() {
        return List.of("Dra. Rojas", "Dr. Vega");
    }

    @GetMapping("/publico")        // esta ruta se deja abierta en la configuracion
    public String publico() {
        return "MediSalud atiende de lunes a viernes";
    }
}
