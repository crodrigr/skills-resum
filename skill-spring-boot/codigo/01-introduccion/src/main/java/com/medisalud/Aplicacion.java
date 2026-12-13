package com.medisalud;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication   // autoconfiguracion + escaneo de com.medisalud
public class Aplicacion {

    public static void main(String[] args) {   // main: aqui empieza todo
        SpringApplication.run(Aplicacion.class, args);
        System.out.println("Aplicacion lista en http://localhost:8080");
    }
}
