# 📦 Apartado: DTO: qué datos entran y salen

La misma información de un médico, sin DTO y con DTO. Compara las dos primeras respuestas.

## Ejecutar

Necesitas JDK 21 o superior. No hace falta instalar Maven ni una base de datos.

```bash
./mvnw spring-boot:run          # Windows: mvnw.cmd spring-boot:run
```

En otra terminal (en Windows usa Git Bash):

```bash
curl -s -w "\nHTTP %{http_code}\n" "http://localhost:8080/sin-dto/medicos/1"
curl -s -w "\nHTTP %{http_code}\n" "http://localhost:8080/medicos/1"
curl -s -w "\nHTTP %{http_code}\n" "http://localhost:8080/medicos"
curl -s -w "\nHTTP %{http_code}\n" -X POST "http://localhost:8080/medicos" -H "Content-Type: application/json" -d '{"nombre":"Dra. Leon","especialidad":"Neurologia","documento":"CC-333","salario":999999}'
```

Detén la aplicación con `Ctrl+C`.

## Ejercicio

Crea el DTO `DetalleMedico` (nombre y especialidad) y la ruta `GET /medicos/{id}/detalle`.

Pista: Un `record` nuevo en `presentacion.dto` y, en el controlador, un método que use `.map(m -> new DetalleMedico(...))`.

La solución (solo los archivos que cambian) está en `solucion/`.
