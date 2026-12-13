package com.medisalud.presentacion.dto;

import com.medisalud.negocio.model.Medico;

// DTO = Data Transfer Object: un record con solo datos, en presentacion.dto
public record RespuestaMedico(Long id, String nombre, String especialidad) {   // sin salario ni documento

    // entidad -> DTO
    public static RespuestaMedico de(Medico medico) {
        return new RespuestaMedico(medico.getId(), medico.getNombre(), medico.getEspecialidad());
    }
}
