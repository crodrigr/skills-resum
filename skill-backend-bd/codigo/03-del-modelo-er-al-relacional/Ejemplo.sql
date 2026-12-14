DROP DATABASE IF EXISTS practica;
CREATE DATABASE practica;
USE practica;

CREATE TABLE paciente (documento VARCHAR(20) PRIMARY KEY, nombre VARCHAR(40));
CREATE TABLE medico   (registro  VARCHAR(10) PRIMARY KEY, nombre VARCHAR(40));
CREATE TABLE cita (
  numero   INT PRIMARY KEY,
  paciente VARCHAR(20) NOT NULL,
  medico   VARCHAR(10) NOT NULL,
  FOREIGN KEY (paciente) REFERENCES paciente (documento),
  FOREIGN KEY (medico)   REFERENCES medico (registro)
);

CREATE TABLE examen (codigo VARCHAR(5) PRIMARY KEY, nombre VARCHAR(40));
CREATE TABLE cita_examen (              -- N:M
  cita   INT,
  examen VARCHAR(5),
  PRIMARY KEY (cita, examen),
  FOREIGN KEY (cita)   REFERENCES cita (numero),
  FOREIGN KEY (examen) REFERENCES examen (codigo)
);

INSERT INTO paciente VALUES ('1001', 'Ana Ruiz');
INSERT INTO medico VALUES ('R1', 'Dra. Pardo');
INSERT INTO cita VALUES (1, '1001', 'R1'), (2, '1001', 'R1');
INSERT INTO examen VALUES ('HEM', 'Hemograma'), ('GLU', 'Glucosa');
INSERT INTO cita_examen VALUES (1, 'HEM'), (1, 'GLU'), (2, 'HEM');

SELECT ce.cita, e.nombre
FROM cita_examen ce
JOIN examen e ON e.codigo = ce.examen
ORDER BY ce.cita, e.nombre;
