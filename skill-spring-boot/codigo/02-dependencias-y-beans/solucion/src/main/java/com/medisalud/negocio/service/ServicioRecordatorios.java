package com.medisalud.negocio.service;

import com.medisalud.persistence.repository.RepositorioPacientes;
import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

@Service             // bean de la capa de negocio
public class ServicioRecordatorios {

    // directa: este servicio necesita un repositorio y un notificador
    // cuidado: si el repositorio pidiera este servicio habria un ciclo y no arrancaria
    private final RepositorioPacientes repositorio;    // final: se asignan una sola vez
    private final Notificador notificador;

    // No hay "new": Spring crea el bean y entrega las dependencias por el constructor
    public ServicioRecordatorios(RepositorioPacientes repositorio,
                                 @Qualifier("whatsapp") Notificador notificador) {   // elegir una
        this.repositorio = repositorio;
        this.notificador = notificador;
        System.out.println("1) Se crea el servicio con sus dependencias");
    }

    @PostConstruct
    public void iniciar() {
        System.out.println("2) @PostConstruct: el servicio ya esta listo");
    }

    @PreDestroy
    public void apagar() {
        System.out.println("3) @PreDestroy: la aplicacion se esta cerrando");
    }

    public String recordar(String nombre) {
        String telefono = repositorio.telefonoDe(nombre);
        return notificador.enviar(telefono, nombre + ", su cita es manana");
    }
}
