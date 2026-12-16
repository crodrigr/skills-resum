package com.medisalud;

import org.springframework.stereotype.Repository;

@Repository
public class RepositorioPacientes {

    public String telefonoDe(String nombre) {
        return nombre.equals("Irene") ? "300-111" : "300-222";
    }
}
