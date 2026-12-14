DROP DATABASE IF EXISTS practica;
CREATE DATABASE practica;
USE practica;

CREATE TABLE usuario (
  codigo VARCHAR(5)  PRIMARY KEY,
  nombre VARCHAR(40) NOT NULL
);

CREATE TABLE libro (
  isbn   VARCHAR(10) PRIMARY KEY,
  titulo VARCHAR(60) NOT NULL,
  anio   INT
);

CREATE TABLE prestamo (
  numero   INT AUTO_INCREMENT PRIMARY KEY,
  fecha    DATE    NOT NULL,
  devuelto BOOLEAN NOT NULL DEFAULT FALSE,
  usuario  VARCHAR(5)  NOT NULL,
  isbn     VARCHAR(10) NOT NULL,
  FOREIGN KEY (usuario) REFERENCES usuario (codigo),
  FOREIGN KEY (isbn)    REFERENCES libro (isbn)
);

INSERT INTO usuario VALUES
  ('U1','Sara Díaz'), ('U2','Juan Peña'), ('U3','Eva Gil');
INSERT INTO libro VALUES
  ('978-1','Álgebra lineal',2019),
  ('978-2','Anatomía',2021),
  ('978-3','Estadística',2015);

INSERT INTO prestamo (fecha, devuelto, usuario, isbn) VALUES
  ('2026-03-02', TRUE,  'U1', '978-1'),
  ('2026-03-10', FALSE, 'U1', '978-2'),
  ('2026-03-12', FALSE, 'U2', '978-1');

SELECT u.nombre, l.titulo, p.fecha
FROM prestamo p
JOIN usuario u ON u.codigo = p.usuario
JOIN libro   l ON l.isbn   = p.isbn
WHERE p.devuelto = FALSE
ORDER BY p.fecha;

CREATE INDEX idx_fecha ON prestamo (fecha);
