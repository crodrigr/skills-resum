package com.medisalud.presentacion.controlador;

import com.medisalud.negocio.excepcion.DatoInvalidoException;
import com.medisalud.negocio.model.Medico;
import com.medisalud.negocio.service.ServicioMedicos;
import com.medisalud.presentacion.dto.RespuestaError;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/medicos")
public class ControladorMedicos {

    private final ServicioMedicos servicio;

    public ControladorMedicos(ServicioMedicos servicio) {
        this.servicio = servicio;
    }

    @GetMapping("/{codigo}")
    public Medico buscar(@PathVariable String codigo) {
        return servicio.buscar(codigo);      // sin if ni try: la excepcion se encarga
    }

    @PostMapping
    public ResponseEntity<Medico> crear(@RequestBody Medico medico) {
        return ResponseEntity.status(HttpStatus.CREATED).body(servicio.crear(medico));
    }

    @PostMapping("/{codigo}/citas")
    public String reservar(@PathVariable String codigo) {
        return servicio.reservar(codigo);
    }

    // Solo atiende excepciones lanzadas desde ESTE controlador
    @ExceptionHandler(DatoInvalidoException.class)
    public ResponseEntity<RespuestaError> datoInvalido(DatoInvalidoException e) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(new RespuestaError(e.getMessage()));
    }
}
