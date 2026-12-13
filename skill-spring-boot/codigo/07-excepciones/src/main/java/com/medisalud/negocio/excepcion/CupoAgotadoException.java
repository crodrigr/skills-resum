package com.medisalud.negocio.excepcion;

public class CupoAgotadoException extends RuntimeException {

    public CupoAgotadoException(String dato) {
        super("No quedan cupos con " + dato);
    }
}
