package com.medisalud.persistence.repository;

import com.medisalud.negocio.model.Paciente;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RepositorioPacientes extends JpaRepository<Paciente, Long> {
}
