package com.medisalud.negocio.excepcion;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

@ResponseStatus(HttpStatus.CONFLICT)
public class MedicoDuplicadoException extends RuntimeException {

    public MedicoDuplicadoException(String dato) {
        super("Ya existe el medico " + dato);
    }
}
