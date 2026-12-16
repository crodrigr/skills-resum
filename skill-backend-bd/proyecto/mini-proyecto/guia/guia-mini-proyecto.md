# Mini proyecto: Tienda (1 hora)

La base de datos de una tienda en MySQL: productos, categorías y ventas.

## Reglas

- El precio es mayor que cero.
- No se repiten los códigos.
- Las existencias nunca son negativas.
- No se vende un producto que no existe.

## 0. Enunciado

**Qué se hace:** leer el problema.

**Cómo:** Se subrayan entidades, atributos y cantidades.

**Resultado:** Tres cosas que guardar: categorías, productos y ventas.

## 1. Preparar MySQL

**Qué se hace:** levantar la base de datos.

**Cómo:** Se crea una carpeta `tienda`, se abre en el editor y se arranca el contenedor. Todas las órdenes se ejecutan desde esa carpeta.

**Levantar MySQL con Docker**

```bash
docker run -d --name bd-curso -e MYSQL_ROOT_PASSWORD=curso mysql:8.4
```

**Si el contenedor ya existe**

```bash
docker start bd-curso
```

**Resultado:** MySQL queda funcionando.

## 2. El modelo

**Qué se hace:** decidir qué se guarda antes de escribir SQL.

**Cómo:** Los sustantivos dan las entidades y los verbos, las relaciones.

```mermaid
erDiagram
  CATEGORIA ||--o{ PRODUCTO : agrupa
  PRODUCTO  ||--o{ VENTA    : aparece_en
```

La tienda vende productos. Cada **producto** tiene código, nombre, precio y existencias,
y pertenece a una **categoría**. De cada **venta** se guarda la fecha, el producto y la cantidad.

| Entidad | Atributos | Clave |
|---|---|---|
| categoria | codigo, nombre | codigo |
| producto | codigo, nombre, precio, stock | codigo |
| venta | numero, fecha, cantidad | numero |

Relaciones:

- Una categoría agrupa muchos productos (1:N).
- Un producto aparece en muchas ventas (1:N).

Tablas resultantes (la clave foránea va en el lado «muchos»):

- categoria(codigo PK, nombre)
- producto(codigo PK, nombre, precio, stock, codigo_categoria FK)
- venta(numero PK, fecha, cantidad, codigo_producto FK)

**Resultado:** Tres entidades y dos relaciones 1:N.

## 3. Crear las tablas

**Qué se hace:** pasar el modelo a SQL con sus restricciones.

**Cómo:** Primero las tablas referenciadas; la clave foránea va en el lado «muchos».

`tienda/01-tablas.sql`

````sql
DROP DATABASE IF EXISTS tienda;
CREATE DATABASE tienda CHARACTER SET utf8mb4;
USE tienda;

CREATE TABLE categoria (
  codigo VARCHAR(10) PRIMARY KEY,
  nombre VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE producto (
  codigo           VARCHAR(10)   PRIMARY KEY,
  nombre           VARCHAR(100)  NOT NULL,
  precio           DECIMAL(10,2) NOT NULL CHECK (precio > 0),
  stock            INT           NOT NULL CHECK (stock >= 0),
  codigo_categoria VARCHAR(10)   NOT NULL,
  FOREIGN KEY (codigo_categoria) REFERENCES categoria (codigo)
);

CREATE TABLE venta (
  numero          INT AUTO_INCREMENT PRIMARY KEY,
  fecha           DATE        NOT NULL,
  cantidad        INT         NOT NULL CHECK (cantidad > 0),
  codigo_producto VARCHAR(10) NOT NULL,
  FOREIGN KEY (codigo_producto) REFERENCES producto (codigo)
);

SHOW TABLES;
````

**Ejecutar**

```bash
docker exec -i bd-curso mysql -uroot -pcurso --default-character-set=utf8mb4 -t < 01-tablas.sql
```

```text
+------------------+
| Tables_in_tienda |
+------------------+
| categoria        |
| producto         |
| venta            |
+------------------+
```

**Resultado:** Tres tablas enlazadas.

## 4. Insertar datos

**Qué se hace:** guardar categorías y productos.

**Cómo:** Primero las categorías, porque los productos las citan.

`tienda/02-datos.sql`

````sql
USE tienda;

INSERT INTO categoria (codigo, nombre) VALUES
  ('PAP', 'Papelería'),
  ('TEC', 'Tecnología');

INSERT INTO producto (codigo, nombre, precio, stock, codigo_categoria) VALUES
  ('P100', 'Regla',   2.50, 10, 'PAP'),
  ('P200', 'Cuaderno', 4.00, 20, 'PAP'),
  ('P300', 'Memoria USB', 12.00, 3, 'TEC');

SELECT * FROM producto;
````

**Ejecutar**

```bash
docker exec -i bd-curso mysql -uroot -pcurso --default-character-set=utf8mb4 -t < 02-datos.sql
```

```text
+--------+-------------+--------+-------+------------------+
| codigo | nombre      | precio | stock | codigo_categoria |
+--------+-------------+--------+-------+------------------+
| P100   | Regla       |   2.50 |    10 | PAP              |
| P200   | Cuaderno    |   4.00 |    20 | PAP              |
| P300   | Memoria USB |  12.00 |     3 | TEC              |
+--------+-------------+--------+-------+------------------+
```

**Resultado:** Dos categorías y tres productos.

## 5. Consultar

**Qué se hace:** responder tres preguntas sobre la tienda.

**Cómo:** Se filtra, se une y se ordena.

`tienda/03-consultas.sql`

````sql
USE tienda;

-- Productos de menos de 5, del más barato al más caro
SELECT nombre, precio FROM producto WHERE precio < 5 ORDER BY precio;

-- Cada producto con el nombre de su categoría
SELECT p.nombre AS producto, c.nombre AS categoria
FROM producto p
JOIN categoria c ON c.codigo = p.codigo_categoria
ORDER BY c.nombre, p.nombre;

-- El producto más caro
SELECT nombre, precio FROM producto ORDER BY precio DESC LIMIT 1;
````

**Ejecutar**

```bash
docker exec -i bd-curso mysql -uroot -pcurso --default-character-set=utf8mb4 -t < 03-consultas.sql
```

```text
+----------+--------+
| nombre   | precio |
+----------+--------+
| Regla    |   2.50 |
| Cuaderno |   4.00 |
+----------+--------+
+-------------+-------------+
| producto    | categoria   |
+-------------+-------------+
| Cuaderno    | Papelería   |
| Regla       | Papelería   |
| Memoria USB | Tecnología  |
+-------------+-------------+
+-------------+--------+
| nombre      | precio |
+-------------+--------+
| Memoria USB |  12.00 |
+-------------+--------+
```

**Resultado:** Productos baratos, productos con su categoría y el más caro.

## 6. Vender

**Qué se hace:** descontar existencias y registrar la venta.

**Cómo:** `UPDATE` descuenta solo si alcanza; `INSERT` guarda la venta. Este archivo se ejecuta una sola vez.

`tienda/04-venta.sql`

````sql
USE tienda;

-- Vender 5 reglas: solo descuenta si hay existencias
UPDATE producto SET stock = stock - 5 WHERE codigo = 'P100' AND stock >= 5;

INSERT INTO venta (fecha, cantidad, codigo_producto) VALUES ('2026-03-10', 5, 'P100');

SELECT v.numero, p.nombre, v.cantidad, v.cantidad * p.precio AS total, p.stock
FROM venta v
JOIN producto p ON p.codigo = v.codigo_producto;
````

**Ejecutar**

```bash
docker exec -i bd-curso mysql -uroot -pcurso --default-character-set=utf8mb4 -t < 04-venta.sql
```

```text
+--------+--------+----------+-------+-------+
| numero | nombre | cantidad | total | stock |
+--------+--------+----------+-------+-------+
|      1 | Regla  |        5 | 12.50 |     5 |
+--------+--------+----------+-------+-------+
```

**Resultado:** Quedan 5 reglas y hay una venta.

## 7. Probar las reglas

**Qué se hace:** intentar guardar datos inválidos.

**Cómo:** `--force` hace que siga después de cada error.

`tienda/05-reglas.sql`

````sql
USE tienda;

-- Las tres órdenes deben fallar: la base protege las reglas
INSERT INTO producto VALUES ('P100', 'Otra regla', 3.00, 1, 'PAP');
INSERT INTO producto VALUES ('P400', 'Borrador', -1.00, 1, 'PAP');
INSERT INTO venta (fecha, cantidad, codigo_producto) VALUES ('2026-03-10', 1, 'P999');
````

**Ejecutar**

```bash
docker exec -i bd-curso mysql -uroot -pcurso --default-character-set=utf8mb4 -t --force < 05-reglas.sql
```

```text
ERROR 1062 (23000) at line 4: Duplicate entry 'P100' for key 'producto.PRIMARY'
ERROR 3819 (HY000) at line 5: Check constraint 'producto_chk_1' is violated.
ERROR 1452 (23000) at line 6: Cannot add or update a child row: a foreign key constraint fails (`tienda`.`venta`, CONSTRAINT `venta_ibfk_1` FOREIGN KEY (`codigo_producto`) REFERENCES `producto` (`codigo`))
```

**Resultado:** Las tres órdenes se rechazan.

## Si algo falla

- `Can't connect to local MySQL server`: MySQL todavía está arrancando; esperar unos segundos.
- `The container name "/bd-curso" is already in use`: usar `docker start bd-curso`.
- `Table already exists`: volver a ejecutar primero el archivo que crea las tablas.
- En Windows, ejecutar las órdenes con `<` en Git Bash o en el símbolo del sistema, no en PowerShell.

## Verificación final

- [ ] Las tres tablas existen.
- [ ] Las consultas devuelven lo que muestra cada paso.
- [ ] Vender 5 reglas deja 5 en existencias.
- [ ] Las tres órdenes inválidas fallan.
