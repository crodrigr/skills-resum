DROP DATABASE IF EXISTS practica;
CREATE DATABASE practica;
USE practica;

CREATE TABLE usuario (codigo VARCHAR(5) PRIMARY KEY);
CREATE TABLE carne (                         -- 1:1
  numero INT PRIMARY KEY,
  usuario VARCHAR(5) NOT NULL UNIQUE,
  FOREIGN KEY (usuario) REFERENCES usuario (codigo)
);
INSERT INTO usuario VALUES ('U1');
INSERT INTO carne VALUES (1, 'U1');
INSERT INTO carne VALUES (2, 'U1');          -- segundo carné
SELECT * FROM carne;
