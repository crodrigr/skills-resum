with open("notas.txt", "w", encoding="utf-8") as f:
    f.write("Ana,4.5\nLuis,3.0\nSara,4.8\n")

notas = {}
with open("notas.txt", encoding="utf-8") as f:
    for linea in f:
        nombre, nota = linea.strip().split(",")
        notas[nombre] = float(nota)

print("Promedio:", round(sum(notas.values()) / len(notas), 2))
print("Mejor:", max(notas, key=notas.get))
