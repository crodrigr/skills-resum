package com.medisalud.security.jwt;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import java.nio.charset.StandardCharsets;
import java.util.Date;
import javax.crypto.SecretKey;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

@Component
public class UtilJwt {

    private final SecretKey clave;

    public UtilJwt(@Value("${jwt.secret}") String secreto) {
        this.clave = Keys.hmacShaKeyFor(secreto.getBytes(StandardCharsets.UTF_8));
    }

    public String generarToken(String usuario) {
        return Jwts.builder()
                .subject(usuario)                                              // quien es
                .issuedAt(new Date())
                .expiration(new Date(System.currentTimeMillis() + 3_600_000))  // 1 hora
                .signWith(clave)                                               // firma
                .compact();                                                    // header.payload.firma
    }

    /** Devuelve el usuario; falla si la firma no es valida o el token vencio. */
    public String usuarioDe(String token) {
        return Jwts.parser().verifyWith(clave).build().parseSignedClaims(token).getPayload().getSubject();
    }
}
