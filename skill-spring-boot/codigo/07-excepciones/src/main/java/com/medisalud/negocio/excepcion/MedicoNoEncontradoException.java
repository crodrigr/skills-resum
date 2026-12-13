package com.medisalud.negocio.excepcion;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

// Excepcion propia: hereda de RuntimeException y dice que paso
@ResponseStatus(HttpStatus.NOT_FOUND)     // si nadie la maneja: 404
public class MedicoNoEncontradoException extends RuntimeException {

    public MedicoNoEncontradoException(String codigo) {
        super("No existe el medico " + codigo);
    }
}
