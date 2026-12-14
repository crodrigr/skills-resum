DROP DATABASE IF EXISTS practica;
CREATE DATABASE practica;
USE practica;

CREATE TABLE inventario (medicamento VARCHAR(30), cajas INT, sede VARCHAR(20));
INSERT INTO inventario VALUES ('Ibuprofeno', 40, 'Norte');

SELECT cajas AS dato FROM inventario;

SELECT CONCAT('Quedan ', cajas, ' cajas de ', medicamento, ' en la sede ', sede) AS informacion
FROM inventario;
