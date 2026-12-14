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

-- ¿codigo -> examen? Ningún código debe tener dos nombres
SELECT COUNT(*) AS codigos_con_dos_nombres
FROM (SELECT codigo FROM plana GROUP BY codigo
      HAVING COUNT(DISTINCT examen) > 1) t;

-- ¿orden -> codigo? La orden 1 tiene varios exámenes
SELECT orden, COUNT(DISTINCT codigo) AS examenes
FROM plana GROUP BY orden ORDER BY orden;
