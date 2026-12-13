package com.medisalud.persistence.repository;

import com.medisalud.negocio.model.Medico;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RepositorioMedicos extends JpaRepository<Medico, Long> {   // persistencia

    List<Medico> findByEspecialidad(String especialidad);
}
