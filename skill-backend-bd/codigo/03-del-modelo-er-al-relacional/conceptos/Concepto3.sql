DROP DATABASE IF EXISTS practica;
CREATE DATABASE practica;
USE practica;

CREATE TABLE sede (codigo INT PRIMARY KEY);
CREATE TABLE equipo (
  serie VARCHAR(10) PRIMARY KEY,
  sede  INT NULL,                 -- opcional
  FOREIGN KEY (sede) REFERENCES sede (codigo)
);
CREATE TABLE sala (
  numero INT PRIMARY KEY,
  sede   INT NOT NULL,            -- obligatoria
  FOREIGN KEY (sede) REFERENCES sede (codigo)
);
INSERT INTO equipo VALUES ('E1', NULL);
INSERT INTO sala VALUES (101, NULL);
SELECT * FROM equipo;
