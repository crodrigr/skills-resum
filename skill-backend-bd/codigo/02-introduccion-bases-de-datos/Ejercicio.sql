DROP DATABASE IF EXISTS practica;
CREATE DATABASE practica;
USE practica;

CREATE TABLE usuario (codigo VARCHAR(10) PRIMARY KEY, nombre VARCHAR(40));
INSERT INTO usuario VALUES ('U1', 'Sara Díaz'), ('U2', 'Juan Peña');

-- TODO 1: crear prestamo (numero, libro, usuario) con sus claves
-- TODO 2: insertar el préstamo 1 de 'Anatomía' para U2
-- TODO 3: mostrar numero, libro y nombre del usuario
