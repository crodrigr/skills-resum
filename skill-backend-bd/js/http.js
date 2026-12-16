// Editado a mano: tablas de «Verbos y códigos» (unidad 1, rama «API REST»).
window.HTTP = [
  ["🔤 Verbos: cuándo usar cada uno", ["Verbo", "Cuándo usarlo", "Ejemplo", "¿Cambia datos?", "Responde"], [
    ["GET", "Leer un recurso o una lista", "`GET /citas`", "No", "200"],
    ["POST", "Crear un recurso nuevo", "`POST /citas`", "Sí; repetirlo puede crear dos", "201"],
    ["PUT", "Reemplazar un recurso completo", "`PUT /citas/7`", "Sí; repetirlo deja igual", "200 o 204"],
    ["PATCH", "Cambiar solo algunos datos", "`PATCH /citas/7`", "Sí", "200 o 204"],
    ["DELETE", "Borrar un recurso", "`DELETE /citas/7`", "Sí; repetirlo deja igual", "204"]]],
  ["✅ Códigos de éxito (2xx)", ["Código", "Nombre", "Cuándo ocurre"], [
    ["200", "OK", "La petición salió bien y se devuelve el resultado"],
    ["201", "Created", "Se creó un recurso"],
    ["204", "No Content", "Salió bien y no hay nada que devolver"]]],
  ["⚠️ Errores del cliente (4xx): el fallo está en la petición", ["Código", "Nombre", "Cuándo ocurre"], [
    ["400", "Bad Request", "Faltan datos o están mal formados"],
    ["401", "Unauthorized", "No se ha identificado"],
    ["403", "Forbidden", "Identificado, pero sin permiso"],
    ["404", "Not Found", "El recurso no existe"],
    ["405", "Method Not Allowed", "La ruta existe, pero no admite ese verbo"],
    ["409", "Conflict", "Choca con lo que ya hay, como una hora ocupada"]]],
  ["💥 Errores del servidor (5xx): el fallo está en el servidor", ["Código", "Nombre", "Cuándo ocurre"], [
    ["500", "Internal Server Error", "El programa falló"],
    ["502", "Bad Gateway", "Un intermediario recibió una respuesta inválida"],
    ["503", "Service Unavailable", "El servidor no puede atender por ahora"]]],
];
