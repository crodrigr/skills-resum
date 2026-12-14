DROP DATABASE IF EXISTS practica;
CREATE DATABASE practica;
USE practica;

CREATE TABLE plana (
  orden INT, fecha DATE, documento VARCHAR(5), paciente VARCHAR(20),
  codigo VARCHAR(3), examen VARCHAR(20)
);
INSERT INTO plana VALUES
  (1, '2026-03-05', '1001', 'Ana Ruiz',  'HEM', 'Hemograma'),
  (1, '2026-03-05', '1001', 'Ana Ruiz',  'GLU', 'Glucosa'),
  (2, '2026-03-09', '1002', 'Luis Mora', 'HEM', 'Hemograma');

CREATE TABLE orden  AS SELECT DISTINCT orden AS numero, fecha, documento, paciente FROM plana;
CREATE TABLE examen AS SELECT DISTINCT codigo, examen AS nombre FROM plana;
CREATE TABLE detalle AS SELECT orden, codigo FROM plana;

SELECT * FROM orden ORDER BY numero;
SELECT * FROM examen ORDER BY codigo;
