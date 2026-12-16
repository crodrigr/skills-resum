# 🗄️ Resumen práctico: Backend y Bases de Datos

Las 6 unidades en formato corto: **mapa mental**, ideas clave, **un ejemplo** y **un ejercicio**.

## Cómo usarlo

- **Interactivo:** abre `index.html` con doble clic (no necesita servidor ni Internet).
- **Código:** cada carpeta de `codigo/` tiene el ejemplo, el ejercicio, la solución y `conceptos/` con un mini ejemplo por rama.

## Preparar el entorno

```bash
# Unidad 1 (opcional): Python 3, sin instalar librerías
python3 Ejemplo.py

# Unidad 5: MySQL 8.4 (la opción «🐳 Docker y conexión» del índice explica cada orden)
docker run -d --name bd-curso -e MYSQL_ROOT_PASSWORD=curso mysql:8.4
docker exec -it bd-curso mysql -uroot -pcurso --default-character-set=utf8mb4   # consola
docker exec -i bd-curso mysql -uroot -pcurso --default-character-set=utf8mb4 -t --force < Ejemplo.sql

# Unidad 6: MongoDB 7
docker run -d --name mongo-curso mongo:7
docker exec -it mongo-curso mongosh                                             # consola
docker cp Ejemplo.js mongo-curso:/tmp/e.js
docker exec mongo-curso mongosh --quiet practica /tmp/e.js
```

Los archivos SQL **borran y vuelven a crear** la base `practica`, y los de MongoDB vacían la base `practica`: usar solo contenedores de práctica.

![Mapa del curso](mapas/00-mapa-del-curso.svg)

## 🖥️ 1. Desarrollo del backend

> El backend recibe peticiones, aplica las reglas del negocio y guarda los datos.

![Mapa de la unidad 1](mapas/01-desarrollo-backend.svg)

[Abrir la unidad en la página](index.html#u1)

**Código:** [Ejemplo.py](codigo/01-desarrollo-backend/Ejemplo.py) · [Ejercicio.py](codigo/01-desarrollo-backend/Ejercicio.py)

**Por concepto:** [Front y back](codigo/01-desarrollo-backend/conceptos/Concepto1.py) · [Paradigmas](codigo/01-desarrollo-backend/conceptos/Concepto2.py) · [HTTP](codigo/01-desarrollo-backend/conceptos/Concepto3.py) · [Códigos de estado](codigo/01-desarrollo-backend/conceptos/Concepto4.py) · [API REST](codigo/01-desarrollo-backend/conceptos/Concepto5.py) · [Capas](codigo/01-desarrollo-backend/conceptos/Concepto6.py)

## 🗄️ 2. Introducción a las bases de datos

> Una base de datos guarda datos organizados en tablas relacionadas, sin repetir de más.

![Mapa de la unidad 2](mapas/02-introduccion-bases-de-datos.svg)

[Abrir la unidad en la página](index.html#u2)

Unidad visual, sin código.

## 🔁 3. Del modelo E-R al relacional

> Cada entidad se vuelve una tabla y cada relación, una clave foránea o una tabla intermedia.

![Mapa de la unidad 3](mapas/03-del-modelo-er-al-relacional.svg)

[Abrir la unidad en la página](index.html#u3)

Unidad visual, sin código.

## 🧹 4. Normalización

> Se reparten los datos en tablas para que cada hecho se guarde una sola vez.

![Mapa de la unidad 4](mapas/04-normalizacion.svg)

[Abrir la unidad en la página](index.html#u4)

Unidad visual, sin código.

## 🛠️ 5. Diseño físico y SQL

> El diseño se convierte en tablas reales con tipos y reglas, y se consulta con SQL.

![Mapa de la unidad 5](mapas/05-diseno-fisico-sql.svg)

[Abrir la unidad en la página](index.html#u5)

**Código:** [Ejemplo.sql](codigo/05-diseno-fisico-sql/Ejemplo.sql) · [Ejercicio.sql](codigo/05-diseno-fisico-sql/Ejercicio.sql)

**Por concepto:** [DDL y tipos](codigo/05-diseno-fisico-sql/conceptos/Concepto1.sql) · [Restricciones](codigo/05-diseno-fisico-sql/conceptos/Concepto2.sql) · [Insertar y consultar](codigo/05-diseno-fisico-sql/conceptos/Concepto3.sql) · [Posición y valor](codigo/05-diseno-fisico-sql/conceptos/Concepto4.sql) · [Álgebra](codigo/05-diseno-fisico-sql/conceptos/Concepto5.sql) · [Índices](codigo/05-diseno-fisico-sql/conceptos/Concepto6.sql)

## 🍃 6. Bases de datos NoSQL

> NoSQL («no solo SQL») guarda los datos en documentos, pares, columnas o grafos.

![Mapa de la unidad 6](mapas/06-nosql.svg)

[Abrir la unidad en la página](index.html#u6)

**Código:** [Ejemplo.js](codigo/06-nosql/Ejemplo.js) · [Ejercicio.js](codigo/06-nosql/Ejercicio.js)

**Por concepto:** [Qué es](codigo/06-nosql/conceptos/Concepto1.js) · [Consultar](codigo/06-nosql/conceptos/Concepto4.js) · [Cambiar](codigo/06-nosql/conceptos/Concepto5.js)

## Más en la página

- **Ejercicios y talleres** de cada unidad, con la solución oculta paso a paso.
- **Preguntas** de los cuestionarios, por temas, al azar o todas.
- [Mini proyecto](proyecto/mini-proyecto/guia/guia-mini-proyecto.md) (1 hora) y [proyecto final](proyecto/proyecto-final/guia/guia-proyecto-final.md).
