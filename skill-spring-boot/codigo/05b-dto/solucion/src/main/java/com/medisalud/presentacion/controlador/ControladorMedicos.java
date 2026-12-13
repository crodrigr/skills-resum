package com.medisalud.presentacion.controlador;

import com.medisalud.negocio.model.Medico;
import com.medisalud.negocio.service.ServicioMedicos;
import com.medisalud.presentacion.dto.DetalleMedico;
import com.medisalud.presentacion.dto.RespuestaMedico;
import com.medisalud.presentacion.dto.ResumenMedico;
import com.medisalud.presentacion.dto.SolicitudMedico;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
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

    @GetMapping("/{id}")
    public ResponseEntity<RespuestaMedico> buscar(@PathVariable Long id) {   // sale un DTO
        return servicio.buscar(id)
                .map(RespuestaMedico::de)          // convierte antes de responder
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<RespuestaMedico> crear(@RequestBody SolicitudMedico solicitud) {   // entra un DTO
        Medico guardado = servicio.guardar(solicitud.aEntidad());                             // DTO -> entidad
        return ResponseEntity.status(HttpStatus.CREATED).body(RespuestaMedico.de(guardado));  // entidad -> DTO
    }

    @GetMapping("/{id}/detalle")
    public ResponseEntity<DetalleMedico> detalle(@PathVariable Long id) {
        return servicio.buscar(id)
                .map(m -> new DetalleMedico(m.getNombre(), m.getEspecialidad()))
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @GetMapping
    public List<ResumenMedico> listar() {
        return servicio.listar().stream()                        // cada entidad...
                .map(m -> new ResumenMedico(m.getNombre()))      // ...se convierte en un DTO
                .toList();
    }
}
