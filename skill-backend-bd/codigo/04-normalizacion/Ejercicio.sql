DROP DATABASE IF EXISTS practica;
CREATE DATABASE practica;
USE practica;

CREATE TABLE consultorio (numero INT, sede VARCHAR(3), ciudad VARCHAR(20));
INSERT INTO consultorio VALUES (101,'S1','Cali'), (102,'S1','Cali'), (201,'S2','Pasto');

-- TODO: crear sede (codigo, ciudad) y sala (numero, sede)
-- y mostrar ambas, ordenadas por su primera columna
