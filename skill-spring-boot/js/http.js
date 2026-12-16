// Datos de la ventana «Verbos y códigos HTTP» (unidad 5, botón de la rama «Principios REST»). Editado a mano.
window.HTTP = {
  // verbo, cuándo usarlo, ejemplo, en Spring, ¿cambia datos?, ¿repetirlo da lo mismo?, respuesta habitual
  verbos: [
    ["GET", "Consultar: uno o una lista.", "GET /medicos/1", "@GetMapping", "No", "Sí", "200"],
    ["POST", "Crear un recurso nuevo.", "POST /medicos", "@PostMapping", "Sí", "No", "201"],
    ["PUT", "Reemplazar un recurso completo.", "PUT /medicos/1", "@PutMapping", "Sí", "Sí", "200 o 204"],
    ["PATCH", "Cambiar solo una parte.", "PATCH /medicos/1", "@PatchMapping", "Sí", "No siempre", "200"],
    ["DELETE", "Borrar un recurso.", "DELETE /medicos/1", "@DeleteMapping", "Sí", "Sí", "204"],
    ["HEAD", "Como GET, pero sin cuerpo: ver si existe.", "HEAD /medicos/1", "lo da @GetMapping", "No", "Sí", "200"],
    ["OPTIONS", "Preguntar qué verbos admite una ruta.", "OPTIONS /medicos", "lo responde Spring", "No", "Sí", "200"],
  ],
  // código, nombre, cuándo ocurre
  exito: [
    ["200", "OK", "La petición salió bien y devuelve datos."],
    ["201", "Created", "Se creó un recurso, normalmente con POST."],
    ["204", "No Content", "Salió bien y no hay nada que devolver, como al borrar."],
  ],
  cliente: [
    ["400", "Bad Request", "Los datos están mal: JSON roto, falta un parámetro o un dato no es válido."],
    ["401", "Unauthorized", "No se sabe quién eres: falta el token o la clave es incorrecta."],
    ["403", "Forbidden", "Se sabe quién eres, pero no tienes permiso."],
    ["404", "Not Found", "El recurso o la ruta no existe."],
    ["405", "Method Not Allowed", "La ruta existe, pero no admite ese verbo."],
    ["409", "Conflict", "Choca con lo que ya hay, como un correo repetido."],
    ["415", "Unsupported Media Type", "Enviaste un formato que la API no acepta; falta Content-Type: application/json."],
    ["422", "Unprocessable Content", "El formato es correcto, pero incumple una regla. Muchas API usan 400 o 409 en su lugar."],
  ],
  servidor: [
    ["500", "Internal Server Error", "Un fallo en tu código que nadie manejó."],
    ["502", "Bad Gateway", "Un servidor intermedio recibió una respuesta inválida."],
    ["503", "Service Unavailable", "El servicio está caído o saturado."],
  ],
};
