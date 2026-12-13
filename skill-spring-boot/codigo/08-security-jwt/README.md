# 🔐 Unidad 8: Spring Boot Security y JWT

Una API protegida: ruta pública, acceso con usuario y clave, login que entrega un token y acceso con ese token. Usuario `ana`, clave `clave123`. Tras el login, copia el token en la variable `TOKEN`.

## Ejecutar

Necesitas JDK 21 o superior. No hace falta instalar Maven ni una base de datos.

```bash
./mvnw spring-boot:run          # Windows: mvnw.cmd spring-boot:run
```

En otra terminal (en Windows usa Git Bash):

```bash
curl -s -w "\nHTTP %{http_code}\n" "http://localhost:8080/publico"
curl -s -w "\nHTTP %{http_code}\n" -o /dev/null "http://localhost:8080/medicos"
curl -s -w "\nHTTP %{http_code}\n" -u ana:clave123 "http://localhost:8080/medicos"
curl -s -w "\nHTTP %{http_code}\n" -X POST "http://localhost:8080/auth/login" -H "Content-Type: application/json" -d '{"usuario":"ana","clave":"clave123"}'
# antes, una sola vez:  TOKEN=el_token_que_devolvio_el_login
curl -s -w "\nHTTP %{http_code}\n" -H "Authorization: Bearer $TOKEN" "http://localhost:8080/medicos"
```

Detén la aplicación con `Ctrl+C`.

## Ejercicio

Crea el usuario `luis` con clave `abc123` y entra con él a `/medicos`.

Pista: En el constructor de `ServicioDetallesUsuario`, añade otra línea `claves.put(...)` con la clave cifrada.

La solución (solo los archivos que cambian) está en `solucion/`.
