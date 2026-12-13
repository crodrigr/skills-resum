package com.medisalud.persistence.repository;

import com.medisalud.negocio.model.Paciente;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

/** No hay que escribir la clase: Spring Data crea save, findById, findAll, count... */
public interface RepositorioPacientes extends JpaRepository<Paciente, Long> {

    // El nombre del metodo ES la consulta: se arma con los ATRIBUTOS de Paciente
    Optional<Paciente> findByCodigo(String codigo);              // uno o ninguno

    List<Paciente> findByNombre(String nombre);                  // nombre exacto

    List<Paciente> findByNombreContaining(String texto);         // contiene el texto

    List<Paciente> findByNombreStartingWith(String inicio);      // empieza por

    Optional<Paciente> findByCodigoAndNombre(String codigo, String nombre);   // las dos condiciones

    List<Paciente> findAllByOrderByNombreDesc();                 // todos, ordenados (Z a A)

    boolean existsByCodigo(String codigo);                       // ¿existe?

    long countByNombreStartingWith(String inicio);               // cuantos
}
