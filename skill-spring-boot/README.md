# 🍃 Resumen práctico del curso de Spring Boot

Las 8 unidades, más un apartado de DTO, en formato corto: **mapa mental**, ideas clave, **un proyecto ejecutable** y **un ejercicio**.

## Cómo usarlo

- **Interactivo:** abre `index.html` con doble clic (no necesita servidor).
- **Código:** cada carpeta de `codigo/` es un proyecto Spring Boot completo; se arranca con `./mvnw spring-boot:run`.
- **Requisitos:** JDK 21 o superior. La primera vez Maven descarga las librerías (necesita Internet).

![Mapa del curso](mapas/00-mapa-del-curso.svg)

## 🍃 1. Introducción a Spring Boot

> Spring Boot arma una aplicación web de Java con muy poca configuración: tú escribes las clases y él arranca el servidor y las usa.

![Mapa mental](mapas/01-introduccion.svg)

**Proyecto:** [codigo/01-introduccion](codigo/01-introduccion/README.md)

**Ejercicio:** Añade la ruta `GET /medicos/total`, que devuelva cuántos médicos hay.

## 🔌 2. Dependencias y Java Beans

> Una clase no crea lo que necesita: lo pide en su constructor y Spring se lo entrega.

![Mapa mental](mapas/02-dependencias-y-beans.svg)

**Proyecto:** [codigo/02-dependencias-y-beans](codigo/02-dependencias-y-beans/README.md)

**Ejercicio:** Crea un `ServicioSaludos` e inyéctalo en el controlador para que `GET /saludos/Irene` responda `Hola, Irene`.

## 🗃️ 3. Introducción a JPA

> Trabajas con objetos Java y Hibernate escribe el SQL por ti.

![Mapa mental](mapas/03-introduccion-jpa.svg)

**Proyecto:** [codigo/03-introduccion-jpa](codigo/03-introduccion-jpa/README.md)

**Ejercicio:** Guarda un tercer paciente (`P-003`, `Eva Sol`) e imprime `Resultado: 3 pacientes` usando `count()`.

## 🔗 4. Gestión de bases de datos con JPA

> Las relaciones entre objetos se declaran con anotaciones y los repositorios hacen el CRUD.

![Mapa mental](mapas/04-gestion-bd-jpa.svg)

**Proyecto:** [codigo/04-gestion-bd-jpa](codigo/04-gestion-bd-jpa/README.md)

**Ejercicio:** Agrega a Ana una cita `Examen` usando solo el paciente e imprime `Resultado: 2 citas` con `citas.count()`.

## 🌐 5. Diseño de API REST

> Cada recurso tiene una URL, cada acción un verbo HTTP y cada resultado un código.

![Mapa mental](mapas/05-api-rest.svg)

**Proyecto:** [codigo/05-api-rest](codigo/05-api-rest/README.md)

**Ejercicio:** Añade `GET /medicos/total`, que devuelva cuántos médicos hay.

## 📦 Apartado: DTO: qué datos entran y salen

> Un DTO es la forma de los datos que viajan por la API, separada de la tabla.

![Mapa mental](mapas/05b-dto.svg)

**Proyecto:** [codigo/05b-dto](codigo/05b-dto/README.md)

**Ejercicio:** Crea el DTO `DetalleMedico` (nombre y especialidad) y la ruta `GET /medicos/{id}/detalle`.

## 📘 6. Documentación de APIs con Swagger

> Una dependencia y tu API queda documentada y se puede probar desde el navegador.

![Mapa mental](mapas/06-swagger.svg)

**Proyecto:** [codigo/06-swagger](codigo/06-swagger/README.md)

**Ejercicio:** Añade `GET /medicos/total` y mueve Swagger UI a `/ayuda.html`. Comprueba las dos cosas.

## 🚨 7. Manejo de excepciones

> El servicio lanza una excepción con nombre claro y Spring la convierte en el código HTTP correcto.

![Mapa mental](mapas/07-excepciones.svg)

**Proyecto:** [codigo/07-excepciones](codigo/07-excepciones/README.md)

**Ejercicio:** Haz que el 404 de médico no encontrado responda también con `{"error": ...}`, desde el manejador global.

## 🔐 8. Spring Boot Security y JWT

> Cada petición pasa por una cadena de filtros que decide quién eres y qué puedes hacer.

![Mapa mental](mapas/08-security-jwt.svg)

**Proyecto:** [codigo/08-security-jwt](codigo/08-security-jwt/README.md)

**Ejercicio:** Crea el usuario `luis` con clave `abc123` y entra con él a `/medicos`.

## 🧩 Además, en la página interactiva

- **Ejercicios y taller** por unidad, con la solución oculta que se destapa paso a paso.
- **Preguntas:** todas las de los cuestionarios, al azar, por tema o completas.
- **[Mini proyecto](proyecto/mini-proyecto/guia/guia-mini-proyecto.md)** (1 hora) y **[proyecto final](proyecto/proyecto-final/guia/guia-proyecto-final.md)**.

Los datos salen de `generar_ejercicios.py`, `generar_preguntas.py`, `generar_mini.py` y `generar_proyecto.py` (en `verificacion/resumen-practico/`), que escriben en `skill-resumen-practico/skill-spring-boot`.
