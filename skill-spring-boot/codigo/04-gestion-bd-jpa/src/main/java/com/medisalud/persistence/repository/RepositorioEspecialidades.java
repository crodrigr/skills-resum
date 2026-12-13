package com.medisalud.persistence.repository;

import com.medisalud.negocio.model.Especialidad;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RepositorioEspecialidades extends JpaRepository<Especialidad, Long> {
}
