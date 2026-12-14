db.dropDatabase();
const ver = x => print(JSON.stringify(x));
db.libros.insertMany([
  { _id: "978-1", titulo: "Álgebra lineal", anio: 2019, autores: ["R. Peña"], disponibles: 2 },
  { _id: "978-2", titulo: "Anatomía", anio: 2021, autores: ["L. Gómez", "M. Sanz"], disponibles: 0 },
  { _id: "978-3", titulo: "Estadística", anio: 2015, autores: ["R. Peña"], disponibles: 4 }
]);

db.libros.find({ autores: "R. Peña" }, { _id: 0, titulo: 1 }).forEach(ver);
db.libros.find({ disponibles: { $gt: 0 } }, { _id: 0, titulo: 1 })
  .sort({ anio: -1 }).forEach(ver);
