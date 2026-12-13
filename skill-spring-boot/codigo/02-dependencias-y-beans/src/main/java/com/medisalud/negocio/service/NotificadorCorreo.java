package com.medisalud.negocio.service;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Component;

@Component                // bean generico
@Qualifier("correo")
public class NotificadorCorreo implements Notificador {

    @Override
    public String enviar(String destinatario, String mensaje) {
        return "Correo a " + destinatario + ": " + mensaje;
    }
}
