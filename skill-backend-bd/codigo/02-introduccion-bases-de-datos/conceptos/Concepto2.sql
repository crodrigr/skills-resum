DROP DATABASE IF EXISTS practica;
CREATE DATABASE practica;
USE practica;

CREATE TABLE libro (
  isbn   VARCHAR(20),
  titulo VARCHAR(60),
  anio   INT
);
INSERT INTO libro VALUES ('978-1', 'Álgebra lineal', 2019),
                         ('978-2', 'Anatomía', 2021);

SELECT * FROM libro;
SELECT COUNT(*) AS filas FROM libro;
