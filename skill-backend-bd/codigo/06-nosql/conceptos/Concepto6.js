db.dropDatabase();
function elegir(caso) {
  if (caso.reglasEstrictas) return "relacional";
  if (caso.conexiones) return "grafos";
  if (caso.soloPorClave) return "clave-valor";
  if (caso.camposVariables) return "documental";
  return "relacional";
}
print("Facturas: " + elegir({ reglasEstrictas: true }));
print("Sesiones: " + elegir({ soloPorClave: true }));
print("Historial: " + elegir({ camposVariables: true }));
print("Remisiones: " + elegir({ conexiones: true }));
