db.dropDatabase();
const ver = x => print(JSON.stringify(x));
db.libros.insertMany([
  { _id: "978-1", titulo: "Álgebra lineal", anio: 2019, autores: ["R. Peña"], disponibles: 2 },
  { _id: "978-2", titulo: "Anatomía", anio: 2021, autores: ["L. Gómez", "M. Sanz"], disponibles: 0 },
  { _id: "978-3", titulo: "Estadística", anio: 2015, autores: ["R. Peña"], disponibles: 4 }
]);

const filtro = { autores: "R. Peña" };
db.libros.find(filtro, { _id: 0, titulo: 1 }).forEach(ver);
db.libros.updateMany(filtro, { $inc: { disponibles: 1 } });
db.libros.find(filtro, { _id: 0, titulo: 1, disponibles: 1 }).forEach(ver);
