DROP DATABASE IF EXISTS practica;
CREATE DATABASE practica;
USE practica;

CREATE TABLE usuario (               -- entidad
  codigo     VARCHAR(10) PRIMARY KEY,  -- atributo clave
  nombres    VARCHAR(40),              -- parte de un atributo compuesto
  apellidos  VARCHAR(40),
  nacimiento DATE
);
INSERT INTO usuario VALUES ('U1', 'Sara', 'Díaz', '2004-05-10');

SELECT codigo, CONCAT(nombres, ' ', apellidos) AS nombre,
       TIMESTAMPDIFF(YEAR, nacimiento, '2026-12-01') AS edad   -- derivado
FROM usuario;
