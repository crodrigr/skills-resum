DROP DATABASE IF EXISTS practica;
CREATE DATABASE practica;
USE practica;

CREATE TABLE consultorio (numero INT, sede VARCHAR(3), ciudad VARCHAR(20));
INSERT INTO consultorio VALUES (101,'S1','Cali'), (102,'S1','Cali'), (201,'S2','Pasto');

CREATE TABLE sede AS SELECT DISTINCT sede AS codigo, ciudad FROM consultorio;
CREATE TABLE sala AS SELECT numero, sede FROM consultorio;

SELECT * FROM sede ORDER BY codigo;
SELECT * FROM sala ORDER BY numero;
