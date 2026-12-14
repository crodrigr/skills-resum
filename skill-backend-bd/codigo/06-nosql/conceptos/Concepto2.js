db.dropDatabase();
const ver = x => print(JSON.stringify(x));

db.recursos.insertOne({ _id: "R1", tipo: "libro", autores: ["R. Peña"] });
db.recursos.insertOne({ _id: "R2", tipo: "video", minutos: 35 });
db.recursos.find().forEach(ver);

// Reparto en dos particiones según el número
const particion = id => Number(id.slice(1)) % 2 === 0 ? "B" : "A";
["R1", "R2", "R3"].forEach(id => print(id + " -> partición " + particion(id)));
