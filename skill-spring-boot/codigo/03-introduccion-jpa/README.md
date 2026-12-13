# 🗃️ Unidad 3: Introducción a JPA

Guarda pacientes y una cita en una base en memoria y muestra el SQL. El programa termina solo.

## Ejecutar

Necesitas JDK 21 o superior. No hace falta instalar Maven ni una base de datos.

```bash
./mvnw spring-boot:run          # Windows: mvnw.cmd spring-boot:run
```

En otra terminal (en Windows usa Git Bash):

```bash
# Esta unidad muestra todo en la consola al arrancar.
```

Detén la aplicación con `Ctrl+C`.

## Ejercicio

Guarda un tercer paciente (`P-003`, `Eva Sol`) e imprime `Resultado: 3 pacientes` usando `count()`.

Pista: Al final de `run`, usa `pacientes.save(...)` y luego `System.out.println("Resultado: " + pacientes.count() + " pacientes")`.

La solución (solo los archivos que cambian) está en `solucion/`.
