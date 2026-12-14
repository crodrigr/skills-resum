# 🗄️ Resumen práctico: Backend y Bases de Datos

Las 6 unidades en formato corto: **mapa mental**, ideas clave, **un ejemplo** y **un ejercicio**.

## Cómo usarlo

- **Interactivo:** abre `index.html` con doble clic (no necesita servidor ni Internet).
- **Código:** cada carpeta de `codigo/` tiene el ejemplo, el ejercicio, la solución y `conceptos/` con un mini ejemplo por rama.

## Preparar el entorno

```bash
# Unidad 1: Python 3, sin instalar librerías
python3 Ejemplo.py

# Unidades 2 a 5: MySQL 8.4 (esperar cerca de un minuto tras el primer arranque)
docker run -d --name bd-curso -e MYSQL_ROOT_PASSWORD=curso mysql:8.4
docker exec -i bd-curso mysql -uroot -pcurso --default-character-set=utf8mb4 -t --force < Ejemplo.sql

# Unidad 6: MongoDB 7
docker run -d --name mongo-curso mongo:7
docker cp Ejemplo.js mongo-curso:/tmp/e.js
docker exec mongo-curso mongosh --quiet practica /tmp/e.js
```

Los archivos SQL **borran y vuelven a crear** la base `practica`, y los de MongoDB vacían la base `practica`: usar solo contenedores de práctica.

![Mapa del curso](mapas/00-mapa-del-curso.svg)

## 🖥️ 1. Desarrollo del backend

> El backend recibe peticiones, aplica las reglas del negocio y guarda los datos.

![Mapa de la unidad 1](mapas/01-desarrollo-backend.svg)

**Ejemplo:** [Ejemplo.py](codigo/01-desarrollo-backend/Ejemplo.py)

**Por concepto:** [Front y back](codigo/01-desarrollo-backend/conceptos/Concepto1.py) · [Paradigmas](codigo/01-desarrollo-backend/conceptos/Concepto2.py) · [HTTP](codigo/01-desarrollo-backend/conceptos/Concepto3.py) · [Códigos de estado](codigo/01-desarrollo-backend/conceptos/Concepto4.py) · [API REST](codigo/01-desarrollo-backend/conceptos/Concepto5.py) · [Capas](codigo/01-desarrollo-backend/conceptos/Concepto6.py)

**Ejercicio:** Añadir `DELETE /citas/1`: responde 204 si la cita existe y 404 si no. → [Ejercicio.py](codigo/01-desarrollo-backend/Ejercicio.py)

## 🗄️ 2. Introducción a las bases de datos

> Una base de datos guarda datos organizados en tablas relacionadas, sin repetir de más.

![Mapa de la unidad 2](mapas/02-introduccion-bases-de-datos.svg)

**Ejemplo:** [Ejemplo.sql](codigo/02-introduccion-bases-de-datos/Ejemplo.sql)

**Por concepto:** [Dato e información](codigo/02-introduccion-bases-de-datos/conceptos/Concepto1.sql) · [Tablas](codigo/02-introduccion-bases-de-datos/conceptos/Concepto2.sql) · [Claves](codigo/02-introduccion-bases-de-datos/conceptos/Concepto3.sql) · [Entidades y atributos](codigo/02-introduccion-bases-de-datos/conceptos/Concepto4.sql) · [Cardinalidad](codigo/02-introduccion-bases-de-datos/conceptos/Concepto5.sql)

**Ejercicio:** Crear la tabla `prestamo` (número como clave y un usuario que debe existir), prestar un libro a `U2` con el número 1 y mostrar quién tiene cada préstamo. → [Ejercicio.sql](codigo/02-introduccion-bases-de-datos/Ejercicio.sql)

## 🔁 3. Del modelo E-R al relacional

> Cada entidad se vuelve una tabla y cada relación, una clave foránea o una tabla intermedia.

![Mapa de la unidad 3](mapas/03-del-modelo-er-al-relacional.svg)

**Ejemplo:** [Ejemplo.sql](codigo/03-del-modelo-er-al-relacional/Ejemplo.sql)

**Por concepto:** [Tres modelos](codigo/03-del-modelo-er-al-relacional/conceptos/Concepto1.sql) · [Del enunciado](codigo/03-del-modelo-er-al-relacional/conceptos/Concepto2.sql) · [Participación](codigo/03-del-modelo-er-al-relacional/conceptos/Concepto3.sql) · [Atributos](codigo/03-del-modelo-er-al-relacional/conceptos/Concepto4.sql) · [Relaciones](codigo/03-del-modelo-er-al-relacional/conceptos/Concepto5.sql)

**Ejercicio:** Los usuarios se inscriben en talleres (N:M). Crear `inscripcion` con clave compuesta, inscribir a `U1` en `T1` y `T2`, y a `U2` en `T1`; mostrar cuántos inscritos tiene cada taller. → [Ejercicio.sql](codigo/03-del-modelo-er-al-relacional/Ejercicio.sql)

## 🧹 4. Normalización

> Se reparten los datos en tablas para que cada hecho se guarde una sola vez.

![Mapa de la unidad 4](mapas/04-normalizacion.svg)

**Ejemplo:** [Ejemplo.sql](codigo/04-normalizacion/Ejemplo.sql)

**Por concepto:** [Anomalías](codigo/04-normalizacion/conceptos/Concepto1.sql) · [Dependencias](codigo/04-normalizacion/conceptos/Concepto2.sql) · [1FN](codigo/04-normalizacion/conceptos/Concepto3.sql) · [2FN](codigo/04-normalizacion/conceptos/Concepto4.sql) · [3FN](codigo/04-normalizacion/conceptos/Concepto5.sql) · [4FN](codigo/04-normalizacion/conceptos/Concepto6.sql)

**Ejercicio:** Llevar `consultorio` a 3FN: separar `sede` (codigo, ciudad) y dejar `sala` (numero, sede). → [Ejercicio.sql](codigo/04-normalizacion/Ejercicio.sql)

## 🛠️ 5. Diseño físico y SQL

> El diseño se convierte en tablas reales con tipos y reglas, y se consulta con SQL.

![Mapa de la unidad 5](mapas/05-diseno-fisico-sql.svg)

**Ejemplo:** [Ejemplo.sql](codigo/05-diseno-fisico-sql/Ejemplo.sql)

**Por concepto:** [DDL y tipos](codigo/05-diseno-fisico-sql/conceptos/Concepto1.sql) · [Restricciones](codigo/05-diseno-fisico-sql/conceptos/Concepto2.sql) · [Insertar y consultar](codigo/05-diseno-fisico-sql/conceptos/Concepto3.sql) · [Posición y valor](codigo/05-diseno-fisico-sql/conceptos/Concepto4.sql) · [Álgebra](codigo/05-diseno-fisico-sql/conceptos/Concepto5.sql) · [Índices](codigo/05-diseno-fisico-sql/conceptos/Concepto6.sql)

**Ejercicio:** Mostrar cuántos préstamos tiene cada usuario, incluidos los que no tienen ninguno, del que más tiene al que menos. → [Ejercicio.sql](codigo/05-diseno-fisico-sql/Ejercicio.sql)

## 🍃 6. Bases de datos NoSQL

> NoSQL («no solo SQL») guarda los datos en documentos, pares, columnas o grafos.

![Mapa de la unidad 6](mapas/06-nosql.svg)

**Ejemplo:** [Ejemplo.js](codigo/06-nosql/Ejemplo.js)

**Por concepto:** [Qué es](codigo/06-nosql/conceptos/Concepto1.js) · [Funcionamiento](codigo/06-nosql/conceptos/Concepto2.js) · [Tipos](codigo/06-nosql/conceptos/Concepto3.js) · [Consultar](codigo/06-nosql/conceptos/Concepto4.js) · [Cambiar](codigo/06-nosql/conceptos/Concepto5.js) · [¿SQL o NoSQL?](codigo/06-nosql/conceptos/Concepto6.js)

**Ejercicio:** Listar los títulos de R. Peña, sumar 1 ejemplar a todos sus libros y mostrar título y disponibles. → [Ejercicio.js](codigo/06-nosql/Ejercicio.js)
