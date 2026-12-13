package com.medisalud.presentacion.dto;

import com.medisalud.negocio.model.Medico;

/** Lo unico que el cliente puede enviar: ni id ni salario. */
public record SolicitudMedico(String nombre, String especialidad, String documento) {

    // DTO -> entidad: el salario lo decide el servidor
    public Medico aEntidad() {
        return new Medico(nombre, especialidad, 5000, documento);
    }
}
