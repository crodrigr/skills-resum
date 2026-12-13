# 📘 Unidad 6: Documentación de APIs con Swagger

Una API de médicos documentada sola. Abre http://localhost:8080/doc/swagger-ui.html en el navegador.

## Ejecutar

Necesitas JDK 21 o superior. No hace falta instalar Maven ni una base de datos.

```bash
./mvnw spring-boot:run          # Windows: mvnw.cmd spring-boot:run
```

En otra terminal (en Windows usa Git Bash):

```bash
curl -s -w "\nHTTP %{http_code}\n" "http://localhost:8080/medicos"
curl -s -w "\nHTTP %{http_code}\n" "http://localhost:8080/v3/api-docs"
curl -s -w "\nHTTP %{http_code}\n" -L -o /dev/null "http://localhost:8080/doc/swagger-ui.html"
```

Detén la aplicación con `Ctrl+C`.

## Ejercicio

Añade `GET /medicos/total` y mueve Swagger UI a `/ayuda.html`. Comprueba las dos cosas.

Pista: Un método `@GetMapping("/total")` y la propiedad `springdoc.swagger-ui.path=/ayuda.html`.

La solución (solo los archivos que cambian) está en `solucion/`.
