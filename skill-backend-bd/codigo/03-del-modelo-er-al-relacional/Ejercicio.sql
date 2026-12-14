DROP DATABASE IF EXISTS practica;
CREATE DATABASE practica;
USE practica;

CREATE TABLE usuario (codigo VARCHAR(5) PRIMARY KEY);
CREATE TABLE taller  (codigo VARCHAR(5) PRIMARY KEY);
INSERT INTO usuario VALUES ('U1'), ('U2');
INSERT INTO taller VALUES ('T1'), ('T2');

-- TODO 1: crear inscripcion (usuario, taller) con sus claves
-- TODO 2: insertar las tres inscripciones
-- TODO 3: contar inscritos por taller (columnas taller, inscritos)
