package com.medisalud.negocio.model;

import java.io.Serializable;

/** Java Bean: atributos privados, constructor vacio y getters y setters. */
public class DatosContacto implements Serializable {

    private String nombre;
    private String telefono;

    public DatosContacto() {
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getTelefono() {
        return telefono;
    }

    public void setTelefono(String telefono) {
        this.telefono = telefono;
    }
}
