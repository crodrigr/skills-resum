package com.medisalud.negocio.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

@Entity
public class Cita {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String motivo;

    @ManyToOne                            // muchas citas, un paciente
    @JoinColumn(name = "paciente_id")     // la clave foranea vive en cita
    private Paciente paciente;

    protected Cita() {
    }

    public Cita(String motivo, Paciente paciente) {
        this.motivo = motivo;
        this.paciente = paciente;
    }

    public String getMotivo() {
        return motivo;
    }

    public Paciente getPaciente() {
        return paciente;
    }
}
