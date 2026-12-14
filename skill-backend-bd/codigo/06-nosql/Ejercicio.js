db.dropDatabase();
const ver = x => print(JSON.stringify(x));
db.libros.insertMany([
  { _id: "978-1", titulo: "Álgebra lineal", anio: 2019, autores: ["R. Peña"], disponibles: 2 },
  { _id: "978-2", titulo: "Anatomía", anio: 2021, autores: ["L. Gómez", "M. Sanz"], disponibles: 0 },
  { _id: "978-3", titulo: "Estadística", anio: 2015, autores: ["R. Peña"], disponibles: 4 }
]);

// TODO 1: mostrar los títulos de R. Peña
// TODO 2: sumar 1 a sus disponibles
// TODO 3: mostrar título y disponibles de sus libros
