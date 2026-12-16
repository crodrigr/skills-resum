// Editado a mano: tablas de «Tipos de datos» (unidad 5, rama «DDL y tipos»).
window.TIPOS_SQL = [
  ["🔢 Números", ["Tipo", "Para qué", "Tamaño o rango", "Ejemplo"], [
    ["TINYINT", "Enteros muy pequeños", "1 byte: -128 a 127", "`5`"],
    ["SMALLINT", "Enteros pequeños", "2 bytes: -32 768 a 32 767", "`2026`"],
    ["INT", "Enteros de uso general", "4 bytes: cerca de ±2 147 millones", "`150000`"],
    ["BIGINT", "Enteros muy grandes", "8 bytes", "`9000000000`"],
    ["DECIMAL(p,s)", "Decimales exactos, como dinero", "p cifras, s decimales", "`DECIMAL(10,2)` → `50000.00`"],
    ["FLOAT / DOUBLE", "Decimales aproximados", "4 / 8 bytes", "`36.6`"],
    ["BOOLEAN", "Sí o no", "Se guarda como `TINYINT`: 1 o 0", "`TRUE`"]]],
  ["🔤 Texto", ["Tipo", "Para qué", "Tamaño o rango", "Ejemplo"], [
    ["CHAR(n)", "Texto de largo fijo", "Hasta 255 caracteres", "`'CO'`"],
    ["VARCHAR(n)", "Texto de largo variable", "Hasta 65 535 bytes por fila", "`'Ana Ruiz'`"],
    ["TEXT", "Textos largos", "Hasta 65 535 bytes", "Una observación"],
    ["ENUM", "Un valor de una lista fija", "1 o 2 bytes", "`ENUM('activo','inactivo')`"]]],
  ["📅 Fecha y hora", ["Tipo", "Para qué", "Formato", "Ejemplo"], [
    ["DATE", "Solo la fecha", "AAAA-MM-DD", "`'2026-03-05'`"],
    ["TIME", "Solo la hora o una duración", "HH:MM:SS", "`'08:00:00'`"],
    ["DATETIME", "Fecha y hora", "AAAA-MM-DD HH:MM:SS", "`'2026-03-05 08:00:00'`"],
    ["TIMESTAMP", "Momento exacto, según la zona horaria", "Hasta el año 2038", "Cuándo se creó la fila"]]],
];
