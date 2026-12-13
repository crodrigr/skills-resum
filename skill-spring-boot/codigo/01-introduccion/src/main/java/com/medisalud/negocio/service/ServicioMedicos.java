package com.medisalud.negocio.service;

import com.medisalud.negocio.model.Medico;
import com.medisalud.persistence.repository.RepositorioMedicos;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Service;

// capa negocio: las reglas
@Service                       // bean: lo crea y lo guarda el contenedor de Spring
public class ServicioMedicos {

    private final RepositorioMedicos repositorio;

    public ServicioMedicos(RepositorioMedicos repositorio) {
        this.repositorio = repositorio;
    }

    public List<Medico> listar() {
        return repositorio.todos();
    }

    public List<String> nombresPorEspecialidad(String especialidad) {
        return listar().stream()
                .filter(m -> m.especialidad().equalsIgnoreCase(especialidad))
                .map(Medico::nombre)
                .toList();
    }

    public Optional<Medico> buscar(String codigo) {
        return listar().stream().filter(m -> m.codigo().equals(codigo)).findFirst();
    }
}
