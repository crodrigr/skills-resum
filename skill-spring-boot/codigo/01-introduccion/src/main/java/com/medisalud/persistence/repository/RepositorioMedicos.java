package com.medisalud.persistence.repository;

import com.medisalud.negocio.model.Medico;
import java.util.List;
import org.springframework.stereotype.Repository;

// capa persistence: guarda y entrega los datos (aqui, una lista)
@Repository
public class RepositorioMedicos {

    private final List<Medico> medicos = List.of(
            new Medico("M1", "Dra. Rojas", "Cardiologia"),
            new Medico("M2", "Dr. Vega", "Pediatria"),
            new Medico("M3", "Dra. Leon", "Cardiologia"));

    public List<Medico> todos() {
        return medicos;
    }
}
