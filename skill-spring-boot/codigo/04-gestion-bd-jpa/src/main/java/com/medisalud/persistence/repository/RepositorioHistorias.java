package com.medisalud.persistence.repository;

import com.medisalud.negocio.model.HistoriaClinica;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RepositorioHistorias extends JpaRepository<HistoriaClinica, Long> {
}
