package com.medisalud.negocio.service;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Component;

@Component                // bean generico
@Qualifier("whatsapp")
public class NotificadorWhatsapp implements Notificador {

    @Override
    public String enviar(String destinatario, String mensaje) {
        return "WhatsApp a " + destinatario + ": " + mensaje;
    }
}
