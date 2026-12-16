with open("datos.txt", "w", encoding="utf-8") as f:
    f.write("uno\ndos\ntres\n")

lineas = 0
with open("datos.txt", encoding="utf-8") as f:
    for linea in f:
        lineas += 1

print("Lineas:", lineas)
