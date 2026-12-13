package com.medisalud.negocio.service;

import com.medisalud.negocio.model.Medico;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class ServicioMedicos {

    public List<Medico> listar() {
        return List.of(new Medico("M1", "Dra. Rojas"), new Medico("M2", "Dr. Vega"), new Medico("M3", "Dra. Leon"));
    }
}
