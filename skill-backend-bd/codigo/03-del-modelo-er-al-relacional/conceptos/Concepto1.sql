DROP DATABASE IF EXISTS practica;
CREATE DATABASE practica;
USE practica;

-- Conceptual: un PACIENTE reserva muchas CITAS
-- Lógico:     cita(numero PK, paciente FK)
-- Físico (MySQL):
CREATE TABLE paciente (documento VARCHAR(20) PRIMARY KEY);
CREATE TABLE cita (
  numero   INT PRIMARY KEY,
  paciente VARCHAR(20) NOT NULL,
  FOREIGN KEY (paciente) REFERENCES paciente (documento)
);
DESCRIBE cita;
