# Proyecto final: Academia

Los datos de una academia, desde el enunciado hasta la base funcionando y el diseño de su API.

## Reglas

- El correo de un estudiante no se repite.
- Nadie se matricula dos veces en el mismo curso.
- El cupo es mayor que cero.
- La nota va de 0 a 5.

## 0. Enunciado

**Qué se hace:** leer el problema y separar entidades, atributos y relaciones.

**Cómo:** Los sustantivos sugieren entidades; los verbos, relaciones.

Una academia ofrece **cursos**. De cada curso se guarda código, nombre y cupo, y lo dicta un
**docente** (documento, nombre). Los **estudiantes** (documento, nombre, correo) se matriculan
en varios cursos; de cada **matrícula** se guarda la fecha y la nota final, que al principio no existe.

Reglas:

1. El correo de un estudiante no se repite.
2. Nadie se matricula dos veces en el mismo curso.
3. El cupo es mayor que cero.
4. La nota va de 0 a 5.

| Sustantivo | ¿Qué es? |
|---|---|
| docente, curso, estudiante | entidades |
| matrícula | relación N:M entre estudiante y curso, con atributos |
| fecha, nota | atributos de la relación |

**Resultado:** La matrícula tiene datos propios: es una relación con atributos.

## 1. Diagrama E-R

**Qué se hace:** dibujar el modelo conceptual.

**Cómo:** Entidades, atributos y cardinalidades, **todavía sin claves foráneas**.

Cómo se lee:

- Un docente dicta muchos cursos; cada curso tiene un docente (1:N).
- Un estudiante toma muchos cursos y un curso tiene muchos estudiantes (N:M).
- La relación N:M se resuelve con MATRICULA.

**Resultado:** Docente–curso es 1:N y estudiante–curso, N:M.

## 2. A tablas

**Qué se hace:** aplicar las reglas de conversión.

**Cómo:** Cada entidad es una tabla; la relación N:M, una tabla intermedia.

```mermaid
erDiagram
  DOCENTE    ||--o{ CURSO      : dicta
  ESTUDIANTE ||--o{ MATRICULA  : hace
  CURSO      ||--o{ MATRICULA  : recibe
```

| Regla de conversión | Resultado |
|---|---|
| Cada entidad es una tabla | docente, curso, estudiante |
| 1:N → clave foránea en el lado «muchos» | curso.documento_docente |
| N:M → tabla intermedia | matricula |

- docente(documento PK, nombre)
- curso(codigo PK, nombre, cupo, documento_docente FK)
- estudiante(documento PK, nombre, correo único)
- matricula(documento_estudiante PK FK, codigo_curso PK FK, fecha, nota)

La clave de `matricula` es la pareja estudiante y curso: así nadie se matricula dos veces.

**Resultado:** Cuatro tablas.

## 3. Normalización

**Qué se hace:** revisar que cada dato se guarde una sola vez.

**Cómo:** Se parte de una tabla plana y se aplican 1FN, 2FN y 3FN.

Si todo se guardara en una sola tabla:

| estudiante | correo | curso | nombre_curso | docente | fecha |
|---|---|---|---|---|---|
| 1001 | ana@academia.example | BD | Bases de datos | Marta Ríos | 2026-03-02 |
| 1002 | luis@academia.example | BD | Bases de datos | Marta Ríos | 2026-03-03 |

| Forma normal | Pregunta | Qué se hace |
|---|---|---|
| 1FN | ¿Hay un valor por celda? | Ya se cumple |
| 2FN | ¿Algo depende de media clave (estudiante, curso)? | correo sale a estudiante; nombre_curso y docente, a curso |
| 3FN | ¿Algo depende de un dato que no es clave? | el nombre del docente depende de su documento: sale a docente |

El resultado son las cuatro tablas del paso anterior.

**Resultado:** Quedan las mismas cuatro tablas.

## 4. Preparar MySQL

**Qué se hace:** levantar la base de datos.

**Cómo:** Se crea una carpeta `academia` con las subcarpetas `sql` y `nosql`. Las órdenes se ejecutan desde `academia`.

**Levantar MySQL con Docker**

```bash
docker run -d --name bd-curso -e MYSQL_ROOT_PASSWORD=curso mysql:8.4
```

**Si el contenedor ya existe**

```bash
docker start bd-curso
```

**Resultado:** MySQL queda funcionando.

## 5. Crear las tablas

**Qué se hace:** escribir el diseño físico.

**Cómo:** Se elige el tipo de cada columna y sus restricciones.

`academia/sql/01-tablas.sql`

````sql
DROP DATABASE IF EXISTS academia;
CREATE DATABASE academia CHARACTER SET utf8mb4;
USE academia;

CREATE TABLE docente (
  documento VARCHAR(20)  PRIMARY KEY,
  nombre    VARCHAR(100) NOT NULL
);

CREATE TABLE curso (
  codigo            VARCHAR(10)  PRIMARY KEY,
  nombre            VARCHAR(100) NOT NULL,
  cupo              INT          NOT NULL CHECK (cupo > 0),
  documento_docente VARCHAR(20)  NOT NULL,
  FOREIGN KEY (documento_docente) REFERENCES docente (documento)
);

CREATE TABLE estudiante (
  documento VARCHAR(20)  PRIMARY KEY,
  nombre    VARCHAR(100) NOT NULL,
  correo    VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE matricula (
  documento_estudiante VARCHAR(20) NOT NULL,
  codigo_curso         VARCHAR(10) NOT NULL,
  fecha                DATE        NOT NULL,
  nota                 DECIMAL(2,1) CHECK (nota BETWEEN 0 AND 5),
  PRIMARY KEY (documento_estudiante, codigo_curso),
  FOREIGN KEY (documento_estudiante) REFERENCES estudiante (documento),
  FOREIGN KEY (codigo_curso)         REFERENCES curso (codigo)
);

SHOW TABLES;
````

**Ejecutar**

```bash
docker exec -i bd-curso mysql -uroot -pcurso --default-character-set=utf8mb4 -t < sql/01-tablas.sql
```

```text
+--------------------+
| Tables_in_academia |
+--------------------+
| curso              |
| docente            |
| estudiante         |
| matricula          |
+--------------------+
```

**Resultado:** Cuatro tablas en la base `academia`.

## 6. Insertar datos

**Qué se hace:** guardar datos de prueba.

**Cómo:** El orden es: docente, curso, estudiante y matrícula.

`academia/sql/02-datos.sql`

````sql
USE academia;

INSERT INTO docente (documento, nombre) VALUES
  ('D1', 'Marta Ríos'),
  ('D2', 'Iván Soto');

INSERT INTO curso (codigo, nombre, cupo, documento_docente) VALUES
  ('BD',   'Bases de datos', 20, 'D1'),
  ('BACK', 'Backend',        15, 'D2');

INSERT INTO estudiante (documento, nombre, correo) VALUES
  ('1001', 'Ana Ruiz',  'ana@academia.example'),
  ('1002', 'Luis Mora', 'luis@academia.example'),
  ('1003', 'Eva Gil',   'eva@academia.example');

INSERT INTO matricula (documento_estudiante, codigo_curso, fecha, nota) VALUES
  ('1001', 'BD',   '2026-03-02', 4.5),
  ('1001', 'BACK', '2026-03-02', NULL),
  ('1002', 'BD',   '2026-03-03', 3.8),
  ('1003', 'BACK', '2026-03-04', NULL);

SELECT * FROM matricula;
````

**Ejecutar**

```bash
docker exec -i bd-curso mysql -uroot -pcurso --default-character-set=utf8mb4 -t < sql/02-datos.sql
```

```text
+----------------------+--------------+------------+------+
| documento_estudiante | codigo_curso | fecha      | nota |
+----------------------+--------------+------------+------+
| 1001                 | BACK         | 2026-03-02 | NULL |
| 1001                 | BD           | 2026-03-02 |  4.5 |
| 1002                 | BD           | 2026-03-03 |  3.8 |
| 1003                 | BACK         | 2026-03-04 | NULL |
+----------------------+--------------+------------+------+
```

**Resultado:** Cuatro matrículas guardadas.

## 7. Consultar

**Qué se hace:** responder las preguntas de la academia y registrar una nota.

**Cómo:** Se une con `JOIN`, se filtra y se actualiza.

`academia/sql/03-consultas.sql`

````sql
USE academia;

-- Quién está matriculado en Bases de datos
SELECT e.nombre, m.nota
FROM matricula m
JOIN estudiante e ON e.documento = m.documento_estudiante
WHERE m.codigo_curso = 'BD'
ORDER BY e.nombre;

-- Cursos de un estudiante, con su docente
SELECT c.nombre AS curso, d.nombre AS docente
FROM matricula m
JOIN curso c   ON c.codigo = m.codigo_curso
JOIN docente d ON d.documento = c.documento_docente
WHERE m.documento_estudiante = '1001'
ORDER BY c.nombre;

-- La mejor nota registrada
SELECT documento_estudiante, codigo_curso, nota
FROM matricula
WHERE nota IS NOT NULL
ORDER BY nota DESC
LIMIT 1;

-- Registrar una nota
UPDATE matricula SET nota = 4.0 WHERE documento_estudiante = '1003' AND codigo_curso = 'BACK';
SELECT * FROM matricula WHERE documento_estudiante = '1003';
````

**Ejecutar**

```bash
docker exec -i bd-curso mysql -uroot -pcurso --default-character-set=utf8mb4 -t < sql/03-consultas.sql
```

```text
+-----------+------+
| nombre    | nota |
+-----------+------+
| Ana Ruiz  |  4.5 |
| Luis Mora |  3.8 |
+-----------+------+
+----------------+-------------+
| curso          | docente     |
+----------------+-------------+
| Backend        | Iván Soto   |
| Bases de datos | Marta Ríos  |
+----------------+-------------+
+----------------------+--------------+------+
| documento_estudiante | codigo_curso | nota |
+----------------------+--------------+------+
| 1001                 | BD           |  4.5 |
+----------------------+--------------+------+
+----------------------+--------------+------------+------+
| documento_estudiante | codigo_curso | fecha      | nota |
+----------------------+--------------+------------+------+
| 1003                 | BACK         | 2026-03-04 |  4.0 |
+----------------------+--------------+------------+------+
```

**Resultado:** Matriculados, cursos con docente, mejor nota y nota registrada.

## 8. Probar las reglas

**Qué se hace:** intentar romper cada regla del enunciado.

**Cómo:** Una orden inválida por regla.

`academia/sql/04-reglas.sql`

````sql
USE academia;

-- Las cuatro órdenes deben fallar: una por cada regla
INSERT INTO estudiante VALUES ('1004', 'Otra persona', 'ana@academia.example');
INSERT INTO matricula VALUES ('1001', 'BD', '2026-03-09', NULL);
INSERT INTO curso VALUES ('X', 'Sin cupo', 0, 'D1');
INSERT INTO matricula VALUES ('1002', 'BACK', '2026-03-09', 7.0);
````

**Ejecutar**

```bash
docker exec -i bd-curso mysql -uroot -pcurso --default-character-set=utf8mb4 -t --force < sql/04-reglas.sql
```

```text
ERROR 1062 (23000) at line 4: Duplicate entry 'ana@academia.example' for key 'estudiante.correo'
ERROR 1062 (23000) at line 5: Duplicate entry '1001-BD' for key 'matricula.PRIMARY'
ERROR 3819 (HY000) at line 6: Check constraint 'curso_chk_1' is violated.
ERROR 3819 (HY000) at line 7: Check constraint 'matricula_chk_1' is violated.
```

**Resultado:** Las cuatro se rechazan; el número de error indica qué restricción actuó.

## 9. Índices y plan

**Qué se hace:** comparar el plan antes y después de indexar la fecha.

**Cómo:** `EXPLAIN` muestra cómo se ejecutará la consulta: mirar las columnas `type` y `key`.

`academia/sql/05-indices.sql`

````sql
USE academia;

-- El plan antes y después de crear el índice
EXPLAIN SELECT * FROM matricula WHERE fecha = '2026-03-02';

CREATE INDEX idx_matricula_fecha ON matricula (fecha);

EXPLAIN SELECT * FROM matricula WHERE fecha = '2026-03-02';
````

**Ejecutar**

```bash
docker exec -i bd-curso mysql -uroot -pcurso --default-character-set=utf8mb4 -t < sql/05-indices.sql
```

```text
+----+-------------+-----------+------------+------+---------------+------+---------+------+------+----------+-------------+
| id | select_type | table     | partitions | type | possible_keys | key  | key_len | ref  | rows | filtered | Extra       |
+----+-------------+-----------+------------+------+---------------+------+---------+------+------+----------+-------------+
|  1 | SIMPLE      | matricula | NULL       | ALL  | NULL          | NULL | NULL    | NULL |    4 |    25.00 | Using where |
+----+-------------+-----------+------------+------+---------------+------+---------+------+------+----------+-------------+
+----+-------------+-----------+------------+------+---------------------+---------------------+---------+-------+------+----------+-------+
| id | select_type | table     | partitions | type | possible_keys       | key                 | key_len | ref   | rows | filtered | Extra |
+----+-------------+-----------+------------+------+---------------------+---------------------+---------+-------+------+----------+-------+
|  1 | SIMPLE      | matricula | NULL       | ref  | idx_matricula_fecha | idx_matricula_fecha | 3       | const |    2 |   100.00 | NULL  |
+----+-------------+-----------+------------+------+---------------------+---------------------+---------+-------+------+----------+-------+
```

**Resultado:** El plan pasa a usar `idx_matricula_fecha`.

## 10. MongoDB

**Qué se hace:** guardar los mismos estudiantes como documentos.

**Cómo:** Los cursos van dentro de cada estudiante.

`academia/nosql/01-estudiantes.js`

````js
// El mismo dato como documentos: cada estudiante con sus cursos dentro
db.estudiantes.drop();

db.estudiantes.insertMany([
  { _id: "1001", nombre: "Ana Ruiz",
    cursos: [ { codigo: "BD", nota: 4.5 }, { codigo: "BACK" } ] },
  { _id: "1002", nombre: "Luis Mora",
    cursos: [ { codigo: "BD", nota: 3.8 } ] },
  { _id: "1003", nombre: "Eva Gil",
    cursos: [ { codigo: "BACK" } ] }
]);

printjson(db.estudiantes.countDocuments());
````

`academia/nosql/02-consultas.js`

````js
// Quién está en Bases de datos
printjson(db.estudiantes.find({ "cursos.codigo": "BD" }, { _id: 0, nombre: 1 }).sort({ nombre: 1 }).toArray());

// Añadir un curso a una estudiante
printjson(db.estudiantes.updateOne({ _id: "1003" }, { $push: { cursos: { codigo: "BD" } } }).modifiedCount);

printjson(db.estudiantes.findOne({ _id: "1003" }));
````

**Levantar MongoDB**

```bash
docker run -d --name mongo-curso mongo:7
```

**Cargar los documentos**

```bash
docker cp nosql/01-estudiantes.js mongo-curso:/tmp/e.js
docker exec mongo-curso mongosh --quiet practica /tmp/e.js
```

```text
3
```

**Consultar y cambiar**

```bash
docker cp nosql/02-consultas.js mongo-curso:/tmp/e.js
docker exec mongo-curso mongosh --quiet practica /tmp/e.js
```

```text
[
  {
    nombre: 'Ana Ruiz'
  },
  {
    nombre: 'Luis Mora'
  }
]
1
{
  _id: '1003',
  nombre: 'Eva Gil',
  cursos: [
    {
      codigo: 'BACK'
    },
    {
      codigo: 'BD'
    }
  ]
}
```

**Resultado:** Se consulta sin unir colecciones.

## 11. Diseñar la API

**Qué se hace:** definir las operaciones que ofrecería el backend.

**Cómo:** Cada operación es un método, una ruta y un código de respuesta.

| Operación | Petición | Si sale bien | Si falla |
|---|---|---|---|
| Listar cursos | GET /cursos | 200 | |
| Ver un estudiante | GET /estudiantes/1001 | 200 | 404 no existe |
| Registrar un estudiante | POST /estudiantes | 201 | 400 datos mal formados, 409 correo repetido |
| Matricular | POST /matriculas | 201 | 409 ya matriculado o curso sin cupo |
| Anular matrícula | DELETE /matriculas/1001/BD | 204 | 404 no existe |

| Regla | Quién la comprueba |
|---|---|
| Correo único, matrícula única, cupo mayor que cero, nota de 0 a 5 | la base de datos |
| No superar el cupo del curso | el backend, en la capa de negocio |

El cupo no se puede comprobar con las restricciones vistas: antes de insertar la matrícula,
el backend consulta cuántos inscritos tiene el curso.

**Resultado:** La API queda descrita. No toda regla la puede garantizar la base.

## Si algo falla

- `Can't connect to local MySQL server`: MySQL todavía está arrancando; esperar unos segundos.
- `The container name "/bd-curso" is already in use`: usar `docker start bd-curso`.
- `Table already exists`: volver a ejecutar primero el archivo que crea las tablas.
- En Windows, ejecutar las órdenes con `<` en Git Bash o en el símbolo del sistema, no en PowerShell.

## Verificación final

- [ ] Las cuatro tablas existen y tienen clave primaria.
- [ ] Las consultas devuelven lo que muestra cada paso.
- [ ] Las cuatro órdenes inválidas fallan.
- [ ] El plan usa el índice `idx_matricula_fecha`.
- [ ] MongoDB devuelve los estudiantes de `BD`.
- [ ] Cada operación de la API tiene su código de respuesta.
