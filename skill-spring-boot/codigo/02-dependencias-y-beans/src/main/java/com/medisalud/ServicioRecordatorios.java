package com.medisalud;

import org.springframework.stereotype.Service;

@Service
public class ServicioRecordatorios {

    // dependencia directa: necesita el repositorio
    // cuidado: si el repositorio pidiera este servicio, habria un ciclo
    private final RepositorioPacientes repositorio;

    // INYECCION: no hay "new"; Spring entrega el repositorio
    public ServicioRecordatorios(RepositorioPacientes repositorio) {
        this.repositorio = repositorio;
    }

    public String recordar(String nombre) {
        return "Aviso a " + repositorio.telefonoDe(nombre) + ": " + nombre + ", su cita es manana";
    }
}
