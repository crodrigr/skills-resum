package com.medisalud.persistence.repository;

import java.util.Map;
import org.springframework.stereotype.Repository;

@Repository          // bean de la capa de persistencia
public class RepositorioPacientesEnMemoria implements RepositorioPacientes {

    private final Map<String, String> telefonos = Map.of("Irene", "300-111", "Mario", "300-222");

    @Override
    public String telefonoDe(String nombre) {
        return telefonos.getOrDefault(nombre, "sin telefono");
    }
}
