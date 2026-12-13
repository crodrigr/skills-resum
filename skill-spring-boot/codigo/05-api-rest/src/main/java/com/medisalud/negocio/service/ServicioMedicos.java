package com.medisalud.negocio.service;

import com.medisalud.negocio.model.Medico;
import com.medisalud.persistence.repository.RepositorioMedicos;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Service;

@Service                                        // negocio
public class ServicioMedicos {

    private final RepositorioMedicos repositorio;

    public ServicioMedicos(RepositorioMedicos repositorio) {
        this.repositorio = repositorio;
    }

    public List<Medico> listar() {
        return repositorio.findAll();
    }

    public Optional<Medico> buscar(Long id) {
        return repositorio.findById(id);
    }

    public List<Medico> porEspecialidad(String especialidad) {
        return repositorio.findByEspecialidad(especialidad);
    }

    public Medico guardar(Medico medico) {
        return repositorio.save(medico);
    }

    public Optional<Medico> actualizar(Long id, Medico datos) {
        return repositorio.findById(id).map(medico -> {
            medico.setNombre(datos.getNombre());
            medico.setEspecialidad(datos.getEspecialidad());
            return repositorio.save(medico);
        });
    }

    public boolean borrar(Long id) {
        if (!repositorio.existsById(id)) {
            return false;
        }
        repositorio.deleteById(id);
        return true;
    }
}
