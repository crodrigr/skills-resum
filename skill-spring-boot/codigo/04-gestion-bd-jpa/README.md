# 🔗 Unidad 4: Gestión de bases de datos con JPA

Carga pacientes, historias, citas y médicos en H2 y hace un CRUD. El programa termina solo.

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

Agrega a Ana una cita `Examen` usando solo el paciente e imprime `Resultado: 2 citas` con `citas.count()`.

Pista: Usa `ana.agregarCita("Examen")`, después `pacientes.flush()` y al final imprime el `count()`.

La solución (solo los archivos que cambian) está en `solucion/`.
