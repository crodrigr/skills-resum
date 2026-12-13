package com.medisalud.presentacion.controlador;

import com.medisalud.negocio.model.Medico;
import com.medisalud.negocio.service.ServicioMedicos;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController                      // controlador (capa de presentacion)
@RequestMapping("/medicos")          // el recurso: un sustantivo en plural, sin verbos
public class ControladorMedicos {

    private final ServicioMedicos servicio;        // presentacion -> negocio

    public ControladorMedicos(ServicioMedicos servicio) {
        this.servicio = servicio;
    }

    @GetMapping                      // peticion: GET /medicos
    public List<Medico> listar() {   // respuesta: codigo 200 y la lista en JSON
        return servicio.listar();
    }

    @GetMapping("/{id}")             // verbo GET: leer
    public ResponseEntity<Medico> buscar(@PathVariable Long id) {
        return servicio.buscar(id)
                .map(ResponseEntity::ok)                               // 200
                .orElseGet(() -> ResponseEntity.notFound().build());   // 404
    }

    @GetMapping("/buscar")           // GET /medicos/buscar?especialidad=Pediatria
    public List<Medico> porEspecialidad(@RequestParam String especialidad) {
        return servicio.porEspecialidad(especialidad);
    }

    @GetMapping("/total")            // GET /medicos/total
    public int total() {
        return servicio.listar().size();
    }

    @PostMapping                     // POST /medicos
    public ResponseEntity<Medico> crear(@RequestBody Medico medico) {
        return ResponseEntity.status(HttpStatus.CREATED).body(servicio.guardar(medico));   // 201
    }

    @PutMapping("/{id}")             // PUT /medicos/1
    public ResponseEntity<Medico> actualizar(@PathVariable Long id, @RequestBody Medico datos) {
        return servicio.actualizar(id, datos)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")          // verbo DELETE: borrar, con la misma ruta
    public ResponseEntity<Void> borrar(@PathVariable Long id) {
        return servicio.borrar(id) ? ResponseEntity.ok().build() : ResponseEntity.notFound().build();
    }
}
