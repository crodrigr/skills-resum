package com.medisalud.negocio.service;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Component;

@Component                // bean generico
@Qualifier("sms")
public class NotificadorSms implements Notificador {

    @Override
    public String enviar(String destinatario, String mensaje) {
        return "SMS a " + destinatario + ": " + mensaje;
    }
}
