package com.medisalud.negocio.service;

import com.medisalud.negocio.model.Paciente;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

// JPA (la norma) es jakarta.persistence; Hibernate es quien la cumple
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;

@Service
public class ServicioRegistro {

    @PersistenceContext                   // JPA entrega su EntityManager (lo implementa Hibernate)
    private EntityManager entityManager;

    @Transactional                        // todo o nada
    public Paciente registrar(String codigo, String nombre) {
        Paciente paciente = new Paciente(codigo, nombre);
        entityManager.persist(paciente);  // guarda el objeto como una fila
        return paciente;
    }
}
