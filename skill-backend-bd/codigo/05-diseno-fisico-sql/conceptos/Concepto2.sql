DROP DATABASE IF EXISTS practica;
CREATE DATABASE practica;
USE practica;

CREATE TABLE usuario (
  codigo VARCHAR(5)  PRIMARY KEY,
  correo VARCHAR(40) UNIQUE,
  edad   INT CHECK (edad >= 15)
);
INSERT INTO usuario VALUES ('U1', 'sara@biblio.example', 20);
INSERT INTO usuario VALUES ('U2', 'sara@biblio.example', 22);
INSERT INTO usuario VALUES ('U3', 'leo@biblio.example', 8);
SELECT * FROM usuario;
