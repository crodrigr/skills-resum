/* Tabla de cada nodo del mapa: TABLAS_NODOS[unidad][rama] = filas [subnodo, qué hace, ejemplo, resultado] */
window.TABLAS_NODOS = { 7: [
  [ // Columnas
    ["display: grid", "Convierte la caja en grilla; sus hijos directos son las casillas.", ".caja { display: grid; }", "Sin columnas definidas: una sola, una casilla por fila."],
    ["fr", "Una parte del espacio que sobra.", "grid-template-columns: 1fr 2fr; (caja de 600px, sin gap)", "200px y 400px."],
    ["px + fr", "Primero se descuentan lo fijo y los huecos; el resto se reparte.", "120px 1fr 2fr; gap: 8px (caja de 600px)", "120px, 154.7px y 309.3px."],
  ],
  [ // repeat y minmax
    ["repeat()", "Repite un patrón de columnas.", "repeat(3, 1fr)", "Lo mismo que 1fr 1fr 1fr."],
    ["minmax()", "Fija el tamaño mínimo y máximo de una columna.", "minmax(150px, 1fr)", "Nunca mide menos de 150px; crece si sobra."],
    ["auto-fit", "Crea tantas columnas como quepan.", "repeat(auto-fit, minmax(150px, 1fr)); gap: 8px", "En 600px: 3 columnas. En 320px: 2."],
  ],
  [ // Filas y huecos
    ["grid-template-rows", "Define la altura de las filas.", "grid-template-rows: 80px 120px;", "1.ª fila de 80px y 2.ª de 120px."],
    ["gap", "Hueco entre casillas, no contra el borde.", "gap: 8px; (3 columnas)", "2 huecos: 16px en total."],
    ["auto", "El tamaño depende del contenido.", "grid-template-rows: auto;", "La fila mide lo que ocupe su contenido."],
  ],
  [ // Ocupar pistas
    ["grid-column", "Indica en qué líneas empieza y termina un elemento.", "grid-column: 1 / 3;", "Ocupa las columnas 1 y 2."],
    ["span", "Cuántas pistas ocupa, sin decir dónde empieza.", "grid-column: span 2;", "Ocupa 2 columnas."],
    ["1 / -1", "Desde la primera línea hasta la última.", "grid-column: 1 / -1;", "Ocupa toda la fila."],
  ],
  [ // Flexibilidad
    ["viewport", "Hace que el teléfono use su ancho real.", '<meta name="viewport" content="width=device-width, initial-scale=1">', "La página no se ve reducida en el teléfono."],
    ["max-width: 100%", "La imagen nunca es más ancha que su caja.", "img { max-width: 100%; }", "Imagen de 800px en caja de 320px: mide 320px."],
    ["height: auto", "La altura se calcula según el ancho.", "img { height: auto; }", "La imagen no se deforma."],
  ],
  [ // Media queries
    ["@media", "Aplica reglas solo si se cumple una condición.", "@media (min-width: 600px) { … }", "Las reglas valen desde 600px."],
    ["min-width", "Condición: este ancho o más.", "(min-width: 900px)", "En 800px no se aplica; en 900px sí."],
    ["móvil primero", "Lo base es para teléfono; con min-width se agrega.", ".caja { grid-template-columns: 1fr; } y @media con 1fr 1fr", "1 columna en teléfono, 2 en pantalla ancha."],
  ],
] };
