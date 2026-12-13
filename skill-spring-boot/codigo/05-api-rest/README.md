# 🌐 Unidad 5: Diseño de API REST

Un CRUD de médicos por HTTP, en tres capas, con H2.

## Ejecutar

Necesitas JDK 21 o superior. No hace falta instalar Maven ni una base de datos.

```bash
./mvnw spring-boot:run          # Windows: mvnw.cmd spring-boot:run
```

En otra terminal (en Windows usa Git Bash):

```bash
curl -s -w "\nHTTP %{http_code}\n" "http://localhost:8080/medicos"
curl -s -w "\nHTTP %{http_code}\n" "http://localhost:8080/medicos/buscar?especialidad=Pediatria"
curl -s -w "\nHTTP %{http_code}\n" -X POST "http://localhost:8080/medicos" -H "Content-Type: application/json" -d '{"nombre":"Dra. Leon","especialidad":"Neurologia"}'
curl -s -w "\nHTTP %{http_code}\n" -X PUT "http://localhost:8080/medicos/3" -H "Content-Type: application/json" -d '{"nombre":"Dra. Leon","especialidad":"Cardiologia"}'
curl -s -w "\nHTTP %{http_code}\n" -X DELETE "http://localhost:8080/medicos/3"
curl -s -w "\nHTTP %{http_code}\n" "http://localhost:8080/medicos/3"
```

Detén la aplicación con `Ctrl+C`.

## Ejercicio

Añade `GET /medicos/total`, que devuelva cuántos médicos hay.

Pista: Agrega en el controlador un método con `@GetMapping("/total")` que devuelva `servicio.listar().size()`.

La solución (solo los archivos que cambian) está en `solucion/`.
