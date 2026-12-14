db.dropDatabase();
// Imitaciones en JavaScript de tres formas de organizar datos
const claveValor = new Map([["sesion:abc", "usuario=U1"]]);
print("Clave-valor: " + claveValor.get("sesion:abc"));

const columnas = { "sede=Norte": ["08:00 21.5", "08:05 21.7"] };
print("Columnas: " + columnas["sede=Norte"].join(" | "));

const grafo = { Sara: ["Álgebra"], Juan: ["Álgebra", "Anatomía"] };
const otros = Object.keys(grafo).filter(p => p !== "Sara" && grafo[p].some(l => grafo.Sara.includes(l)));
print("Grafo: a Sara se le recomienda lo que pidió " + otros.join(", "));
