DROP DATABASE IF EXISTS practica;
CREATE DATABASE practica;
USE practica;

CREATE TABLE libro_autor (libro VARCHAR(30), autor VARCHAR(30));
INSERT INTO libro_autor VALUES
  ('Anatomía', 'Gómez'), ('Anatomía', 'Sanz'), ('Álgebra', 'Gómez');

SELECT libro, COUNT(*) AS autores FROM libro_autor GROUP BY libro ORDER BY libro;
SELECT autor, COUNT(*) AS libros  FROM libro_autor GROUP BY autor ORDER BY autor;
