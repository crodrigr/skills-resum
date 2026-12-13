package com.medisalud.security;

import java.util.HashMap;
import java.util.Map;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class ServicioDetallesUsuario implements UserDetailsService {

    private final Map<String, String> claves = new HashMap<>();   // usuario -> clave CIFRADA

    public ServicioDetallesUsuario(PasswordEncoder encoder) {
        claves.put("ana", encoder.encode("clave123"));
        claves.put("luis", encoder.encode("abc123"));
    }

    @Override
    public UserDetails loadUserByUsername(String usuario) throws UsernameNotFoundException {
        String hash = claves.get(usuario);
        if (hash == null) {
            throw new UsernameNotFoundException(usuario);
        }
        return User.withUsername(usuario).password(hash).build();
    }
}
