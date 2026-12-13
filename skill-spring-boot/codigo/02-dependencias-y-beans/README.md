# 🔌 Unidad 2: Dependencias y Java Beans

Recordatorios de citas: el servicio pide un repositorio y un notificador, y Spring se los entrega.

## Ejecutar

Necesitas JDK 21 o superior. No hace falta instalar Maven ni una base de datos.

```bash
./mvnw spring-boot:run          # Windows: mvnw.cmd spring-boot:run
```

En otra terminal (en Windows usa Git Bash):

```bash
curl -s -w "\nHTTP %{http_code}\n" "http://localhost:8080/recordatorios/Irene"
curl -s -w "\nHTTP %{http_code}\n" "http://localhost:8080/contacto/Mario"
```

Detén la aplicación con `Ctrl+C`.

## Ejercicio

Añade un `NotificadorWhatsapp` y haz que los recordatorios se envíen por WhatsApp.

Pista: Crea la clase con `@Component` y `@Qualifier("whatsapp")`, y cambia el `@Qualifier` del constructor del servicio.

La solución (solo los archivos que cambian) está en `solucion/`.
