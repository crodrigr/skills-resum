package com.medisalud.negocio.service;

/** El contrato: cualquier forma de avisar. */
public interface Notificador {

    String enviar(String destinatario, String mensaje);
}
