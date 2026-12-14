DROP DATABASE IF EXISTS practica;
CREATE DATABASE practica;
USE practica;

CREATE TABLE examen (
  codigo VARCHAR(10)   PRIMARY KEY,
  nombre VARCHAR(100)  NOT NULL,
  precio DECIMAL(10,2) NOT NULL,
  alta   DATE          NOT NULL
);
DESCRIBE examen;
