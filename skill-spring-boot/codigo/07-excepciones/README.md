# 🚨 Unidad 7: Manejo de excepciones

Una API de médicos que responde 404, 409 o 400 según lo que falle.

## Ejecutar

Necesitas JDK 21 o superior. No hace falta instalar Maven ni una base de datos.

```bash
./mvnw spring-boot:run          # Windows: mvnw.cmd spring-boot:run
```

En otra terminal (en Windows usa Git Bash):

```bash
curl -s -w "\nHTTP %{http_code}\n" "http://localhost:8080/medicos/M1"
curl -s -w "\nHTTP %{http_code}\n" -o /dev/null "http://localhost:8080/medicos/M9"
curl -s -w "\nHTTP %{http_code}\n" -X POST -o /dev/null "http://localhost:8080/medicos" -H "Content-Type: application/json" -d '{"codigo":"M1","nombre":"Dra. Leon","cupos":2}'
curl -s -w "\nHTTP %{http_code}\n" -X POST "http://localhost:8080/medicos" -H "Content-Type: application/json" -d '{"codigo":"M3","nombre":"","cupos":2}'
curl -s -w "\nHTTP %{http_code}\n" -X POST "http://localhost:8080/medicos/M2/citas"
```

Detén la aplicación con `Ctrl+C`.

## Ejercicio

Haz que el 404 de médico no encontrado responda también con `{"error": ...}`, desde el manejador global.

Pista: Añade en `ManejadorGlobal` un método con `@ExceptionHandler(MedicoNoEncontradoException.class)`.

La solución (solo los archivos que cambian) está en `solucion/`.
