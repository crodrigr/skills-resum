package com.medisalud.persistence.repository;

import com.medisalud.negocio.model.Cita;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RepositorioCitas extends JpaRepository<Cita, Long> {
}
