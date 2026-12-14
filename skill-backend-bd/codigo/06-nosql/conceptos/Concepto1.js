db.dropDatabase();
db.pacientes.insertOne({
  _id: "1001", nombre: "Ana Ruiz",
  telefonos: ["300 111", "300 999"],
  citas: [ { fecha: "2026-03-05", medico: "Dra. Pardo" } ]
});
printjson(db.pacientes.findOne({ _id: "1001" }));
