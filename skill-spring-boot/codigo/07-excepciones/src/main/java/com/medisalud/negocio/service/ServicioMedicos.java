package com.medisalud.negocio.service;

import com.medisalud.negocio.excepcion.CupoAgotadoException;
import com.medisalud.negocio.excepcion.DatoInvalidoException;
import com.medisalud.negocio.excepcion.MedicoDuplicadoException;
import com.medisalud.negocio.excepcion.MedicoNoEncontradoException;
import com.medisalud.negocio.model.Medico;
import java.util.LinkedHashMap;
import java.util.Map;
import org.springframework.stereotype.Service;

@Service
public class ServicioMedicos {

    private final Map<String, Medico> medicos = new LinkedHashMap<>();

    public ServicioMedicos() {
        medicos.put("M1", new Medico("M1", "Dra. Rojas", 3));
        medicos.put("M2", new Medico("M2", "Dr. Vega", 0));
    }

    public Medico buscar(String codigo) {
        Medico medico = medicos.get(codigo);
        if (medico == null) {
            throw new MedicoNoEncontradoException(codigo);   // en vez de devolver null
        }
        return medico;
    }

    public Medico crear(Medico nuevo) {
        if (nuevo.nombre() == null || nuevo.nombre().isBlank()) {
            throw new DatoInvalidoException("nombre");
        }
        // comprobar antes: sin este if, put sobrescribiria al medico existente
        if (medicos.containsKey(nuevo.codigo())) {
            throw new MedicoDuplicadoException(nuevo.codigo());
        }
        medicos.put(nuevo.codigo(), nuevo);
        return nuevo;
    }

    public String reservar(String codigo) {
        Medico medico = buscar(codigo);
        if (medico.cupos() == 0) {
            throw new CupoAgotadoException(medico.nombre());
        }
        return "Cita reservada con " + medico.nombre();
    }
}
