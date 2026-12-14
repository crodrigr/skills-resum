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

-- Actualización incompleta: se corrige una sola fila
UPDATE plana SET examen = 'Hemograma completo' WHERE orden = 2;
SELECT DISTINCT codigo, examen FROM plana WHERE codigo = 'HEM' ORDER BY examen;

-- Borrado: al quitar la orden 2 se pierde el paciente
DELETE FROM plana WHERE orden = 2;
SELECT DISTINCT paciente FROM plana;
