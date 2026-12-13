package com.medisalud.presentacion.excepcion;

import com.medisalud.negocio.excepcion.CupoAgotadoException;
import com.medisalud.negocio.excepcion.MedicoNoEncontradoException;
import com.medisalud.presentacion.dto.RespuestaError;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;

@ControllerAdvice                  // global: un solo lugar para TODOS los controladores
public class ManejadorGlobal {

    @ExceptionHandler(CupoAgotadoException.class)
    public ResponseEntity<RespuestaError> sinCupo(CupoAgotadoException e) {
        return ResponseEntity.status(HttpStatus.CONFLICT).body(new RespuestaError(e.getMessage()));
    }

    @ExceptionHandler(MedicoNoEncontradoException.class)
    public ResponseEntity<RespuestaError> noEncontrado(MedicoNoEncontradoException e) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(new RespuestaError(e.getMessage()));
    }
}
