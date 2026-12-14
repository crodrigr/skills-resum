DROP DATABASE IF EXISTS practica;
CREATE DATABASE practica;
USE practica;

CREATE TABLE antes (orden INT, examenes VARCHAR(40));
INSERT INTO antes VALUES (1, 'HEM, GLU');
SELECT * FROM antes;

CREATE TABLE despues (orden INT, examen VARCHAR(3), PRIMARY KEY (orden, examen));
INSERT INTO despues VALUES (1, 'HEM'), (1, 'GLU');
SELECT * FROM despues ORDER BY examen;
