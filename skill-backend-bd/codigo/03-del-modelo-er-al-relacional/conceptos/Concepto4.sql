DROP DATABASE IF EXISTS practica;
CREATE DATABASE practica;
USE practica;

CREATE TABLE paciente (
  documento VARCHAR(20) PRIMARY KEY,
  nombres VARCHAR(40), apellidos VARCHAR(40)      -- compuesto
);
CREATE TABLE telefono (                           -- multivalorado
  documento VARCHAR(20), numero VARCHAR(15),
  PRIMARY KEY (documento, numero),
  FOREIGN KEY (documento) REFERENCES paciente (documento)
);
INSERT INTO paciente VALUES ('1001', 'Ana', 'Ruiz');
INSERT INTO telefono VALUES ('1001', '300 111'), ('1001', '300 999');

SELECT p.nombres, t.numero FROM paciente p
JOIN telefono t USING (documento) ORDER BY t.numero;
