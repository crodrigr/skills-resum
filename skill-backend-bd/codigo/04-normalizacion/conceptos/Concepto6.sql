DROP DATABASE IF EXISTS practica;
CREATE DATABASE practica;
USE practica;

CREATE TABLE junta (medico VARCHAR(3), idioma VARCHAR(10), sede VARCHAR(10));
INSERT INTO junta VALUES ('R1','español','Norte'), ('R1','español','Sur'),
                         ('R1','inglés','Norte'),  ('R1','inglés','Sur');

CREATE TABLE medico_idioma AS SELECT DISTINCT medico, idioma FROM junta;
CREATE TABLE medico_sede   AS SELECT DISTINCT medico, sede FROM junta;

SELECT (SELECT COUNT(*) FROM junta)         AS junta,
       (SELECT COUNT(*) FROM medico_idioma) AS idiomas,
       (SELECT COUNT(*) FROM medico_sede)   AS sedes;
