DROP DATABASE IF EXISTS practica;
CREATE DATABASE practica;
USE practica;

CREATE TABLE usuario (codigo VARCHAR(5) PRIMARY KEY);
CREATE TABLE taller  (codigo VARCHAR(5) PRIMARY KEY);
INSERT INTO usuario VALUES ('U1'), ('U2');
INSERT INTO taller VALUES ('T1'), ('T2');

CREATE TABLE inscripcion (
  usuario VARCHAR(5),
  taller  VARCHAR(5),
  PRIMARY KEY (usuario, taller),
  FOREIGN KEY (usuario) REFERENCES usuario (codigo),
  FOREIGN KEY (taller)  REFERENCES taller (codigo)
);
INSERT INTO inscripcion VALUES ('U1', 'T1'), ('U1', 'T2'), ('U2', 'T1');

SELECT taller, COUNT(*) AS inscritos
FROM inscripcion
GROUP BY taller
ORDER BY taller;
