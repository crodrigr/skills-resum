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

CREATE TABLE paciente AS SELECT DISTINCT documento, paciente AS nombre FROM plana;
CREATE TABLE orden    AS SELECT DISTINCT orden AS numero, fecha, documento FROM plana;
CREATE TABLE examen   AS SELECT DISTINCT codigo, examen AS nombre FROM plana;
CREATE TABLE detalle  AS SELECT orden, codigo FROM plana;

-- Al unirlas vuelven las filas originales
SELECT o.numero, p.nombre AS paciente, e.nombre AS examen
FROM detalle d
JOIN orden o    ON o.numero = d.orden
JOIN paciente p ON p.documento = o.documento
JOIN examen e   ON e.codigo = d.codigo
ORDER BY o.numero, e.nombre;
