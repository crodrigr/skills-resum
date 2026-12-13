package com.medisalud.presentacion.controlador;

import com.medisalud.presentacion.dto.Login;
import com.medisalud.security.jwt.UtilJwt;
import java.util.Map;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ControladorAutenticacion {

    private final AuthenticationManager authenticationManager;
    private final UtilJwt utilJwt;

    public ControladorAutenticacion(AuthenticationManager authenticationManager, UtilJwt utilJwt) {
        this.authenticationManager = authenticationManager;
        this.utilJwt = utilJwt;
    }

    @PostMapping("/auth/login")
    public Map<String, String> login(@RequestBody Login datos) {
        // si la clave es incorrecta, aqui se lanza una excepcion y no hay token
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(datos.usuario(), datos.clave()));
        return Map.of("token", utilJwt.generarToken(datos.usuario()));
    }
}
