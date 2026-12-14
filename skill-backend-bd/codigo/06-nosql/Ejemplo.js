printjson(db.dropDatabase());
printjson(db.libros.insertOne(
  { _id: "978-1", titulo: "Álgebra lineal", anio: 2019, autores: ["R. Peña"], disponibles: 2 }));
printjson(db.libros.insertMany([
  { _id: "978-2", titulo: "Anatomía", anio: 2021, autores: ["L. Gómez", "M. Sanz"], disponibles: 0 },
  { _id: "978-3", titulo: "Estadística", anio: 2015, autores: ["R. Peña"], disponibles: 4 }
]));
printjson(db.libros.findOne({ _id: "978-2" }));
db.libros.find({ anio: { $gt: 2016 } }, { _id: 0, titulo: 1, anio: 1 }).sort({ anio: -1 }).forEach(printjson);
db.libros.find({ autores: "R. Peña" }, { _id: 0, titulo: 1 }).forEach(printjson);
printjson(db.libros.updateOne({ _id: "978-2" }, { $set: { disponibles: 1 } }));
printjson(db.libros.updateOne({ _id: "978-3" },
  { $inc: { disponibles: -1 }, $push: { etiquetas: "básico" } }));
print("Con ejemplares: " + db.libros.countDocuments({ disponibles: { $gt: 0 } }));
try {
  db.libros.insertOne({ _id: "978-1", titulo: "Repetido" });
} catch (e) {
  print("Error " + e.code + ": _id repetido");
}
printjson(db.libros.deleteOne({ _id: "978-2" }));
db.libros.find({}, { titulo: 1 }).forEach(printjson);
