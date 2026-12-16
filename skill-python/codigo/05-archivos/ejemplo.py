RUTA = "tareas.txt"

with open(RUTA, "w", encoding="utf-8") as archivo:
    archivo.write("leer\nprogramar\n")

with open(RUTA, "a", encoding="utf-8") as archivo:
    archivo.write("descansar\n")

tareas = []
with open(RUTA, encoding="utf-8") as archivo:
    for linea in archivo:
        tareas.append(linea.strip())

for numero, tarea in enumerate(tareas, start=1):
    print(f"{numero}. {tarea}")
print("Total:", len(tareas))
