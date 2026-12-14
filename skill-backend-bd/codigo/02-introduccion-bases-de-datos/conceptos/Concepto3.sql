DROP DATABASE IF EXISTS practica;
CREATE DATABASE practica;
USE practica;

CREATE TABLE paciente (
  documento VARCHAR(20) PRIMARY KEY,
  nombre    VARCHAR(60) NOT NULL
);
INSERT INTO paciente VALUES ('1001', 'Ana Ruiz'), ('1002', 'Luis Mora');

CREATE TABLE cita (
  numero   INT PRIMARY KEY,
  paciente VARCHAR(20) NOT NULL,
  FOREIGN KEY (paciente) REFERENCES paciente (documento)
);

INSERT INTO cita VALUES (1, '1001');
INSERT INTO cita VALUES (1, '1002');   -- número repetido
INSERT INTO cita VALUES (2, '9999');   -- paciente que no existe
SELECT * FROM cita;
