RUTA = "puntos.txt"

with open(RUTA, "w", encoding="utf-8") as archivo:
    archivo.write("ana,30\nluis,45\n")

with open(RUTA, "a", encoding="utf-8") as archivo:
    archivo.write("sara,50\n")

puntos = {}
with open(RUTA, encoding="utf-8") as archivo:
    for linea in archivo:
        nombre, valor = linea.strip().split(",")
        puntos[nombre] = int(valor)

print("Mejor:", max(puntos, key=puntos.get))
print("Total:", sum(puntos.values()))
