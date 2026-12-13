package com.medisalud.negocio.excepcion;

public class DatoInvalidoException extends RuntimeException {

    public DatoInvalidoException(String dato) {
        super("Falta el campo " + dato);
    }
}
