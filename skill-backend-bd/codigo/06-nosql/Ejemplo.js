db.dropDatabase();
const ver = x => print(JSON.stringify(x));
db.libros.insertMany([
  { _id: "978-1", titulo: "Álgebra lineal", anio: 2019, autores: ["R. Peña"], disponibles: 2 },
  { _id: "978-2", titulo: "Anatomía", anio: 2021, autores: ["L. Gómez", "M. Sanz"], disponibles: 0 },
  { _id: "978-3", titulo: "Estadística", anio: 2015, autores: ["R. Peña"], disponibles: 4 }
]);

db.libros.find({ anio: { $gt: 2016 } }, { _id: 0, titulo: 1, anio: 1 }).forEach(ver);
db.libros.updateOne({ _id: "978-2" }, { $set: { disponibles: 1 } });
print("Disponibles: " + db.libros.countDocuments({ disponibles: { $gt: 0 } }));
try {
  db.libros.insertOne({ _id: "978-1", titulo: "Repetido" });
} catch (e) {
  print("Error " + e.code + ": _id repetido");
}
