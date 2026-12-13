package com.medisalud.negocio.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Medico {                 // la entidad es la tabla completa

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nombre;
    private String especialidad;
    private int salario;              // dato privado de la clinica
    private String documento;         // dato personal

    protected Medico() {
    }

    public Medico(String nombre, String especialidad, int salario, String documento) {
        this.nombre = nombre;
        this.especialidad = especialidad;
        this.salario = salario;
        this.documento = documento;
    }

    public Long getId() {
        return id;
    }

    public String getNombre() {
        return nombre;
    }

    public String getEspecialidad() {
        return especialidad;
    }

    public int getSalario() {
        return salario;
    }

    public String getDocumento() {
        return documento;
    }
}
