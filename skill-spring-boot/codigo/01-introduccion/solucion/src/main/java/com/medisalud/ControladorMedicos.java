package com.medisalud;

import java.util.List;
import java.util.Optional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@RestController                    // esta clase atiende peticiones web
public class ControladorMedicos {

    // los datos: por ahora, una lista fija
    private final List<Medico> medicos = List.of(
            new Medico("M1", "Dra. Rojas", "Cardiologia"),
            new Medico("M2", "Dr. Vega", "Pediatria"),
            new Medico("M3", "Dra. Leon", "Cardiologia"));

    @GetMapping("/saludo")         // framework: yo no llamo a saludo(), el me llama
    public String saludo() {
        // libreria: aqui YO llamo a String.join cuando quiero
        return String.join(" ", "Hola", "desde", "MediSalud");
    }

    @GetMapping("/medicos")
    public List<Medico> listar() {
        return medicos;
    }

    @GetMapping("/medicos/total")
    public int total() {
        return medicos.size();
    }

    @GetMapping("/medicos/especialidad/{especialidad}")
    public List<String> porEspecialidad(@PathVariable String especialidad) {
        return medicos.stream()
                .filter(m -> m.especialidad().equalsIgnoreCase(especialidad))
                .map(Medico::nombre)
                .toList();
    }

    @GetMapping("/medicos/{codigo}")
    public String buscar(@PathVariable String codigo) {
        Optional<Medico> medico = medicos.stream().filter(m -> m.codigo().equals(codigo)).findFirst();
        return medico.map(Medico::nombre).orElse("No existe");
    }
}
