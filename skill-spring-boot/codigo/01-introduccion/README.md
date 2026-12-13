# 🍃 Unidad 1: Introducción a Spring Boot

Una API pequeña de médicos: arranca un servidor y responde peticiones.

## Ejecutar

Necesitas JDK 21 o superior. No hace falta instalar Maven ni una base de datos.

```bash
./mvnw spring-boot:run          # Windows: mvnw.cmd spring-boot:run
```

En otra terminal (en Windows usa Git Bash):

```bash
curl -s -w "\nHTTP %{http_code}\n" "http://localhost:8080/saludo"
curl -s -w "\nHTTP %{http_code}\n" "http://localhost:8080/medicos"
curl -s -w "\nHTTP %{http_code}\n" "http://localhost:8080/medicos/especialidad/cardiologia"
curl -s -w "\nHTTP %{http_code}\n" "http://localhost:8080/medicos/M9"
```

Detén la aplicación con `Ctrl+C`.

## Ejercicio

Añade la ruta `GET /medicos/total`, que devuelva cuántos médicos hay.

Pista: Agrega un método con `@GetMapping("/medicos/total")` que devuelva `servicio.listar().size()`.

La solución (solo los archivos que cambian) está en `solucion/`.
