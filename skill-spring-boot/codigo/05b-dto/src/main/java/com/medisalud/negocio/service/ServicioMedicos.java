package com.medisalud.negocio.service;

import com.medisalud.negocio.model.Medico;
import com.medisalud.persistence.repository.RepositorioMedicos;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Service;

@Service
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

    public Medico guardar(Medico medico) {
        return repositorio.save(medico);
    }
}
