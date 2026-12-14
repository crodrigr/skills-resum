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

-- orden -> documento -> paciente
CREATE TABLE paciente AS SELECT DISTINCT documento, paciente AS nombre FROM plana;
CREATE TABLE orden    AS SELECT DISTINCT orden AS numero, fecha, documento FROM plana;

SELECT * FROM paciente ORDER BY documento;
SELECT * FROM orden ORDER BY numero;
