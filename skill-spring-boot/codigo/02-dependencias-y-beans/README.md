# 🔌 Unidad 2: Dependencias y Java Beans

Inyección de dependencias en tres clases: el controlador pide el servicio y el servicio pide el repositorio.

## Ejecutar

Necesitas JDK 21 o superior. No hace falta instalar Maven ni una base de datos.

```bash
./mvnw spring-boot:run          # Windows: mvnw.cmd spring-boot:run
```

En otra terminal (en Windows usa Git Bash):

```bash
curl -s -w "\nHTTP %{http_code}\n" "http://localhost:8080/recordatorios/Irene"
```

Detén la aplicación con `Ctrl+C`.

## Ejercicio

Crea un `ServicioSaludos` e inyéctalo en el controlador para que `GET /saludos/Irene` responda `Hola, Irene`.

Pista: Marca la clase nueva con `@Service` y pídela como segundo parámetro del constructor del controlador.

La solución (solo los archivos que cambian) está en `solucion/`.
