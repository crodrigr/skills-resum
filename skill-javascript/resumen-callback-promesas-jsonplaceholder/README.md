# Resumen: Callback, Promesa y async/await con JSONPlaceholder

Versión resumida de [`callback-promesas-api-json-db`](../callback-promesas-api-json-db/) que usa la API pública
[JSONPlaceholder](https://jsonplaceholder.typicode.com/) en lugar de json-server.

## Ejecutar
Abrí `index.html` con doble clic. No necesita Docker, Node ni servidor, pero sí Internet.

## Qué cambia respecto del original
| Original (json-server) | Este resumen (JSONPlaceholder) |
|---|---|
| `/usuarios/1` (`nombre`) | `/users/1` (`name`) |
| `/posts?usuarioId=1` (`titulo`) | `/posts?userId=1` (`title`) |
| `/comentarios?postId=1` | `/comments?postId=1` |
| POST y DELETE se guardan en `db.json` | La escritura es simulada: no se guarda nada |

No incluye la comparación con `setTimeout` ni el retraso artificial; para eso está el original.
El usuario 99 no existe y sirve para ver cómo maneja el error cada estilo.
