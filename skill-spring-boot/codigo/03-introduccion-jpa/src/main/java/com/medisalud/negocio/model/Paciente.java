package com.medisalud.negocio.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity                                   // clase <-> tabla
public class Paciente {

    @Id                                   // clave primaria
    @GeneratedValue(strategy = GenerationType.IDENTITY)   // la base pone el numero
    private Long id;

    @Column(unique = true, nullable = false)   // no se repite ni puede faltar
    private String codigo;

    // atributo <-> columna; cada objeto Paciente <-> una fila
    @Column(name = "nombre_completo")     // nombre de la columna
    private String nombre;

    protected Paciente() {                // JPA necesita un constructor sin datos
    }

    public Paciente(String codigo, String nombre) {
        this.codigo = codigo;
        this.nombre = nombre;
    }

    public Long getId() {
        return id;
    }

    public String getCodigo() {
        return codigo;
    }

    public String getNombre() {
        return nombre;
    }
}
