package com.medisalud.presentacion.controlador;

import com.medisalud.negocio.model.Medico;
import com.medisalud.negocio.service.ServicioMedicos;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

// capa presentacion: atiende las peticiones
@RestController                    // esta clase atiende peticiones web
public class ControladorMedicos {

    private final ServicioMedicos servicio;

    // constructor: el contenedor de Spring ve que pide y le entrega el bean
    public ControladorMedicos(ServicioMedicos servicio) {
        this.servicio = servicio;
    }

    @GetMapping("/saludo")         // framework: yo no llamo a saludo(), el me llama
    public String saludo() {
        // libreria: aqui YO llamo a String.join cuando quiero
        return String.join(" ", "Hola", "desde", "MediSalud");
    }

    @GetMapping("/medicos")
    public List<Medico> listar() {
        return servicio.listar();
    }

    @GetMapping("/medicos/total")
    public int total() {
        return servicio.listar().size();
    }

    @GetMapping("/medicos/especialidad/{especialidad}")
    public List<String> porEspecialidad(@PathVariable String especialidad) {
        return servicio.nombresPorEspecialidad(especialidad);
    }

    @GetMapping("/medicos/{codigo}")
    public String buscar(@PathVariable String codigo) {
        return servicio.buscar(codigo).map(Medico::nombre).orElse("No existe");
    }
}
