package com.medisalud.negocio.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.CascadeType;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;
import java.util.ArrayList;
import java.util.List;

@Entity
public class Paciente {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nombre;

    @OneToOne                                  // un paciente, una historia
    @JoinColumn(name = "historia_clinica_id")  // Paciente es el lado dueno: tiene la FK
    private HistoriaClinica historiaClinica;

    @OneToMany(mappedBy = "paciente",          // la FK la tiene Cita
            fetch = FetchType.LAZY,            // las citas se traen solo si se piden
            cascade = CascadeType.ALL,         // guardar/borrar el paciente alcanza a sus citas
            orphanRemoval = true)              // sacar una cita de la lista la borra
    private List<Cita> citas = new ArrayList<>();

    protected Paciente() {
    }

    public Paciente(String nombre) {
        this.nombre = nombre;
    }

    public void agregarCita(String motivo) {
        citas.add(new Cita(motivo, this));     // padre (Paciente) e hija (Cita) enlazados
    }

    public Long getId() {
        return id;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public HistoriaClinica getHistoriaClinica() {
        return historiaClinica;
    }

    public void setHistoriaClinica(HistoriaClinica historiaClinica) {
        this.historiaClinica = historiaClinica;
    }

    public List<Cita> getCitas() {
        return citas;
    }
}
