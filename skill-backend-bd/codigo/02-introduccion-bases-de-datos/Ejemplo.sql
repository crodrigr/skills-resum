DROP DATABASE IF EXISTS practica;
CREATE DATABASE practica;
USE practica;

CREATE TABLE paciente (
  documento VARCHAR(20) PRIMARY KEY,
  nombre    VARCHAR(60) NOT NULL
);
INSERT INTO paciente VALUES ('1001', 'Ana Ruiz'), ('1002', 'Luis Mora');

CREATE TABLE medico (
  registro VARCHAR(10) PRIMARY KEY,
  nombre   VARCHAR(60) NOT NULL
);
INSERT INTO medico VALUES ('R1', 'Dra. Pardo'), ('R2', 'Dr. Lora');

CREATE TABLE cita (
  numero   INT PRIMARY KEY,
  fecha    DATE NOT NULL,
  paciente VARCHAR(20) NOT NULL,
  medico   VARCHAR(10) NOT NULL,
  FOREIGN KEY (paciente) REFERENCES paciente (documento),
  FOREIGN KEY (medico)   REFERENCES medico (registro)
);
INSERT INTO cita VALUES (1, '2026-03-05', '1001', 'R1'),
                        (2, '2026-03-09', '1001', 'R2'),
                        (3, '2026-03-09', '1002', 'R1');

SELECT c.numero, c.fecha, p.nombre AS paciente, m.nombre AS medico
FROM cita c
JOIN paciente p ON p.documento = c.paciente
JOIN medico m   ON m.registro  = c.medico
ORDER BY c.numero;
