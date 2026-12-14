DROP DATABASE IF EXISTS practica;
CREATE DATABASE practica;
USE practica;

CREATE TABLE palabra (termino VARCHAR(20), papel VARCHAR(20));
INSERT INTO palabra VALUES
  ('paciente',  'entidad'),
  ('documento', 'atributo'),
  ('reserva',   'relación'),
  ('cita',      'entidad'),
  ('fecha',     'atributo');

SELECT papel, GROUP_CONCAT(termino ORDER BY termino SEPARATOR ', ') AS palabras
FROM palabra GROUP BY papel ORDER BY papel;
