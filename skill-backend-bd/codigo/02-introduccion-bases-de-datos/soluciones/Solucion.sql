DROP DATABASE IF EXISTS practica;
CREATE DATABASE practica;
USE practica;

CREATE TABLE usuario (codigo VARCHAR(10) PRIMARY KEY, nombre VARCHAR(40));
INSERT INTO usuario VALUES ('U1', 'Sara Díaz'), ('U2', 'Juan Peña');

CREATE TABLE prestamo (
  numero  INT PRIMARY KEY,
  libro   VARCHAR(40) NOT NULL,
  usuario VARCHAR(10) NOT NULL,
  FOREIGN KEY (usuario) REFERENCES usuario (codigo)
);
INSERT INTO prestamo VALUES (1, 'Anatomía', 'U2');

SELECT p.numero, p.libro, u.nombre
FROM prestamo p
JOIN usuario u ON u.codigo = p.usuario;
