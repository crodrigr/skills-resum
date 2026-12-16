package com.medisalud;

import org.springframework.stereotype.Service;

@Service
public class ServicioSaludos {

    public String saludar(String nombre) {
        return "Hola, " + nombre;
    }
}
