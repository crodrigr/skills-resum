package com.medisalud.security;

import com.medisalud.security.jwt.FiltroAutenticacionJwt;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
public class ConfiguracionSeguridad {

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration configuracion) throws Exception {
        return configuracion.getAuthenticationManager();
    }

    @Bean
    // la cadena de filtros que atraviesa cada peticion
    public SecurityFilterChain securityFilterChain(HttpSecurity http, FiltroAutenticacionJwt filtroJwt) throws Exception {
        return http
                .csrf(csrf -> csrf.disable())                  // API sin sesion ni formularios
                .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                // ¿puedes? (autorizacion): que rutas se abren
                .authorizeHttpRequests(a -> a
                        .requestMatchers("/publico", "/auth/login").permitAll()
                        // ¿quien eres? (autenticacion): sin identificarte, 401
                        .anyRequest().authenticated())
                // simple: con curl -u usuario:clave, en cada peticion
                .httpBasic(Customizer.withDefaults())
                .addFilterBefore(filtroJwt, UsernamePasswordAuthenticationFilter.class)
                .build();
    }
}
